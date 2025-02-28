import sqlite3
import os
import csv
import pandas as pd

DB_PATH = "database/database.sqlite"

# Asegurarse de que el directorio de la base de datos existe
os.makedirs("database", exist_ok=True)

def create_database(ddl_statement: str) -> dict:
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        
        # Ejecutar la sentencia DDL para crear la estructura de la tabla
        cursor.execute(ddl_statement)
        
        # Buscar el archivo CSV en el directorio 'uploads'
        uploads_dir = "uploads"
        files = [f for f in os.listdir(uploads_dir) if f.endswith(".csv")]
        if not files:
            raise Exception("No se encontró archivo CSV en 'uploads' para insertar datos.")
        # Tomar el primer archivo (o se podría mejorar para seleccionar uno específico)
        csv_file_path = os.path.join(uploads_dir, sorted(files)[0])
        
        # Abrir y leer el archivo CSV
        with open(csv_file_path, "r", encoding="utf-8", errors="ignore") as csvfile:
            reader = csv.DictReader(csvfile)
            columns = reader.fieldnames
            if columns is None:
                raise Exception("El archivo CSV no contiene encabezados.")
            
            # Preparar el statement de inserción
            placeholders = ", ".join(["?"] * len(columns))
            cols_str = ", ".join(columns)
            insert_stmt = f"INSERT INTO csv_data ({cols_str}) VALUES ({placeholders})"
            
            # Recopilar todas las filas para la inserción
            data = []
            for row in reader:
                # Convertir cada valor según su tipo si fuera necesario; aquí se insertan como string
                values = [row[col] for col in columns]
                data.append(values)
            
            # Insertar los registros en bloque
            cursor.executemany(insert_stmt, data)
        
        conn.commit()
        conn.close()
        return {"message": "Base de datos creada, estructura aplicada e inserción de datos completada con éxito."}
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

def get_ddl() -> str:
    # Se asume que existe al menos un archivo CSV en el directorio 'uploads'
    uploads_dir = "uploads"
    files = [f for f in os.listdir(uploads_dir) if f.endswith(".csv")]
    if not files:
        raise FileNotFoundError("No se encontró ningún archivo CSV.")
    
    # Se toma el primer archivo (o se podría mejorar para seleccionar el más reciente)
    file_path = os.path.join(uploads_dir, sorted(files)[0])
    df = pd.read_csv(file_path)
    types = df.dtypes
    ddl = ", ".join([f"{col} {dtype}" for col, dtype in types.items()])

    table_name = "csv_data"
    ddl = f"CREATE TABLE {table_name} ({ddl})"
    return ddl