export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export async function getDatasets() {
  const res = await fetch(`${API_URL}/datasets`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Erro ao listar datasets');
  return res.json();
}

export async function uploadDataset(name: string, file: File) {
  const form = new FormData();
  form.append('name', name);
  form.append('file', file);
  const res = await fetch(`${API_URL}/datasets`, { method: 'POST', body: form });
  if (!res.ok) throw new Error('Erro ao enviar dataset');
  return res.json();
}

export async function deleteDataset(id: number) {
  const res = await fetch(`${API_URL}/datasets/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Erro ao deletar dataset');
  return res.json();
}

export async function getSummary(id: number) {
  const res = await fetch(`${API_URL}/datasets/${id}/summary`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Erro ao carregar resumo');
  return res.json();
}

export async function askDataset(id: number, question: string) {
  const res = await fetch(`${API_URL}/datasets/${id}/ask`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question })
  });
  if (!res.ok) throw new Error('Erro ao perguntar ao dataset');
  return res.json();
}
