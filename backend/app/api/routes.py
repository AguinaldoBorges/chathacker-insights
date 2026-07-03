import json
import os
from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.models.dataset import Dataset
from app.schemas import AskDatasetRequest
from app.services.data_service import save_upload, read_dataframe, profile_dataframe, dataset_summary, ask_duckdb
from app.services.ai_service import executive_summary

router = APIRouter()

@router.get('/health')
def health():
    return {'status': 'ok', 'service': 'ChatHacker Insights'}

@router.get('/datasets')
def list_datasets(db: Session = Depends(get_db)):
    datasets = db.query(Dataset).order_by(Dataset.created_at.desc()).all()
    return {'datasets': datasets}

@router.post('/datasets')
async def upload_dataset(name: str = Form(...), file: UploadFile = File(...), db: Session = Depends(get_db)):
    try:
        content = await file.read()
        path = save_upload(content, file.filename)
        df = read_dataframe(path)
        profile = profile_dataframe(df)
        dataset = Dataset(
            name=name,
            filename=file.filename,
            path=path,
            rows=len(df),
            columns=len(df.columns),
            schema_json=json.dumps(profile, ensure_ascii=False)
        )
        db.add(dataset)
        db.commit()
        db.refresh(dataset)
        return {'dataset': dataset}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get('/datasets/{dataset_id}/summary')
def get_summary(dataset_id: int, db: Session = Depends(get_db)):
    dataset = db.get(Dataset, dataset_id)
    if not dataset:
        raise HTTPException(status_code=404, detail='Dataset não encontrado')
    summary = dataset_summary(dataset.path)
    ai = executive_summary({'kpis': summary['kpis'], 'columns': summary['columns']})
    return {'dataset': dataset, 'summary': summary, 'ai_summary': ai}

@router.post('/datasets/{dataset_id}/ask')
def ask_dataset(dataset_id: int, request: AskDatasetRequest, db: Session = Depends(get_db)):
    dataset = db.get(Dataset, dataset_id)
    if not dataset:
        raise HTTPException(status_code=404, detail='Dataset não encontrado')
    result = ask_duckdb(dataset.path, request.question)
    ai = executive_summary(result, request.question)
    return {'question': request.question, 'result': result, 'ai_summary': ai}

@router.delete('/datasets/{dataset_id}')
def delete_dataset(dataset_id: int, db: Session = Depends(get_db)):
    dataset = db.get(Dataset, dataset_id)
    if not dataset:
        raise HTTPException(status_code=404, detail='Dataset não encontrado')

    # Deletar arquivo do disco
    if dataset.path and os.path.exists(dataset.path):
        try:
            os.remove(dataset.path)
        except Exception as e:
            print(f"Erro ao deletar arquivo: {e}")

    # Deletar registro do banco
    db.delete(dataset)
    db.commit()
    return {'message': 'Dataset deletado com sucesso'}
