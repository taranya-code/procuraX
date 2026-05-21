from sqlalchemy import Column, Integer, String
from app.database import Base

class Vendor(Base):

    __tablename__ = "vendors"

    id = Column(Integer, primary_key=True, index=True)

    company_name = Column(String, index=True)

    price = Column(Integer)

    rating = Column(Integer)

    delivery_days = Column(Integer)