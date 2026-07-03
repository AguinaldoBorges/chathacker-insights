'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { askDataset, deleteDataset, getDatasets, getSummary, uploadDataset } from '@/lib/api';

const Markdown = dynamic(() => import('react-markdown'), { ssr: false });

type Dataset = { id: number; name: string; filename: string; rows: number; columns: number; created_at: string };

export default function Dashboard() {
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [summary, setSummary] = useState<any>(null);
  const [name, setName] = useState('Vendas Q1');
  const [file, setFile] = useState<File | null>(null);
  const [question, setQuestion] = useState('Qual é o total das principais colunas?');
  const [answer, setAnswer] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function loadDatasets() {
    try {
      const data = await getDatasets();
      setDatasets(data.datasets || []);
      if (!selected && data.datasets?.[0]) setSelected(data.datasets[0].id);
    } catch (error) {
      console.error('Erro ao carregar datasets:', error);
    }
  }

  useEffect(() => { loadDatasets(); }, []);

  useEffect(() => {
    if (!selected) return;
    getSummary(selected).then(setSummary).catch(console.error);
  }, [selected]);

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    try {
      const data = await uploadDataset(name, file);
      setName('Vendas Q1');
      setFile(null);
      await loadDatasets();
      setSelected(data.dataset.id);
    } catch (error) {
      alert('Erro ao enviar dataset');
    } finally {
      setLoading(false);
    }
  }

  async function handleAsk(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setLoading(true);
    try {
      setAnswer(await askDataset(selected, question));
    } catch (error) {
      alert('Erro ao analisar dados');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: number, e: React.MouseEvent) {
    e.stopPropagation();
    if (!confirm('Tem certeza que deseja deletar este dataset?')) return;
    setLoading(true);
    try {
      await deleteDataset(id);
      if (selected === id) {
        setSelected(null);
        setSummary(null);
        setAnswer(null);
      }
      await loadDatasets();
    } catch (error) {
      alert('Erro ao deletar dataset');
    } finally {
      setLoading(false);
    }
  }

  const chart = summary?.summary?.charts?.[0];
  const kpis = summary?.summary?.kpis;

  return (
    <main className="mx-auto max-w-7xl p-6">
      <section className="mb-8">
        <p className="text-cyan-300">ChatHacker Ecosystem</p>
        <h1 className="text-4xl font-bold">ChatHacker Insights</h1>
        <p className="mt-3 max-w-3xl text-slate-300">
          Faça upload de CSV, Excel ou JSON, visualize KPIs, gere gráficos e converse com seus dados usando IA.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <aside className="space-y-6">
          <form onSubmit={handleUpload} className="card space-y-4">
            <h2 className="text-xl font-semibold">Novo dataset</h2>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome do dataset"
            />
            <input
              className="input"
              type="file"
              accept=".csv,.xlsx,.xls,.json"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            <button disabled={loading || !file} className="btn w-full">
              {loading ? 'Enviando...' : 'Enviar arquivo'}
            </button>
          </form>

          <div className="card">
            <h2 className="mb-4 text-xl font-semibold">Datasets</h2>
            <div className="space-y-3">
              {datasets.length === 0 ? (
                <p className="text-slate-400">Nenhum dataset ainda</p>
              ) : (
                datasets.map((d) => (
                  <div key={d.id} className="flex gap-2 items-start">
                    <button
                      onClick={() => setSelected(d.id)}
                      className={`flex-1 rounded-xl border p-3 text-left transition ${selected === d.id ? 'border-cyan-400 bg-cyan-400/10' : 'border-white/10 bg-white/5 hover:border-white/20'}`}
                    >
                      <strong>{d.name}</strong>
                      <p className="text-sm text-slate-400">{d.rows} linhas • {d.columns} colunas</p>
                    </button>
                    <button
                      onClick={(e) => handleDelete(d.id, e)}
                      disabled={loading}
                      className="rounded-xl border border-white/10 bg-red-500/20 px-3 py-2 text-red-300 hover:bg-red-500/40 disabled:opacity-50 transition"
                    >
                      ✕
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </aside>

        <section className="space-y-6">
          {!selected && (
            <div className="card text-center py-8 text-slate-400">
              <p>Selecione ou envie um dataset para começar</p>
            </div>
          )}

          {kpis && (
            <div className="grid gap-4 md:grid-cols-5">
              {Object.entries(kpis).map(([key, value]) => (
                <div className="card" key={key}>
                  <p className="text-sm text-slate-400">{key}</p>
                  <p className="text-2xl font-bold">{String(value)}</p>
                </div>
              ))}
            </div>
          )}

          {summary && (
            <div className="card">
              <h2 className="mb-4 text-xl font-semibold">Resumo com IA</h2>
              <div className="prose prose-invert max-w-none">
                <Markdown>{summary?.ai_summary}</Markdown>
              </div>
            </div>
          )}

          {chart && (
            <div className="card h-96">
              <h2 className="mb-4 text-xl font-semibold">{chart.title}</h2>
              <ResponsiveContainer width="100%" height="85%">
                <BarChart data={chart.data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#06b6d4" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {selected && (
            <form onSubmit={handleAsk} className="card space-y-4">
              <h2 className="text-xl font-semibold">Pergunte aos dados</h2>
              <input
                className="input"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ex: Qual vendedor vendeu mais?"
              />
              <button disabled={loading} className="btn">
                {loading ? 'Analisando...' : 'Analisar'}
              </button>
            </form>
          )}

          {answer && (
            <div className="card overflow-auto">
              <h2 className="mb-3 text-xl font-semibold">Resposta</h2>
              <div className="prose prose-invert max-w-none mb-4">
                <Markdown>{answer.ai_summary}</Markdown>
              </div>
              <pre className="rounded-xl bg-black/30 p-4 text-sm overflow-x-auto">{JSON.stringify(answer.result.rows, null, 2)}</pre>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}
