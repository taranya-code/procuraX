from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import auth
from app.database import engine
from app.models.vendor import Vendor
from app.database import Base
from app.models.audit import AuditLog
from app.routes import audit
from app.routes import documents
from app.routes import approvals
from app.routes import quotes

from app.routes import vendors
from app.routes import audit

Base.metadata.create_all(bind=engine)
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(vendors.router)
app.include_router(audit.router)
app.include_router(auth.router)
app.include_router(audit.router)
app.include_router(documents.router)
app.include_router(approvals.router)
app.include_router(quotes.router)

@app.get("/")
def root():
    return {"message": "ProcuraX Backend Running 🚀"}