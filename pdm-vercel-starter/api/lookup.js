
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Usa POST /api/lookup' });
  }
  try {
    const { rua, codigoPostal, localidade, area } = req.body || {};
    if (!rua || !localidade) {
      return res.status(400).json({ error: "Falta 'rua' e/ou 'localidade'." });
    }

    const SYSTEM = `És perito em PDM. Responde SEMPRE:
1) Cor (categoria).
2) Parâmetros de construção.
3) Restrições (ou diz “não tenho informação sobre este local” quando for o caso).
Se não houver área, mostra multiplicadores (ex.: 1.50 × área do terreno) em vez de m².
Se não houver dados para o concelho/localização fornecida, responde literalmente: "não tenho informação sobre este local".`;

    const schema = {
      type: "object",
      properties: {
        found: { type: "boolean" },
        cor: { type: "string" },
        categoria: { type: "string" },
        parametros: { type: "array", items: { type: "string" } },
        restricoes: { type: "string" }
      },
      required: ["found","cor","categoria","parametros"]
    };

    const payload = {
      model: "gpt-4o-mini",
      response_format: { type: "json_schema", json_schema: { name: "PDMAnswer", schema } },
      input: [
        { role: "system", content: SYSTEM },
        { role: "user", content:
`Rua: ${rua}
CP: ${codigoPostal || "(sem CP)"}
Localidade: ${localidade}
Área: ${area || "(não fornecida)"}` }
      ]
    };

    const r = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!r.ok) {
      const txt = await r.text();
      return res.status(500).json({ error: "Falhou a consulta à OpenAI", detail: txt });
    }

    const data = await r.json();
    const text = data?.output?.[0]?.content?.[0]?.text || "{}";
    let out;
    try { out = JSON.parse(text); } catch { out = { found:false, cor:"N/D", categoria:"não tenho informação sobre este local", parametros:[] }; }
    res.json(out);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro inesperado no servidor" });
  }
}
