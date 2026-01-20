from fastapi import FastAPI, UploadFile, File, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from backend.auth_dependency import get_current_user
from backend.database import documents_col, searches_col
from backend.pdf_utils import extract_text_from_pdf
from backend.search import search_paragraphs
from backend.models import SearchRequest
from backend.auth import router as auth_router
from bson import ObjectId
import shutil, os

app = FastAPI()

# =========================
# 🔥 CORS CONFIGURATION
# =========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React Vite dev server
    allow_credentials=True,
    allow_methods=["*"],  # POST, GET, OPTIONS, etc.
    allow_headers=["*"],
)

# =========================
# ROUTERS
# =========================
app.include_router(auth_router)

# =========================
# FILE UPLOAD SETUP
# =========================
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# =========================
# UPLOAD PDF
# =========================
@app.post("/upload-pdf")
def upload_pdf(
    file: UploadFile = File(...),
    user: str = Depends(get_current_user)
):
    path = f"{UPLOAD_DIR}/{file.filename}"

    with open(path, "wb") as f:
        shutil.copyfileobj(file.file, f)

    paragraphs = extract_text_from_pdf(path)

    result = documents_col.insert_one({
        "filename": file.filename,
        "paragraphs": paragraphs,
        "uploaded_by": user
    })

    return {
        "message": "PDF uploaded & processed",
        "document_id": str(result.inserted_id),
        "paragraphs": len(paragraphs)
    }

# =========================
# SEARCH PDF
# =========================
@app.post("/search")
def search_pdf(
    req: SearchRequest,
    user: str = Depends(get_current_user)
):
    doc = None

    # Try ObjectId lookup
    try:
        doc = documents_col.find_one(
            {"_id": ObjectId(req.document_id)}
        )
    except Exception:
        pass

    # Fallback: string ID
    if not doc:
        doc = documents_col.find_one(
            {"_id": req.document_id}
        )

    if not doc:
        print(
            "DOCUMENTS IN DB:",
            [str(d["_id"]) for d in documents_col.find({}, {"_id": 1})]
        )
        raise HTTPException(status_code=404, detail="Document not found")

    results = search_paragraphs(doc["paragraphs"], req.query)

    searches_col.insert_one({
        "document_id": str(doc["_id"]),
        "query": req.query,
        "user": user,
        "results_count": len(results)
    })
    print("SEARCH RESULTS:", results)
    return {
        "query": req.query,
        "results": results
    }

# =========================
# LIST USER DOCUMENTS
# =========================
@app.get("/documents")
def list_documents(user: str = Depends(get_current_user)):
    docs = documents_col.find(
        {"uploaded_by": user},  # ✅ FIXED TYPO
        {"paragraphs": 0}
    )

    results = []
    for doc in docs:
        results.append({
            "document_id": str(doc["_id"]),
            "filename": doc["filename"]
        })

    return {
        "count": len(results),
        "documents": results
    }
