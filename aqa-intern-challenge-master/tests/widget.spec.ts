import { test, expect } from '@playwright/test';
import {WidgetPage} from "./widget.page";

test.describe('Uchi.ru widget ', () => {
  let widgetPage: WidgetPage;

  test.beforeEach(async ({page}) => {
    widgetPage = new WidgetPage(page);

    // open uchi.ru main page
    await page.goto('/');

    // close cookies popup
    await page.click('._UCHI_COOKIE__button');

    //open widget
    await widgetPage.openWidget();
  });

  test('opens', async () => {
    const body = widgetPage.getWidgetBody()

    await expect(body).toBeVisible()
  });

  test('has correct title', async () => {
    const title = await widgetPage.getTitle();

    expect(title).toEqual('База знаний Учи.ру');
  });

  test('has popular articles', async () => {
    const articles = await widgetPage.getPopularArticles()

    expect(articles).not.toBeNull()
    await expect(articles).toHaveCount(5);

  })
});
