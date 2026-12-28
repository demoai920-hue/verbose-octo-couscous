/*CMD
  command: /upiqr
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

var tt =
  "🔝<b> Send INR On This QR Code. \nUsing Any Upi App</b>\n\n👷 <b>Name:</b> <code>Raj Nandan Kumar</code>\n❤️‍🔥 <b>UPI ID: </b><code>rajnandan672014-1@okicici</code>\n\n<i>💛 Scan This Qr Code Or Paste Upi Id Directly And Pay Then Take A Screenshot And Send After Clicking Paid Button</i>\n\n<b>🤩 Offer Active </b><i>» Deposit through UPI and Get ×2 Amount!!</i>"
var mm = User.getProperty("dep")
var button = [
  [
    { text: "✅ Deposit", callback_data: "/upipay" },
    { text: "⬅️ Back", callback_data: "/inr" }
  ]
]
Api.editMessageMedia({
  message_id: request.message.message_id,
  media: {
    type: "photo",
    media: "https://telegra.ph/file/d235d73cdfa2ed6d2fdba.jpg",
    caption: tt,
    parse_mode: "html"
  },
  disable_web_page_preview: true,
  reply_markup: { inline_keyboard: button }
})

