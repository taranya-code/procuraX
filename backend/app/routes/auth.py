from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from passlib.context import CryptContext
from jose import jwt
from datetime import datetime, timedelta

router = APIRouter()

# -------------------------
# SECURITY CONFIG
# -------------------------
SECRET_KEY = "procurax_secret"
ALGORITHM = "HS256"

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

# -------------------------
# ALLOWED ROLES
# -------------------------
ALLOWED_ROLES = [
    "procurement_officer",
    "approver",
    "vendor",
    "auditor"
]

# -------------------------
# TEMP IN-MEMORY DB
# -------------------------
fake_users_db = {}

# -------------------------
# USER SCHEMA
# -------------------------
class User(BaseModel):
    username: str
    password: str
    role: str = "procurement_officer"


# -------------------------
# LOGIN SCHEMA
# -------------------------
class LoginUser(BaseModel):
    username: str
    password: str


# -------------------------
# REGISTER
# -------------------------
@router.post("/register")
def register(user: User):

    # -------------------------
    # CHECK USER EXISTS
    # -------------------------
    if user.username in fake_users_db:
        raise HTTPException(
            status_code=400,
            detail="User already exists"
        )

    # -------------------------
    # VALIDATE ROLE
    # -------------------------
    if user.role not in ALLOWED_ROLES:
        raise HTTPException(
            status_code=400,
            detail="Invalid role selected"
        )

    # -------------------------
    # HASH PASSWORD
    # -------------------------
    hashed_password = pwd_context.hash(
        user.password
    )

    # -------------------------
    # SAVE USER
    # -------------------------
    fake_users_db[user.username] = {

        "username": user.username,

        "password": hashed_password,

        "role": user.role

    }

    return {

        "message": "User registered successfully",

        "username": user.username,

        "role": user.role

    }


# -------------------------
# LOGIN
# -------------------------
@router.post("/login")
def login(user: LoginUser):

    # -------------------------
    # FIND USER
    # -------------------------
    db_user = fake_users_db.get(
        user.username
    )

    if not db_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid username"
        )

    # -------------------------
    # VERIFY PASSWORD
    # -------------------------
    if not pwd_context.verify(
        user.password,
        db_user["password"]
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid password"
        )

    # -------------------------
    # GENERATE JWT TOKEN
    # -------------------------
    token = jwt.encode(

        {
            "sub": db_user["username"],

            "role": db_user["role"],

            "exp": datetime.utcnow()
            + timedelta(hours=5)

        },

        SECRET_KEY,

        algorithm=ALGORITHM

    )

    return {

        "access_token": token,

        "token_type": "bearer",

        "username": db_user["username"],

        "role": db_user["role"]

    }