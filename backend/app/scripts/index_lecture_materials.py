from app.db.session import SessionLocal
from app.services.integrity_service import index_lecture_materials_from_folder

print("SCRIPT STARTED")

def main():
    print("MAIN RUNNING")
    db = SessionLocal()
    try:
        result = index_lecture_materials_from_folder(db)
        print("RESULT:", result)
    except Exception as e:
        print("ERROR:", repr(e))
        raise
    finally:
        db.close()

if __name__ == "__main__":
    main()