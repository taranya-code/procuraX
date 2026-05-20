from fastapi import APIRouter

router = APIRouter()

vendors = [
    {
        "id": 1,
        "company_name": "Infosys",
        "price": 5000,
        "rating": 9,
        "delivery_days": 7
    },
    {
        "id": 2,
        "company_name": "TCS",
        "price": 4500,
        "rating": 8,
        "delivery_days": 5
    }
]

@router.get("/vendors")
def get_vendors():
    return vendors