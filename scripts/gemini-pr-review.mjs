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

const diff = execSync(
  `git diff ${baseSha}...${headSha} -- . ':(exclude)package-lock.json' ':(exclude)logo_files/*' ':(exclude)*.docx' ':(exclude)*.png' ':(exclude)*.jpg'`,
  { encoding: 'utf8', maxBuffer: 1024 * 1024 * 20 }
).slice(0, 30000);

const prompt = [
  'Act\u00faa como revisor t\u00e9cnico senior en un pipeline DevOps/CI para una app React + Vite.',
  'Revisa el siguiente diff de Pull Request en espa\u00f1ol y reporta de forma concisa:',
  '1) Riesgos de bugs o l\u00f3gica rota, 2) Seguridad o exposici\u00f3n de secretos, 3) Mejoras concretas.',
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
  `Error de Gemini API (${res.status}): ${data?.error?.message || JSON.stringify(data)}`;

if (ghToken && repo && prNumber) {
  await fetch(`https://api.github.com/repos/${repo}/issues/${prNumber}/comments`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${ghToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      body: `### Revisi\u00f3n autom\u00e1tica con Gemini\n\n${reviewText}`
    })
  });
} else {
  console.log(reviewText);
}