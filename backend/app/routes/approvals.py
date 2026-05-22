from fastapi import APIRouter

router = APIRouter()

approval_logs = []

@router.post("/approve")
def approve_document(data: dict):

    approval_logs.append({
        "document": data["document"],
        "approved_by": data["approved_by"],
        "status": "Approved"
    })

    return {
        "message": "Document Approved"
    }

@router.get("/approvals")
def get_approvals():
    return approval_logs