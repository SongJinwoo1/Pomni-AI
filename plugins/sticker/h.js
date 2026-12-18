import { createSticker } from "../../system/utils.js";

const test = async (m, { conn, args }) => {
  if (!m.quoted) return m.reply("❤️ ~ يرجى الرد على ملصق ~ 💙");
  
  let [pack, author] = args.join(" ").split(" | ");
  
  if (!args.length) {
    return m.reply("📝 *الاستخدام الصحيح:*\n\n.حقوق اسم الباك | اسم المؤلف\n\n*مثال:*\n`.حقوق venom | 2010`");
  }
  
  if (!pack) pack = "Sherlock Holmes";
  if (author === undefined) author = null;
  
  const q = await m.quoted;
  
  const buffer = await createSticker(await q.download(), { mime: q.mimetype, pack, author });

  await conn.sendMessage(
    m.chat,
    { sticker: buffer, contextInfo: context(m.sender, "https://i.pinimg.com/736x/d5/c6/c1/d5c6c1f4a0562c5c7630ae59d19c33c8.jpg") },
    { quoted: global.reply_status }
  );
};

test.usage = ["حقوق نص | نص"];
test.command = ["حقوق"];
test.category = "sticker";
export default test;

const context = (jid, img) => ({
    mentionedJid: [jid],
    isForwarded: true,
    forwardingScore: 1,
    forwardedNewsletterMessageInfo: {
        newsletterJid: global.shiroChannelJid,
        newsletterName: '✧ Shiro ｜ シロ ✧',
        serverMessageId: 0
    },
    externalAdReply: {
        title: "Sherlock Holmes | WhatsApp Bot",
        body: "Follow the ✧ Shiro ｜ シロ ✧ channel on WhatsApp: https://whatsapp.com/channel/0029Vb9DPqf3QxS08Wafyt18",
        thumbnailUrl: img,
        sourceUrl: 'https://whatsapp.com/channel/0029Vb9DPqf3QxS08Wafyt18',
        mediaType: 1,
        renderLargerThumbnail: true
    }
});