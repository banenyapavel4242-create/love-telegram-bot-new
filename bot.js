require("dotenv").config();

const express = require("express");
const { Telegraf, Markup } = require("telegraf");

const token = process.env.BOT_TOKEN;
const webAppUrl = process.env.WEB_APP_URL;

if (!token || !webAppUrl) {
  throw new Error("Укажите BOT_TOKEN и WEB_APP_URL в файле .env");
}

const bot = new Telegraf(token);
const app = express();

app.use(express.static("public"));

bot.start(async (ctx) => {
  await ctx.reply(
    "Для тебя кое-что особенное ❤️\\nНажми на кнопку ниже, чтобы открыть приложение.",
    Markup.inlineKeyboard([
      Markup.button.webApp("Открыть ❤️", webAppUrl)
    ])
  );
});

bot.command("love", async (ctx) => {
  await ctx.reply(
    "Пусть эти слова напомнят, как много значит любовь ❤️",
    Markup.inlineKeyboard([
      Markup.button.webApp("Показать ❤️", webAppUrl)
    ])
  );
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Mini App server listening on port ${port}`);
});

bot.launch();
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));