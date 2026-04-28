import sys
import os
import subprocess

try:
    import pypdf
except ImportError:
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pypdf", "python-docx"])
    import pypdf

try:
    import docx
except ImportError:
    subprocess.check_call([sys.executable, "-m", "pip", "install", "python-docx"])
    import docx

pdf_path = r"C:\Users\adity\Downloads\DSA SYLLABUS & Practice Questions (1).pdf"
docx_path = r"C:\Users\adity\Downloads\DSA MCQ Question Bank (1).docx"

if os.path.exists(pdf_path):
    print("Reading PDF...")
    try:
        reader = pypdf.PdfReader(pdf_path)
        with open("pdf_text.txt", "w", encoding="utf-8") as f:
            for page in reader.pages:
                text = page.extract_text()
                if text:
                    f.write(text + "\n")
        print("PDF saved to pdf_text.txt")
    except Exception as e:
        print(f"Error reading PDF: {e}")
else:
    print("PDF not found at", pdf_path)

if os.path.exists(docx_path):
    print("Reading DOCX...")
    try:
        doc = docx.Document(docx_path)
        with open("docx_text.txt", "w", encoding="utf-8") as f:
            for para in doc.paragraphs:
                f.write(para.text + "\n")
        print("DOCX saved to docx_text.txt")
    except Exception as e:
        print(f"Error reading DOCX: {e}")
else:
    print("DOCX not found at", docx_path)
