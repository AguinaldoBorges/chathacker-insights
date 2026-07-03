from sqlalchemy import Column, Integer, String, DateTime, Text
from sqlalchemy.sql import func
from app.core.db import Base

class Dataset(Base):
    __tablename__ = 'datasets'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    filename = Column(String(255), nullable=False)
    path = Column(String(500), nullable=False)
    rows = Column(Integer, default=0)
    columns = Column(Integer, default=0)
    schema_json = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
