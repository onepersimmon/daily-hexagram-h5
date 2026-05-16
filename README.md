# Daily Hexagram H5

手机 H5 单页：每日一卦、三枚铜钱、六次摇卦、匹配六十四卦解读。

结果页支持：

- 手气档位：例如 `困龙得水 · 上上卦`
- 下下卦专属 `踩小人转运`
- 分享卦象卡片和系统分享/复制兜底

视觉素材在 `assets/`：

- `coin-head.png`
- `coin-tail.png`
- `turtle-shell.png`
- `paper-villain.png`
- `stomp-foot.png`

## Open

可以直接打开 `index.html`，也可以用静态服务预览：

```bash
python3 -m http.server 4174
```

然后访问 `http://localhost:4174`。

## Test

```bash
node --test logic.test.mjs
```
