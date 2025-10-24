# 📝 OCR-Based PDF Field Extraction System

**Duration:** Jun 2025 – Jul 2025  
**Tech Stack:** Python, FastAPI, Tesseract OCR, ReactJS, PDF2Image

---

## 📖 Overview

The **OCR-Based PDF Field Extraction System** is a web application that automatically extracts structured data fields from PDF documents.  
Users can upload PDFs via a clean frontend interface, and the system outputs the extracted information in **JSON format**.  

Key highlights:  
- Accurate **text recognition** using Tesseract OCR.  
- Fast backend powered by **FastAPI**.  
- **ReactJS frontend** provides smooth, interactive user experience.  

---

## 🧠 Tech Stack Usage Breakdown

| Technology       | Purpose                                          | Usage % |
|-----------------|-------------------------------------------------|---------|
| **Python**      | Core backend language and data processing       | 40%     |
| **FastAPI**     | API endpoints and request handling              | 25%     |
| **Tesseract OCR**| Optical Character Recognition                   | 20%     |
| **ReactJS**     | Frontend UI and interactivity                   | 10%     |
| **PDF2Image**   | Convert PDF pages to images for OCR             | 5%      |

---

## ⚙️ Features

- 📄 **PDF Upload** – Users can upload single or multiple PDF documents.  
- 🧠 **OCR Extraction** – Extract structured data fields from PDFs accurately.  
- 📊 **JSON Output** – Clean, structured JSON data as output.  
- ⚡ **Fast Backend** – FastAPI ensures quick processing.  
- 🌐 **Interactive Frontend** – ReactJS frontend for smooth UX.  

---

## 🛠️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/yourusername/ocr-pdf-extraction.git
cd ocr-pdf-extraction

2️⃣ Backend Setup
cd backend
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

3️⃣ Run Backend Server
uvicorn app:app --reload


Backend runs at: http://127.0.0.1:8000

4️⃣ Frontend Setup
cd frontend
npm install
npm start  