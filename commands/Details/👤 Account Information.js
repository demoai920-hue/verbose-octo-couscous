/*CMD
  command: 👤 Account Information
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Details

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 🆔 account info, 👤 account, /account, 🗃 account
  group: 
CMD*/

var profile = User.getProperty("profile")
if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}

var level = Libs.ResourcesLib.anotherUserRes("level", user.telegramid)
var cur = Bot.getProperty("cur")
var balance = Libs.ResourcesLib.userRes("balance")
var phpsbuy = Libs.ResourcesLib.userRes("phpsbuy")
let sc = Libs.Random.randomInt(10,90)
let reflist = Libs.ReferralLib.getRefCount()

let tgid = user.telegramid
let button = [
  [
    { text: "🪧 Themes", callback_data: "/theme 1" },
    { text: "❤ Rate Us", callback_data: "/rateus" }
  ],
  [
    { text: "🐌 Transfer Balance", callback_data: "/t_o_bal" },
    { text: "🚀 Account Setting", callback_data: "/acc_setting" }
  ]
]
var tt = `<b>👤 Name :</> <code>${user.first_name}</>
<b>🆔 User ID :</> <code>${chat.chatid}</>

<b>💵 Balance :</> <code>${balance.value()}</> <b>${cur}

⚔️ Level :</> ${level.value()}/1000 <b>Completed
📚 Total Script purchsed :</> <code>${sc}</>`
if (!profile) {
  var ph = "https://telegra.ph/file/48fffc0cc25e2cf093e17.jpg"
} else {
  var ph = profile
}
if (request.message_id) {
  Api.sendPhoto({
    photo: ph,
    caption: tt,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: button }
  })
} else {
  Api.editMessageMedia({
    message_id: request.message.message_id,
    media: {
      type: "photo",
      media: ph,
      caption: tt,
      parse_mode: "html"
    },

    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: button }
  })
}

