/*CMD
  command: /payrej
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

if (request.data) {
  var message_id = request.message.message_id
  var chat_id = request.message.chat.id

  Api.deleteMessage({
    chat_id: chat_id,
    message_id: message_id
  })
}

Api.sendMessage({
  chat_id: params,
  text:
    "*🥲 Your Payment Request Rejected By Admin\n\n➡️ Reasons Can Be:*\n\n_1. Fake Screenshot Of Payment. \n2. Screenshot You Sent That Already Used. \n3. Maybe OTR Id is wrong._",
  parse_mode: "Markdown"
})

