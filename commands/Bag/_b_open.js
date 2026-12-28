/*CMD
  command: /b_open
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Bag

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

var fullBag = User.getProperty("ScriptsBag")
//Bot.sendMessage(fullBag)

var s = Libs.ResourcesLib.userRes("bagitems")
var ism = Libs.ResourcesLib.userRes("bagbitems").value()
var iss = s.value() - ism //Libs.ResourcesLib.userRes("bagcitems")
//   .value()

if (!fullBag) {
  Bot.sendMessage(
    "📚* Your Bag is Empty!! *\nClick *🎒Add to Bag* Button below item to Add in Your Bag."
  )
} else if (fullBag == "") {
  Bot.sendMessage(
    "📚 *Your Bag is Empty!! *\nClick *🎒Add to Bag* Button below item to Add in Your Bag."
  )
} else
  for (var index in fullBag) {
    var info = fullBag[index].name

    var ff = Bot.getProperty("Uploaded" + info)
    var size = ff.file_size
    var ext = ff.file_ext
    var name = ff.file_name
    var prc = ff.file_prc
    var fix = ff.file_fixed
    var des = ff.file_des
    var photo = ff.file_photo
    var cat = ff.file_cat
    var ddd = (prc / fix) * 100
    var dd = 100 - ddd
    var cur = Bot.getProperty("cur")

    if (prc == 0 || prc < 0.001) {
      var cst = "<b>Free</>"
    } else {
      if (fix == prc || fix < prc) {
        var cst = "<i> " + prc + "</> <b>" + cur + "</>"
      } else {
        var cst =
          "<s>" +
          fix +
          "</> <i>" +
          prc +
          "</> <b>" +
          cur +
          "\n➡️ [ " +
          dd.toFixed(1) +
          "% Off On This Script ]</>"
      }
    }
    var thxt = `<b>📚 Script Name:</> <i>${name}</>

<b>🎐 Script Size:</> ${size} <b>KB</>

🪭<b> File Extension:</> ${ext}

💵<b> Price:</> ${cst} 

📜<b> Script Info:</> <i>${des}</>`

    var but = [
      [
        { text: "✅ Buy Now", callback_data: "/bot-buy2004 " + info },
        { text: "❎ Remove To Bag", callback_data: "/rc_bag " + info }
      ]
    ]

    if (!photo || photo == "null") {
      Api.sendMessage({
        text: thxt,
        parse_mode: "html",
        disable_web_page_preview: true,
        reply_markup: { inline_keyboard: but }
      })
    } else {
      Api.sendPhoto({
        photo: photo,
        caption: thxt,
        parse_mode: "html",
        disable_web_page_preview: true,
        reply_markup: { inline_keyboard: but }
      })
    }
  }

