/*CMD
  command: /ctask
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (user.telegramid == 1789993737) {
var inl = [
  [{ title: "🤖 Telegram Bot & Channel", command: "/ccct tg" }],
  [{ title: "🔖 Other Site", command: "/ccct oth" }]
]
var tt = "🔥* Choose Your Task Categories*"
Bot.sendInlineKeyboard(inl, tt)
return
}

