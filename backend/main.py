from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from pdf2image import convert_from_bytes
import pytesseract
import cv2
import numpy as np

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"
poppler_path = r"C:\poppler\Library\bin"

@app.post("/upload")
async def upload_pdfs(pdfs: List[UploadFile] = File(...)):
    results = {}
    for pdf in pdfs:
        try:
            content = await pdf.read()
            pages = convert_from_bytes(content, poppler_path=poppler_path)

            text_output = ""
            for page in pages:
                image = cv2.cvtColor(np.array(page), cv2.COLOR_RGB2BGR)
                gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
                _, thresh = cv2.threshold(gray, 150, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
                text = pytesseract.image_to_string(thresh)
                text_output += text + "\n"

            results[pdf.filename] = text_output.strip()
        except Exception as e:
            results[pdf.filename] = f"Error: {str(e)}"

    return results
