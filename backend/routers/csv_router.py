from fastapi import APIRouter, File, UploadFile, Form, HTTPException, Query
from fastapi.responses import JSONResponse
from services import csv_service

router = APIRouter()

@router.post("/upload-csv", response_model=dict, status_code=201)
async def upload_csv(delimiter: str = Form(...), file: UploadFile = File(...)):
    """
    Endpoint para subir un archivo CSV y procesarlo.
    Se debe enviar el delimitador (',' o ';') como parámetro de formulario.
    """
    # Validar que el delimitador sea correcto
    if delimiter not in [",", ";"]:
        raise HTTPException(status_code=400, detail="El delimitador debe ser ',' o ';'")
    try:
        content = await file.read()
        # Procesar el archivo CSV y guardarlo localmente
        result = csv_service.process_csv_file(content, delimiter, file.filename)
        return JSONResponse(status_code=201, content=result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/data", response_model=dict, status_code=200)
async def get_data(page: int = Query(1, gt=0, description="Número de página (5 registros por página)"), name : str = Query(None)):
    """
    Endpoint para obtener los datos del CSV con paginación.
    Se muestran 5 registros por página.
    """
    try:
        data = csv_service.get_paginated_data(page, page_size=5, name=name)
        return JSONResponse(status_code=200, content=data)
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="No se encontró ningún archivo CSV. Por favor, suba uno.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
