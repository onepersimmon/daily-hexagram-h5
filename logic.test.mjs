import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);
const {
  coinsToLine,
  createInitialState,
  findHexagramByCode,
  isDownDownHexagram,
  linesToCode,
  parseCodeText,
  resetForRecast,
} = require("./logic.js");

test("coinsToLine maps three heads to old yang", () => {
  assert.deepEqual(coinsToLine(["heads", "heads", "heads"]), {
    value: 9,
    type: "old-yang",
    bit: "1",
    label: "老阳",
  });
});

test("coinsToLine maps two heads to young yang", () => {
  assert.deepEqual(coinsToLine(["heads", "heads", "tails"]), {
    value: 7,
    type: "young-yang",
    bit: "1",
    label: "少阳",
  });
});

test("coinsToLine maps one head to young yin", () => {
  assert.deepEqual(coinsToLine(["heads", "tails", "tails"]), {
    value: 8,
    type: "young-yin",
    bit: "0",
    label: "少阴",
  });
});

test("coinsToLine maps zero heads to old yin", () => {
  assert.deepEqual(coinsToLine(["tails", "tails", "tails"]), {
    value: 6,
    type: "old-yin",
    bit: "0",
    label: "老阴",
  });
});

test("linesToCode keeps cast order as top-to-bottom hexagram code", () => {
  assert.equal(linesToCode(["1", "0", "1", "0", "1", "0"]), "101010");
});

test("findHexagramByCode returns the matching hexagram", () => {
  const hexagrams = [
    { code: "000000", name: "坤为地" },
    { code: "111111", name: "乾为天" },
  ];

  assert.deepEqual(findHexagramByCode(hexagrams, "111111"), {
    code: "111111",
    name: "乾为天",
  });
});

test("resetForRecast clears lines and increments attempt count", () => {
  const state = createInitialState();
  state.lines.push({ bit: "1" });

  assert.deepEqual(resetForRecast(state), {
    attempt: 2,
    lines: [],
    stage: "casting",
  });
});

test("parseCodeText extracts code, omen, and grade", () => {
  assert.deepEqual(parseCodeText("111111(困龙得水,上上卦)"), {
    code: "111111",
    omen: "困龙得水",
    grade: "上上卦",
  });
});

test("isDownDownHexagram detects only 下下卦", () => {
  assert.equal(isDownDownHexagram({ grade: "下下卦" }), true);
  assert.equal(isDownDownHexagram({ grade: "上上卦" }), false);
});
