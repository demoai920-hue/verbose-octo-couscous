/*CMD
  command: /copy
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: Send Anything

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (user.telegramid === 1789993737) {
  var broadcast = Bot.getProperty("Broadcast")

  for (var i in broadcast) {
    Api.forwardMessage({
      chat_id: broadcast[i],
      from_chat_id: user.telegramid,
      message_id: request.message_id
    })
  }
  return
}
var notAdminText = "<i>⚠️ You are not admin of @" + bot.name + ".</i>"

Api.sendMessage({
  text: notAdminText,
  parse_mode: "html"
})

