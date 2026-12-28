/*CMD
  command: /script
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Auto Script

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 📁 scripts, ⬅️ back, 📂 buy codes
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var broadcast = Bot.getProperty("Broadcast") ? Bot.getProperty("Broadcast") : []

if (!broadcast.includes(user.telegramid)) {
  broadcast.push(user.telegramid)
  Bot.setProperty("Broadcast", broadcast, "json")
}
Bot.sendKeyboard(
  "🛍 Lifafa,🍭 Campaign, 🎮 Game\n🍄 Cool, 🦁 PLP, 🎛 Panel\n🤖 Bots,🎨 Logo, 🔒 Premium\n💫 Rare,👽 APK,🆓 Free\n😎 Awesome, 🔩 Tools, 🌟 Booster\n🔙 Back, Next 🔜",
  "*😍 Welcome,* _Buy Now Your Dream Script Here_"
)

