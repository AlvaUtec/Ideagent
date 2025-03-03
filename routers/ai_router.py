from fastapi import APIRouter, HTTPException, Form
from fastapi.responses import JSONResponse
from services import ai_service
from services import db_service

router = APIRouter()

@router.post("/prompt-query", response_model=dict, status_code=200)
async def prompt_query(prompt: str = Form(...), filename: str = Form(...)):
    """
    Endpoint para obtener una consulta SQL en base a Lenguaje Natural.
    Se debe enviar el prompt como parámetro de formulario.
    """
    try:
        ddl = db_service.get_ddl(filename=filename)
        query = ai_service.run_llm(messages=[{
                    "role": "user",
                    "content": f"Using this information of the table {ddl}. Provide me only SQL to solve this {prompt}"
                }
            ])
        print(query)
        result = db_service.execute_query(query)
        return JSONResponse(status_code=200, content=result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    




        