let page;

beforeEach(async () => {
  page = await browser.newPage();
});

afterEach(() => {
  page.close();
});

describe("Github page tests", () => {
  beforeEach(async () => {
    await page.goto("https://github.com/team");
  });

  
    test("The h1 header content", async () => { 
    await page.waitForSelector("header div div a", { timeout: 10000 });
    const firstLink = await page.$("header div div a");
    await firstLink.click();
    await page.waitForSelector("h1");
    const title2 = await page.title();
    expect(title2).toEqual(
      "GitHub · Build and ship software on a single, collaborative platform · GitHub"
    );
  }, 30000);

  test("The first link attribute", async () => {
    const actual = await page.$eval("a", (link) => link.getAttribute("href"));
    expect(actual).toEqual("#start-of-content");
  }, 3000);

  test("The page contains Sign in button", async () => {
    const btnSelector = ".btn-muted-mktg.btn-mktg";
    await page.waitForSelector(btnSelector, {
      visible: true,
    });
    const actual = await page.$eval(btnSelector, (link) => link.textContent);
    expect(actual).toContain("Sign up for free");
  }, 4000);
});

describe("Three tests placed describe", () => {
  test("The first main link attribute", async () => {
    await page.goto("https://docs.github.com/en");
    const actual = await page.$eval("main a", (link) =>
      link.getAttribute("href")
    );
    expect(actual).toEqual("/en/get-started");
  }, 3000);

  test("Check title Codespaces", async () => {
    await page.goto("https://github.com/features/codespaces");
    const title = await page.title();
    expect(title).toContain("GitHub Codespaces · GitHub");
  }, 2000);

  test("Check title Marketplace", async () => {
    await page.goto("https://github.com/marketplace");
    const title = await page.title();
    expect(title).toContain("Marketplace · Tools to improve your workflow · GitHub");
  }, 6000);
});