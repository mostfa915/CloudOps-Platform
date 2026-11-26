from fastapi import FastAPI

from app.api.auth import router as auth_router
from app.api.routes import router

app = FastAPI(
    title="CloudOps Platform API",
    description="API de gestion et de supervision d'une plateforme CloudOps",
    version="1.0.0",
)

app.include_router(router)
app.include_router(auth_router)
