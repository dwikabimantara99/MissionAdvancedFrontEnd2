import { readFile } from "node:fs/promises";
import { courses } from "../src/data/courses.js";
import { learningPlan } from "../src/data/learningPlan.js";

const rootUrl = new URL("..", import.meta.url);
const forceSeed = process.argv.includes("--force");

async function readEnvFile() {
  try {
    const env = await readFile(new URL(".env", rootUrl), "utf8");

    return Object.fromEntries(
      env
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line && !line.startsWith("#") && line.includes("="))
        .map((line) => {
          const [key, ...value] = line.split("=");
          return [key, value.join("=")];
        })
    );
  } catch {
    return {};
  }
}

function joinUrl(baseUrl, endpoint) {
  return `${baseUrl.replace(/\/$/, "")}/${endpoint.replace(/^\//, "")}`;
}

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function requestJson(url, options = {}, attempt = 0) {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    },
    ...options
  });

  if (response.status === 429 && attempt < 5) {
    const retryAfter = Number(response.headers.get("retry-after"));
    const delay = Number.isFinite(retryAfter) ? retryAfter * 1000 : (attempt + 1) * 1800;
    await wait(delay);
    return requestJson(url, options, attempt + 1);
  }

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`${response.status} ${response.statusText}: ${text}`);
  }

  return response.status === 204 ? null : response.json();
}

function removeLocalId(item) {
  const { id, ...payload } = item;
  return payload;
}

async function clearResource({ data, label, url }) {
  for (const item of data) {
    await requestJson(`${url}/${item.id}`, { method: "DELETE" });
    await wait(250);
  }

  console.log(`Berhasil membersihkan ${data.length} data lama dari ${label}.`);
}

async function seedResource({ data, label, url }) {
  let existingData;

  try {
    existingData = await requestJson(url);
  } catch (error) {
    console.error(`Gagal membaca resource ${label}.`);
    console.error(error.message);
    console.error(`Pastikan resource "${label}" sudah dibuat di dashboard MockAPI.`);
    return false;
  }

  if (Array.isArray(existingData) && existingData.length > 0 && !forceSeed) {
    console.log(`Lewati ${label}: sudah ada ${existingData.length} data.`);
    return true;
  }

  if (Array.isArray(existingData) && existingData.length > 0 && forceSeed) {
    await clearResource({ data: existingData, label, url });
  }

  for (const item of data) {
    await requestJson(url, {
        body: JSON.stringify(removeLocalId(item)),
        method: "POST"
    });
    await wait(250);
  }

  console.log(`Berhasil seed ${data.length} data ke ${label}.`);
  return true;
}

const env = await readEnvFile();
const baseUrl =
  process.env.VITE_API_BASE_URL ||
  env.VITE_API_BASE_URL ||
  "https://6a195bfa489e47157519d769.mockapi.io";
const coursesEndpoint = process.env.VITE_COURSES_ENDPOINT || env.VITE_COURSES_ENDPOINT || "courses";
const plansEndpoint =
  process.env.VITE_LEARNING_PLANS_ENDPOINT || env.VITE_LEARNING_PLANS_ENDPOINT || "learning-plans";

console.log(`MockAPI base URL: ${baseUrl}`);

const results = [];

results.push(
  await seedResource({
    data: courses,
    label: coursesEndpoint,
    url: joinUrl(baseUrl, coursesEndpoint)
  })
);

results.push(
  await seedResource({
    data: learningPlan,
    label: plansEndpoint,
    url: joinUrl(baseUrl, plansEndpoint)
  })
);

if (results.every(Boolean)) {
  console.log("Seed MockAPI selesai.");
} else {
  process.exitCode = 1;
}
