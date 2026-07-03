import json
import os
import uuid
from pathlib import Path
import duckdb
import pandas as pd

UPLOAD_DIR = Path('uploads')
UPLOAD_DIR.mkdir(exist_ok=True)


def save_upload(file, original_filename: str) -> str:
    suffix = Path(original_filename).suffix.lower()
    safe_name = f"{uuid.uuid4().hex}{suffix}"
    path = UPLOAD_DIR / safe_name
    with open(path, 'wb') as f:
        f.write(file)
    return str(path)


def read_dataframe(path: str) -> pd.DataFrame:
    suffix = Path(path).suffix.lower()
    if suffix == '.csv':
        return pd.read_csv(path)
    if suffix in ['.xlsx', '.xls']:
        return pd.read_excel(path)
    if suffix == '.json':
        return pd.read_json(path)
    raise ValueError('Formato não suportado. Use CSV, XLSX ou JSON.')


def profile_dataframe(df: pd.DataFrame) -> dict:
    schema = []
    for col in df.columns:
        schema.append({
            'name': str(col),
            'type': str(df[col].dtype),
            'missing': int(df[col].isna().sum()),
            'sample': None if df[col].dropna().empty else str(df[col].dropna().iloc[0])
        })
    return {'columns': schema}


def dataset_summary(path: str) -> dict:
    df = read_dataframe(path)
    numeric_cols = df.select_dtypes(include='number').columns.tolist()
    text_cols = df.select_dtypes(exclude='number').columns.tolist()
    preview = df.head(10).fillna('').to_dict(orient='records')

    kpis = {
        'rows': int(len(df)),
        'columns': int(len(df.columns)),
        'numeric_columns': len(numeric_cols),
        'text_columns': len(text_cols),
        'missing_values': int(df.isna().sum().sum())
    }

    charts = []
    if len(numeric_cols) >= 1:
        col = numeric_cols[0]
        charts.append({
            'title': f'Soma por índice - {col}',
            'type': 'bar',
            'data': [{'name': str(i), 'value': float(v) if pd.notna(v) else 0} for i, v in df[col].head(12).items()]
        })
    if len(text_cols) >= 1:
        col = text_cols[0]
        vc = df[col].astype(str).value_counts().head(10)
        charts.append({
            'title': f'Distribuição - {col}',
            'type': 'bar',
            'data': [{'name': str(k), 'value': int(v)} for k, v in vc.items()]
        })

    return {'kpis': kpis, 'preview': preview, 'charts': charts, 'columns': df.columns.tolist()}


def ask_duckdb(path: str, question: str) -> dict:
    df = read_dataframe(path)
    con = duckdb.connect(database=':memory:')
    con.register('dataset', df)
    # Consulta segura e limitada: para portfólio, geramos respostas analíticas simples.
    lower = question.lower()
    numeric_cols = df.select_dtypes(include='number').columns.tolist()
    text_cols = df.select_dtypes(exclude='number').columns.tolist()

    if 'total' in lower or 'soma' in lower:
        rows = []
        for col in numeric_cols[:5]:
            result = con.execute(f'SELECT SUM("{col}") as value FROM dataset').fetchone()[0]
            rows.append({'metric': f'Soma de {col}', 'value': float(result or 0)})
        return {'answer': 'Calculei os totais das principais colunas numéricas.', 'rows': rows}

    if ('maior' in lower or 'top' in lower) and numeric_cols:
        num = numeric_cols[0]
        group = text_cols[0] if text_cols else None
        if group:
            result = con.execute(f'SELECT "{group}" as name, SUM("{num}") as value FROM dataset GROUP BY 1 ORDER BY 2 DESC LIMIT 5').fetchdf()
            return {'answer': f'Top 5 por soma de {num} agrupado por {group}.', 'rows': result.to_dict(orient='records')}

    desc = df.describe(include='all').fillna('').astype(str).reset_index().head(20)
    return {'answer': 'Gerei uma visão geral estatística do dataset.', 'rows': desc.to_dict(orient='records')}
