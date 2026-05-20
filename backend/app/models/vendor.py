from sqlalchemy import Column, Integer, String
from app.database.db import Base

class Vendor(Base):
    __tablename__ = "vendors"

    id = Column(Integer, primary_key=True, index=True)
    company_name = Column(String)
    price = Column(Integer)
    delivery_days = Column(Integer)
    rating = Column(Integer)