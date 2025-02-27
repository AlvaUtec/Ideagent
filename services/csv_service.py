import os
import csv
import io

def process_csv_file(content: bytes, delimiter: str, filename: str) -> dict:
    """
    Procesa el archivo CSV:
      - Guarda el archivo en el directorio 'uploads'.
      - Detecta las columnas y, de forma simple, determina el tipo de dato predominante (int, float o str) de cada columna.
    """
    # Directorio para guardar archivos
    uploads_dir = "uploads"
    os.makedirs(uploads_dir, exist_ok=True)
    file_path = os.path.join(uploads_dir, filename)
    
    # Guardar el archivo localmente
    with open(file_path, "wb") as f:
        f.write(content)
    
    # Decodificar y leer el CSV
    decoded = content.decode('utf-8', errors='ignore')
    reader = csv.DictReader(io.StringIO(decoded), delimiter=delimiter)
    
    if not reader.fieldnames:
        raise Exception("El archivo CSV está vacío o tiene un formato inválido.")
    
    columns = reader.fieldnames
    data_samples = list(reader)  # Leer todas las filas para el análisis

    # Determinar tipo de dato por columna (análisis simple)
    column_types = {}
    for col in columns:
        types_found = set()
        for row in data_samples:
            value = row.get(col, "").strip()
            if value == "":
                continue
            # Si el valor es dígito, es entero
            if value.isdigit():
                types_found.add("int")
            else:
                try:
                    float(value)
                    types_found.add("float")
                except ValueError:
                    types_found.add("str")
        if not types_found:
            column_types[col] = "Desconocido"
        elif "str" in types_found:
            column_types[col] = "str"
        elif "float" in types_found and "int" in types_found:
            column_types[col] = "float"
        elif "float" in types_found:
            column_types[col] = "float"
        else:
            column_types[col] = "int"
    
    return {
        "message": "Archivo CSV procesado y guardado exitosamente.",
        "columns": columns,
        "types": column_types
    }


def get_paginated_data(page: int, page_size: int = 5) -> dict:
    """
    Obtiene datos paginados del CSV guardado.
    Se asume que existe al menos un archivo CSV en el directorio 'uploads'.
    """
    uploads_dir = "uploads"
    files = [f for f in os.listdir(uploads_dir) if f.endswith(".csv")]
    if not files:
        raise FileNotFoundError("No se encontró ningún archivo CSV.")
    
    # Se toma el primer archivo (o se podría mejorar para seleccionar el más reciente)
    file_path = os.path.join(uploads_dir, sorted(files)[0])
    
    with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
        reader = csv.DictReader(f)
        data = list(reader)
    
    total_records = len(data)
    total_pages = (total_records + page_size - 1) // page_size
    if page > total_pages:
        raise Exception("El número de página excede el total de páginas disponibles.")
    
    start_index = (page - 1) * page_size
    end_index = start_index + page_size
    paginated_data = data[start_index:end_index]
    
    return {
        "page": page,
        "total_pages": total_pages,
        "total_records": total_records,
        "records": paginated_data
    }
