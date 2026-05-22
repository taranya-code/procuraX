from fastapi import APIRouter

router = APIRouter()

quotes_data = [
    {
        "id": 1,
        "vendor": "Infosys",
        "quote_amount": 50000,
        "delivery_days": 7,
        "status": "Approved"
    },
    {
        "id": 2,
        "vendor": "TCS",
        "quote_amount": 45000,
        "delivery_days": 10,
        "status": "Pending"
    },
    {
        "id": 3,
        "vendor": "Wipro",
        "quote_amount": 47000,
        "delivery_days": 5,
        "status": "Approved"
    }
]

@router.get("/quotes")
def get_quotes():

    return quotes_data