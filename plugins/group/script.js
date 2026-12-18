let handler = async (m, {
    conn,
    bot
}) => {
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
const { images } = bot.config.info;
const img = images.random()
await conn.sendMessage(m.chat, { 
  text: `
GitHub: _*https://github.com/SongJinwoo1/Pomni-AI/tree/main*_

Video: _*https://youtu.be/hA5aCpvesJE?si=pHAEsbDFTVXe2_sq*_

> *لا تنسي وضع نجمة لـ الريبو 🌟*
`,
  contextInfo: context(m.sender, img)
}, { quoted: reply_status });
}
handler.usage = ["سكريبت"];
handler.category = "group";
handler.command = ["سكريبت", "سورس", "sc"];

export default handler;