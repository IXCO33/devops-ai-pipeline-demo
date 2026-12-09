import { execSync } from 'node:child_process';

const apiKey = process.env.GEMINI_API_KEY;
const ghToken = process.env.GITHUB_TOKEN;
const repo = process.env.GITHUB_REPOSITORY;
const baseSha = process.env.BASE_SHA;
const headSha = process.env.HEAD_SHA;
const prNumber = process.env.PR_NUMBER;

if (!apiKey) {
  console.error('Falta GEMINI_API_KEY.');
  process.exit(1);
}

const diff = execSync(`git diff ${baseSha}..${headSha}`, {
  maxBuffer: 1024 * 1024 * 4
}).toString('utf8').slice(0, 24000);

const prompt = [
  'Actúa como revisor técnico senior en un pipeline DevOps/CI para una app React + Vite.',
  'Revisa el siguiente diff de Pull Request en español y reporta de forma concisa:',
  '1) Riesgos de bugs o lógica rota, 2) Seguridad o exposición de secretos, 3) Mejoras concretas.',
  diff
].join('\n\n');

const res = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }]
    })
  }
);

const data = await res.json();
const reviewText =
  data?.candidates?.[0]?.content?.parts?.[0]?.text ||
  'No se recibió respuesta de revisión de Gemini.';

if (ghToken && repo && prNumber) {
  await fetch(`https://api.github.com/repos/${repo}/issues/${prNumber}/comments`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${ghToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      body: `### Revisión automática con Gemini\n\n${reviewText}`
    })
  });
} else {
  console.log(reviewText);
}