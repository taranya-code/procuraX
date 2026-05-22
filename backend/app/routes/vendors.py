from fastapi import APIRouter
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models.vendor import Vendor

router = APIRouter()

# -------------------------
# GET ALL VENDORS
# -------------------------
@router.get("/vendors")
def get_vendors():

    db: Session = SessionLocal()

    vendors = db.query(Vendor).all()

    result = []

    for vendor in vendors:

        result.append({

            "id": vendor.id,

            "company_name": vendor.company_name,

            "price": vendor.price,

            "rating": vendor.rating,

            "delivery_days": vendor.delivery_days,

            # -------------------------
            # AI PROCUREMENT ENGINE
            # -------------------------
            "ai_score":
                (vendor.rating * 10)
                - vendor.delivery_days,

            "risk":
                "High"
                if vendor.delivery_days > 10
                else "Low",

            "recommendation":
                "Not Recommended"
                if vendor.rating < 5
                else "Recommended"
        })

    return result


# -------------------------
# ADD NEW VENDOR
# -------------------------
@router.post("/vendors")
def add_vendor(vendor_data: dict):

    db: Session = SessionLocal()

    vendor = Vendor(

        company_name=vendor_data["company_name"],

        price=vendor_data["price"],

        rating=vendor_data["rating"],

        delivery_days=vendor_data["delivery_days"]

    )

    db.add(vendor)

    db.commit()

    db.refresh(vendor)

    return {
        "message": "Vendor Added Successfully"
    }