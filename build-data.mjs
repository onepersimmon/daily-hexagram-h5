import fs from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { parseCodeText } = require("./logic.js");

const SOURCE = "/Users/persimmon/project/buyiju-zhouyi-64gua/zhouyi_64gua.json";
const TARGET = "/Users/persimmon/project/daily-hexagram-h5/hexagrams-data.js";

function pickSection(sections, heading) {
  return sections.find((section) => section.heading === heading)?.text || "";
}

const source = JSON.parse(await fs.readFile(SOURCE, "utf8"));
const hexagrams = source.hexagrams.map((item) => {
  const parsed = parseCodeText(item.overview?.编码);
  if (!parsed.code) {
    throw new Error(`Missing six-bit code in: ${item.overview?.编码}`);
  }

  return {
    number: item.number,
    name: item.name,
    code: parsed.code,
    omen: parsed.omen,
    grade: parsed.grade,
    imageUrl: item.image_url,
    title: item.title,
    vibe: item.overview?.卦象意象 || "",
    overview: {
      codeText: item.overview?.编码 || "",
      guaci: item.overview?.卦辞 || "",
      tuiduan: item.overview?.推断 || "",
      daxiang: item.overview?.大象 || "",
      yunshi: item.overview?.运势 || "",
      love: item.overview?.爱情 || "",
      illness: item.overview?.疾病 || "",
      lost: item.overview?.失物 || "",
      lawsuit: item.overview?.诉讼 || "",
    },
    original: pickSection(item.sections, "周易卦爻辞原文"),
    explanation: pickSection(item.sections, "周易卦爻辞解文"),
  };
});

if (hexagrams.length !== 64) {
  throw new Error(`Expected 64 hexagrams, got ${hexagrams.length}`);
}

const codes = new Set(hexagrams.map((item) => item.code));
if (codes.size !== 64) {
  throw new Error(`Expected 64 unique codes, got ${codes.size}`);
}

const missingGrades = hexagrams.filter((item) => !item.omen || !item.grade);
if (missingGrades.length) {
  throw new Error(`Missing omen or grade for ${missingGrades.length} records`);
}

await fs.writeFile(
  TARGET,
  `(function attachHexagramData(root) {\n  root.HEXAGRAMS = ${JSON.stringify(hexagrams, null, 2)};\n})(typeof window !== "undefined" ? window : globalThis);\n`,
  "utf8",
);
