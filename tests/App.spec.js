const {
	test,
	expect
} = require("@playwright/test");
const {
	chromium
} = require("playwright");
const {
	email,
	password
} = require("../user");

test("checking the page", async ({
	page
}) => {
	// Go to https://netology.ru/free/management#/
	await page.goto("https://netology.ru/free/management#/");

	// Click a
	await page.click("a");
	await expect(page).toHaveURL("https://netology.ru/");

	// Click text=Учиться бесплатно
	await page.click("text=Учиться бесплатно");
	await expect(page).toHaveURL("https://netology.ru/free");
});

test("Successful authorization", async ({
	page
}) => {
	await page.goto("https://netology.ru/?modal=sign_in");

	await page.fill('[placeholder="Email"]', email);

	await page.fill('[placeholder="Пароль"]', password);

	await page.click('[data-testid="login-submit-btn"]');

	await expect(page.locator("text = Моё обучение")).toContainText(
		"Моё обучение"
	);
});

test("Invalid email", async ({
	page
}) => {
	await page.goto('https://netology.ru/?modal=sign_in');
	await page.getByRole('textbox', {
		name: 'Email'
	}).click();
	await page.getByRole('textbox', {
		name: 'Email'
	}).fill('email@mail.ru');
	await page.getByRole('textbox', {
		name: 'Пароль'
	}).click();
	await page.getByRole('textbox', {
		name: 'Пароль'
	}).fill('123456');
	await page.getByTestId('login-submit-btn').click();

	await expect(page.locator('[data-testid="login-error-hint"]')).toContainText(
		"Вы ввели неправильно логин или пароль."
	);


})