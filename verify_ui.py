from pathlib import Path
from playwright.sync_api import expect, sync_playwright


BASE_URL = "http://127.0.0.1:4174"
SCREENSHOT = Path("/Users/persimmon/project/daily-hexagram-h5/mobile-result.png")


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True)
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
    expect(page.locator("#recastButton")).to_contain_text("我命由我不由天")
    page.screenshot(path=str(SCREENSHOT), full_page=True)

    page.locator("#recastButton").click()
    expect(page.locator("#castingTitle")).to_contain_text("摇第 1 爻")
    expect(page.locator("#attemptPill")).to_have_text("第 2 次")

    browser.close()
