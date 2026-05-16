(function attachLogic(root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  root.HexagramLogic = api;
})(typeof window !== "undefined" ? window : globalThis, function createLogic() {
  function coinsToLine(coins) {
    if (!Array.isArray(coins) || coins.length !== 3) {
      throw new Error("coinsToLine expects exactly three coins");
    }

    const heads = coins.filter((coin) => coin === "heads").length;
    const tails = coins.filter((coin) => coin === "tails").length;
    if (heads + tails !== 3) {
      throw new Error("coins must be heads or tails");
    }

    if (heads === 3) {
      return { value: 9, type: "old-yang", bit: "1", label: "老阳" };
    }
    if (heads === 2) {
      return { value: 7, type: "young-yang", bit: "1", label: "少阳" };
    }
    if (heads === 1) {
      return { value: 8, type: "young-yin", bit: "0", label: "少阴" };
    }
    return { value: 6, type: "old-yin", bit: "0", label: "老阴" };
  }

  function linesToCode(bitsFromBottom) {
    if (!Array.isArray(bitsFromBottom) || bitsFromBottom.length !== 6) {
      throw new Error("linesToCode expects six line bits");
    }

    return bitsFromBottom.join("");
  }

  function findHexagramByCode(hexagrams, code) {
    return hexagrams.find((item) => item.code === code) || null;
  }

  function parseCodeText(codeText) {
    const source = String(codeText || "").trim();
    const match = source.match(/^([01]{6})(?:\(([^,，()]+)[,，]([^()]+)\))?/);
    if (!match) {
      return { code: "", omen: "", grade: "" };
    }

    return {
      code: match[1],
      omen: match[2] || "",
      grade: match[3] || "",
    };
  }

  function isDownDownHexagram(hexagram) {
    return hexagram?.grade === "下下卦";
  }

  function createInitialState() {
    return {
      attempt: 1,
      lines: [],
      stage: "opening",
    };
  }

  function resetForRecast(state) {
    return {
      attempt: (state?.attempt || 1) + 1,
      lines: [],
      stage: "casting",
    };
  }

  return {
    coinsToLine,
    createInitialState,
    findHexagramByCode,
    isDownDownHexagram,
    linesToCode,
    parseCodeText,
    resetForRecast,
  };
});
