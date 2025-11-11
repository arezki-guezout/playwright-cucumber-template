import { Given, Then, When } from "@cucumber/cucumber";
//import { ICustomWorld } from "../support/custom-world";
import { expect } from "@playwright/test";


When('je saisi {string} et {string}', async function(s: string, s2: string) {
  // Write code here that turns the phrase above into concrete actions
  await this.page?.locator("#user-name").fill(s)
  await this.page?.locator("#password").fill(s2)
})
Given('je suis sur {string}', async function(s: string) {
  // Write code here that turns the phrase above into concrete action
  await this.page?.goto(s)
})

When('je click sur login', async function()  {
  // Write code here that turns the phrase above into concrete actions
  await this.page?.locator("#login-button").click()
})

Then('je suis surredirige vers {string}', async function(s: string) {
  // Write code here that turns the phrase above into concrete actions
  await expect(this.page!).toHaveURL(s)
})
