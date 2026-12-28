/*CMD
  command: /main#menu
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Other

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: m, 🔙 back
  group: 
CMD*/

if (chat.chat_type != "private") {
  Bot.sendMessage("[Write me in private](https://t.me/" + bot.name + ")", {
    disable_web_page_preview: true
  })
  return
}
var refAmount = parseFloat(Bot.getProperty("ref_in"))
var cur = Bot.getProperty("cur")
var key = Bot.getProperty("Chan")
var referCount = User.getProperty("ReferStatus")
if (referCount == undefined) {
  let refUser = RefLib.getAttractedBy()
  if (refUser) {
    var usernamei =
      "<a href='tg://user?id=" +
      refUser.telegramid +
      " '>" +
      refUser.first_name +
      "</a>"
    var name =
      "<a href='tg://user?id=" +
      user.telegramid +
      " '>" +
      user.first_name +
      "</a>"
    let free = new Date().toLocaleString("en-US", {
      timeZone: "Asia/kolkata"
    })
    var dt = Libs.DateTimeFormat.format(free, "dd/mm/yyyy")

    var pp = `🕵‍♂ ${usernamei} <b>Has Been Invited New User

👨‍💻 User Name:</> ${name}

<b>🪪 Telegram ID:</> <code>${user.telegramid}</>

<b>💕 Invite Date:</> ${dt}

<b>💰 Balance Added:</> ${refAmount} <b>${cur}</>`
    Api.sendMessage({ chat_id: key, text: pp, parse_mode: "html" })

    var refbal = ResLib.anotherUserRes("balance", refUser.telegramid)
    refbal.add(refAmount)
    var rf = Bot.getProperty("reffer_al" + refUser.telegramid, "🔔")
    if (rf == "🔔") {
      Api.sendMessage({
        chat_id: refUser.telegramid,
        text:
          "❤️<b> Your Referral Joined Our Channel</b>\n➕ " +
          refAmount +
          " <b>" +
          cur +
          " Added</b>",
        parse_mode: "html"
      })
      User.setProperty("ReferStatus", "valid", "string")
    }
  }
}
var mes = "👋 *Hey* " + user.first_name + ", *Welcome To Our Bot.*"
var menu1 = User.getProperty("menu")
if (!menu1 || menu1 == 4) {
  Bot.sendKeyboard(
    "👤 Account,💎 Get Fund \n💝 Bonus ,🎒My Bag,📁 Scripts\n🛠 Support,🤩 More\n🛍 Sellers Account 🛍",
    mes
  )
  return
}
if (menu1 == 1) {
  Bot.sendKeyboard(
    "💎 Get Fund, 💝 Bonus\n🎒My Bag,📁 Scripts\n🛠 Support,🤩 More\n🛍 Sellers Account 🛍, 👤 Account",
    mes
  )
  return
}
if (menu1 == 2) {
  Bot.sendKeyboard(
    "👤 Account, 💎 Get Fund\n💝 Bonus, 🎒My Bag,📁 Scripts\n🛠 Support,🤩 More, 🛍 Sellers Account 🛍",
    mes
  )
  return
}
if (menu1 == 3) {
  Bot.sendKeyboard(
    "👤 Account\n💎 Get Fund,💝 Bonus\n🎒My Bag,📁 Scripts\n🛠 Support,🤩 More\n🛍 Sellers Account 🛍",
    mes
  )
  return
}
