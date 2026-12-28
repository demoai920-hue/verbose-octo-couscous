/*CMD
  command: /manage
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin Panel

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var adm = Bot.getProperty("adminID")
if (adm == chat.chatid) {
  var splt = params.split(" ")
  var us = splt[0]
  var st = splt[1]
  if (st == "✅") {
    var stt = "❌"
  } else {
    var stt = "✅"
  }
  Bot.setProperty(us, stt)
  var main = Bot.getProperty("maintenance")
  var sl = Bot.getProperty("Seller_Panel")
  var dp = Bot.getProperty("dp_st")
  var cp = Bot.getProperty("Captcha")
  var bn = Bot.getProperty("Daily_Bon")
  var str = Bot.getProperty("Store_st")

  var pi = `🪼 <b>You Can Manage Your Bot From Here. 

✅ :- On

❌ :- Off</>`

  var inlkey = [
    [
      {
        text: "⚠️ Maintenance ->>" + main,
        callback_data: "/manage maintenance " + main
      }
    ],
    [
      {
        text: "🛍 Seller Account ->>" + sl,
        callback_data: "/manage Seller_Panel " + sl
      }
    ],
    [{ text: "💎 Deposit ->>" + dp, callback_data: "/manage dp_st " + dp }],
    [{ text: "🦠 Captcha ->>" + cp, callback_data: "/manage Captcha " + cp }],
    [
      {
        text: "🎁 Daily Bonus ->>" + bn,
        callback_data: "/manage Daily_Bon " + bn
      }
    ],
    [
      {
        text: "📁 Store Status ->>" + str,
        callback_data: "/manage Store_st " + str
      }
    ],
    [{ text: "⬅️ Return", callback_data: "/private_panel" }]
  ]

  Api.editMessageText({
    message_id: User.getProperty("private"),
    text: pi,
    parse_mode: "html",
    disable_web_page_preview: true,
    reply_markup: { inline_keyboard: inlkey }
  })
  return
}

