import sqlite3
import os
import csv
import json

DB_PATH = "database/database.sqlite"

# Asegurarse de que el directorio de la base de datos existe
os.makedirs("database", exist_ok=True)

def create_database(filename: str) -> dict:
    """
    Crea una base de datos SQLite a partir del archivo CSV procesado.
    """
    try:
        ddl_statement = get_ddl(filename)
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        
        # Crear la tabla
        cursor.execute(ddl_statement)
        
        # Cargar los datos desde el CSV
        uploads_dir = "uploads"
        file_dir = os.path.join(uploads_dir, filename)
        file_path = os.path.join(file_dir, filename)
        
        with open(file_path, "r", encoding="utf-8", errors="ignore") as csvfile:
            reader = csv.DictReader(csvfile)
            columns = reader.fieldnames
            
            if columns is None:
                raise Exception("El archivo CSV no contiene encabezados.")
            
            placeholders = ", ".join(["?"] * len(columns))
            cols_str = ", ".join(columns)
            insert_stmt = f"INSERT INTO {filename.replace('.csv', '').replace(' ', '_')} ({cols_str}) VALUES ({placeholders})"
            
            data = [tuple(row[col] for col in columns) for row in reader]
            cursor.executemany(insert_stmt, data)
        
        conn.commit()
        conn.close()
        return {"message": "Base de datos creada y datos insertados exitosamente."}
    except sqlite3.Error as e:
        raise Exception(f"Error en la creación de la base de datos: {e}")

def execute_query(sql_query: str) -> dict:
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute(sql_query)
        results = cursor.fetchall()
        columns = [desc[0] for desc in cursor.description] if cursor.description else []
        conn.close()
        return {"columns": columns, "results": results}
    except sqlite3.Error as e:
        raise Exception(f"Error al ejecutar la consulta: {e}")

def get_ddl(filename: str) -> str:
    """
    Genera una sentencia DDL para crear una tabla basada en la estructura del archivo CSV procesado.
    """
    uploads_dir = "uploads"
    file_dir = os.path.join(uploads_dir, filename)
    structure_path = os.path.join(file_dir, "structure.json")
    
    if not os.path.exists(structure_path):
        raise FileNotFoundError(f"No se encontró la estructura JSON para '{filename}'.")
    
    with open(structure_path, "r", encoding="utf-8") as json_file:
        structure = json.load(json_file)
    
    column_types_mapping = {
        "int": "INTEGER",
        "float": "REAL",
        "str": "TEXT",
        "Desconocido": "TEXT"
    }
    
    ddl_columns = []
    for col, dtype in structure["types"].items():
        sql_type = column_types_mapping.get(dtype, "TEXT")
        ddl_columns.append(f"{col} {sql_type}")
    
    table_name = filename.replace(".csv", "").replace(" ", "_")
    ddl_statement = f"CREATE TABLE {table_name} ({', '.join(ddl_columns)});"
    
    return ddl_statement
