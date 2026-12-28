/*CMD
  command: /trans
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Group Help

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if (!request.reply_to_message) {
  Bot.sendMessage("*⚠️ Incorrect Format use*\n`reply to user`")
  return
}
if (!params) {
  var lang = "en"
} else {
  var lang = params
}
var text = request.reply_to_message.text
var cod = request.reply_to_message.from.language_code

var url =
  "https://tkkytrsop.live/Translate.php?lang=" +
  lang +
  "&text=" +
  encodeURIComponent(text)
HTTP.get({
  url: url,
  folow_redirects: true,
  success: "/translated " + cod + "-" + lang
})

