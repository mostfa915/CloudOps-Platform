from fastapi import APIRouter

router = APIRouter()


@router.get("/")
def root():
    return {
        "message": "Welcome to CloudOps Platform API",
        "status": "running",
    }


@router.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "cloudops-backend",
    }
