/*CMD
  command: /claim
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: *💌 Send Their BB Mail.*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var us = User.getProperty("alrea")
var stat = ResLib.anotherChatRes("claim", "global")
if (!us) {
  stat.add(1)
  User.setProperty("alrea", "..")
  function validateEmail(email) {
    var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/

    return re.test(String(email).toLowerCase())
  }
  if (!validateEmail(message)) {
    Api.sendMessage({
      text: "<i>⚠️ Send a valid email</>",
      parse_mode: "html"
    })
    return
  }
  BBAdmin.installBot({
    email: message,
    bot_id: 1104438
  })
  Api.editMessageText({
    chat_id: "@Privates_Bots",
    message_id: 7067,
    text: `<b>💸 Giveaway Of @PrivatePHPSellerBot!! 

🧬 Just Click On Below Link To Claim.

🌿 Bot Claimed By ${stat.value()} User.</b> `,
    parse_mode: "html",
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "🎡 Click Here To Claim Bot",
            url: "https://t.me/PrivatePHPSellerBot?start=claim"
          }
        ]
      ]
    }
  })
  Api.sendMessage({
    text: "<b>✳Bot Sent!\n\n🖨Email : " + message + "</>",
    parse_mode: "html",
    reply_markup: {
      inline_keyboard: [
        [{ text: "🚀 Visit Channel", url: "t.me/Privates_Bots" }]
      ]
    }
  })
  return
}
Bot.sendMessage("🤧* Claimed Already*")

