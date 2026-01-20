from pypdf import PdfReader

def extract_text_from_pdf(file_path: str)->list[str]:
    reader=PdfReader(file_path)
    paragraphs=[]

    for page in reader.pages:
        text=page.extract_text()
        if text:
            for para in text.split("\n\n"):
                clean=para.strip()
                if len(clean)>30:
                    paragraphs.append(clean)
    
    return paragraphs