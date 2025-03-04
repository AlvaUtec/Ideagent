from fastapi import FastAPI
from routers import csv_router, db_router, ai_router

app = FastAPI(title="API de Procesamiento CSV", version="1.0")

# Se incluye el router con nuestros endpoints
app.include_router(csv_router.router)
app.include_router(db_router.router)
app.include_router(ai_router.router)