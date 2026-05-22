from sqlalchemy import Column, Integer, String
from app.database import Base

class AuditLog(Base):

    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True)
    action = Column(String)
    user = Column(String)
    role = Column(String)   # 👈 ADD
    module = Column(String) # 👈 ADD
    timestamp = Column(String)