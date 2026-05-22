from app.database import SessionLocal
from app.models.audit import AuditLog

def log_action(user, role, action, module):

    db = SessionLocal()

    log = AuditLog(
        user=user,
        role=role,
        action=action,
        module=module
    )

    db.add(log)
    db.commit()