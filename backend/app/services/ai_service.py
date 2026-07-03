import google.generativeai as genai
from app.core.config import settings


def executive_summary(dataset_profile: dict, question: str | None = None) -> str:
    if not settings.gemini_api_key:
        return (
            'Resumo automático local: o dataset foi carregado com sucesso. '
            'Analise os KPIs, a prévia da tabela e os gráficos gerados. '
            'Para ativar o Gemini, configure GEMINI_API_KEY no backend/.env.'
        )

    genai.configure(api_key=settings.gemini_api_key)
    model = genai.GenerativeModel(settings.gemini_model)
    prompt = f"""
    Você é um analista de dados. Explique em português, de forma objetiva e executiva,
    os principais pontos deste dataset. Perfil: {dataset_profile}. Pergunta: {question or 'resumo geral'}.
    Não invente dados. Baseie-se apenas no perfil recebido.
    """
    response = model.generate_content(prompt)
    return response.text
