from fastapi import FastAPI
from routers import csv_router

app = FastAPI(title="API de Procesamiento CSV", version="1.0")

# Se incluye el router con nuestros endpoints
app.include_router(csv_router.router)

