from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes import vendors
from app.routes import audit

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(vendors.router)
app.include_router(audit.router)

@app.get("/")
def root():
    return {"message": "ProcuraX Backend Running 🚀"}