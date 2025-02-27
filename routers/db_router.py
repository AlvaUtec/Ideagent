from fastapi import APIRouter, HTTPException
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from services import db_service

router = APIRouter()

class DDLRequest(BaseModel):
    ddl_statement: str

class QueryRequest(BaseModel):
    sql_query: str

@router.post("/create-database", response_model=dict, status_code=200)
async def create_database(request: DDLRequest):
    try:
        result = db_service.create_database(request.ddl_statement)
        return JSONResponse(status_code=200, content=result)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/query-database", response_model=dict, status_code=200)
async def query_database(request: QueryRequest):
    try:
        result = db_service.execute_query(request.sql_query)
        return JSONResponse(status_code=200, content=result)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
