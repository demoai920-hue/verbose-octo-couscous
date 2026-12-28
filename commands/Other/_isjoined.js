/*CMD
  command: /isjoined
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Other

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("click me to use me")
  return
}
var key = Bot.getProperty("Chan")
var cp = Bot.getProperty("Captcha")
var status = options.result.status

var isJoined =
  status == "member" || status == "administrator" || status == "creator"

if (isJoined) {
  if (cp == "✅") {
    var captchaText = generateCaptchaText(4)
    var arrayOfNum = [
      generateCaptchaText(4),
      generateCaptchaText(4),
      generateCaptchaText(4),
      generateCaptchaText(4),
      generateCaptchaText(4),
      generateCaptchaText(4),
      generateCaptchaText(4),
      generateCaptchaText(4),
      captchaText
    ]
    var arrayOfNum = shuffleCaptchaText(arrayOfNum)
    var inlKeyboard = [[], [], []]
    for (var index in arrayOfNum) {
      inlKeyboard[defineRow(index)].push({
        text: arrayOfNum[index],
        callback_data: "checkAnswer " + captchaText + " " + arrayOfNum[index]
      })
    }
    Api.sendMessage({
      text:
        "*👾 Solve The Captcha For Use This Bot.*\n\n_➡️ Choose This Text:_ *" +
        captchaText +
        "* _From Below Button._",
      parse_mode: "Markdown",
      reply_markup: { inline_keyboard: inlKeyboard }
    })
  } else {
    Bot.runCommand("M")
  }
} else {
  Api.sendPhoto({
    photo: "https://telegra.ph/file/99ff0ba1070e45678c94c.jpg",
    caption:
      "👋<b> Hey " +
      user.first_name +
      ",\n💛 Welcome To Our Seller Bot</>\n\n➡️ " +
      key +
      "\n➡️ @Privates_Bots\n\n<i>💧 You can find your favorite scripts from here, it has very good and cheap scripts. And along with this you can also sell your scripts here. If someone buys your sold scripts, then you will be given its price. So that you can take any scripts from here, and that too absolutely free.</>",
    parse_mode: "html",

    disable_web_page_preview: true,

    reply_markup: {
      inline_keyboard: [[{ text: "🟢 Joined", callback_data: "/joined" }]]
    }
  })
}

