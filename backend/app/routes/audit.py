from fastapi import APIRouter

router = APIRouter()

audit_logs = []

@router.post("/audit")
def create_log(log: dict):
    audit_logs.append(log)
    return {
        "message": "Audit log created",
        "data": log
    }

@router.get("/audit")
def get_logs():
    return audit_logs