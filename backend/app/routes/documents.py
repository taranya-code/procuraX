from fastapi import APIRouter, UploadFile, File
import time

router = APIRouter()

@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):

    timestamp = int(time.time())

    filename = f"{timestamp}_{file.filename}"

    file_location = f"documents/{filename}"

    with open(file_location, "wb") as f:
        f.write(await file.read())

    return {
        "message": "Document uploaded successfully",
        "filename": filename,
        "version": timestamp
    }