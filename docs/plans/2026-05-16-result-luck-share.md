# Result Luck And Share Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add hexagram luck grading, a down-down hexagram unlucky-transfer interaction, and static-friendly sharing to the mobile H5.

**Architecture:** Extend existing generated `hexagrams-data.js` with parsed luck fields from the scraped source, keep all runtime behavior in `index.html` and pure helpers in `logic.js`, and verify with Node tests plus Playwright mobile flow. Sharing stays static-host compatible: use Web Share API when available, otherwise copy URL and render a share-card preview in-page.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Node built-in test runner, Python Playwright verification, GitHub Pages.

---

### Task 1: Data Parsing Tests

**Files:**
- Modify: `/Users/persimmon/project/daily-hexagram-h5/logic.test.mjs`
- Modify: `/Users/persimmon/project/daily-hexagram-h5/logic.js`

**Step 1: RED**

Add tests for:

- `parseCodeText("111111(困龙得水,上上卦)")` returns `{ code: "111111", omen: "困龙得水", grade: "上上卦" }`
- `isDownDownHexagram({ grade: "下下卦" })` returns `true`
- `isDownDownHexagram({ grade: "上上卦" })` returns `false`

Run `node --test logic.test.mjs` and confirm failure because helpers are missing.

**Step 2: GREEN**

Implement and export `parseCodeText` and `isDownDownHexagram`.

Run `node --test logic.test.mjs`.

### Task 2: Regenerate Data

**Files:**
- Modify: `/Users/persimmon/project/daily-hexagram-h5/build-data.mjs`
- Generate: `/Users/persimmon/project/daily-hexagram-h5/hexagrams-data.js`

Use `parseCodeText` to write:

- `omen`
- `grade`
- `codeText`

Run `node build-data.mjs`, then validate 64 records and known samples.

### Task 3: Result UI

**Files:**
- Modify: `/Users/persimmon/project/daily-hexagram-h5/index.html`
- Modify: `/Users/persimmon/project/daily-hexagram-h5/verify_ui.py`

Add result header display:

- `困龙得水 · 上上卦`
- readable code text card

Add down-down-only action:

- Button text: `踩小人转运`
- Animation: paper figure gets stomped several times
- Completion text: `霉运已转移到小人身上`
- Completion button: `重新摇一卦`

### Task 4: Sharing

**Files:**
- Modify: `/Users/persimmon/project/daily-hexagram-h5/index.html`
- Modify: `/Users/persimmon/project/daily-hexagram-h5/verify_ui.py`

Add:

- `分享卦象` button
- Web Share API branch
- clipboard fallback
- in-page share card preview with hexagram, grade, omen, and summary

### Task 5: Verify, Commit, Publish

Run:

```bash
node --test logic.test.mjs
python3 verify_ui.py
git status --short
git diff --stat
git add .
git commit -m "feat: add luck grade and share flow"
git push
```

Then confirm GitHub Pages returns HTTP 200.
