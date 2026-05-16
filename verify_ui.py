from pathlib import Path
from playwright.sync_api import expect, sync_playwright


BASE_URL = "http://127.0.0.1:4174"
SCREENSHOT = Path("/Users/persimmon/project/daily-hexagram-h5/mobile-result.png")


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True)
    page.add_init_script(
        """
        (() => {
          const sequence = [
            0.6, 0.4, 0.4,
            0.6, 0.6, 0.4,
            0.6, 0.4, 0.4,
            0.6, 0.4, 0.4,
            0.6, 0.4, 0.4,
            0.6, 0.6, 0.4
          ];
          let index = 0;
          Math.random = () => sequence[index++] ?? 0.4;
        })();
        """
    )
    page.goto(BASE_URL)
    page.wait_for_load_state("networkidle")

    expect(page.locator("#openingTitle")).to_have_text("摇出今天的卦")
    expect(page.locator(".orbit-coin img")).to_have_attribute("src", "assets/coin-head.png")
    page.locator("#startButton").click()
    expect(page.locator("#castingTitle")).to_contain_text("摇第 1 爻")
    expect(page.locator(".shell-vessel img")).to_have_attribute("src", "assets/turtle-shell.png")
    expect(page.locator(".coin img").first).to_have_attribute("src", "assets/coin-head.png")
    page.locator("#tossButton").click()
    expect(page.locator(".coin.tossing")).to_have_count(3)
    expect(page.locator(".shell-vessel.shaking")).to_have_count(1)
    page.wait_for_timeout(950)

    for index in range(5):
        page.locator("#tossButton").click()
        page.wait_for_timeout(950 if index < 4 else 1300)

    expect(page.locator("#resultStage.active #resultTitle")).not_to_have_text("")
    expect(page.locator("#luckBadge")).to_contain_text("下下卦")
    expect(page.locator("#villainButton")).to_contain_text("踩小人转运")
    page.locator("#shareButton").click()
    expect(page.locator("#sharePanel.active")).to_have_count(1)
    expect(page.locator("#shareCardMeta")).to_contain_text("下下卦")
    page.locator("#villainButton").click()
    expect(page.locator("#villainPanel.active")).to_have_count(1)
    expect(page.locator(".paper-villain img")).to_have_attribute("src", "assets/paper-villain.png")
    expect(page.locator(".stomp-foot img")).to_have_attribute("src", "assets/stomp-foot.png")
    page.wait_for_timeout(2500)
    expect(page.locator("#villainText")).to_contain_text("霉运已转移到小人身上")
    expect(page.locator("#villainButton")).to_contain_text("重新摇一卦")
    expect(page.locator("#recastButton")).to_contain_text("我命由我不由天")
    page.screenshot(path=str(SCREENSHOT), full_page=True)

    page.locator("#recastButton").click()
    expect(page.locator("#castingTitle")).to_contain_text("摇第 1 爻")
    expect(page.locator("#attemptPill")).to_have_text("第 2 次")

    browser.close()
