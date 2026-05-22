from fastapi import APIRouter
from datetime import datetime

router = APIRouter()

audit_logs = []

@router.post("/audit")
def create_audit_log(data: dict):

    audit_logs.append({
        "action": data["action"],
        "user_name": data["user_name"],
        "timestamp": str(datetime.now())
    })

    return {
        "message": "Audit log created"
    }

@router.get("/audit")
def get_logs():
    return audit_logs