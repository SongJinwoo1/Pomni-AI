import { Client } from 'meowsab';
import { group, access } from "./system/control.js";
import UltraDB from "./system/UltraDB.js";
import sub from './sub.js';

const botPhoneNumber = process.env.BOT_PHONE_NUMBER?.replace(/^\+/, '') || '';

/* =========== Client ========== */
const client = new Client({
  phoneNumber: botPhoneNumber,
  prefix: [".", "/", "!"],
  fromMe: false, 
  owners: [
    ...(botPhoneNumber ? [{ name: "Sherlock Holmes", lid: "", jid: `${botPhoneNumber}@s.whatsapp.net` }] : [])
  ],
  settings: { noWelcome: false },
  commandsPath: './plugins'
});

client.onGroupEvent(group);
client.onCommandAccess(access);

/* =========== Database ========== */
if (!global.db) {
    global.db = new UltraDB();
}

/* =========== Config ========== */
const { config } = client;
config.info = { 
  nameBot: "𝓢𝓱𝓮𝓻𝓵𝓸𝓬𝓴 𝓗𝓸𝓵𝓶𝓮𝓼",
  nameChannel: "✧ Shiro ｜ シロ ✧",
  idChannel: "",
  urls: {
    repo: "https://github.com/SongJinwoo1/Pomni-AI",
    api: "https://emam-api.web.id",
    channel: "https://whatsapp.com/channel/0029Vb9DPqf3QxS08Wafyt18"
  },
  copyright: { 
    pack: '𝓢𝓱𝓮𝓻𝓵𝓸𝓬𝓴 𝓗𝓸𝓵𝓶𝓮𝓼',
    author: 'Sherlock Holmes'
  },
  images: [
    "https://i.pinimg.com/originals/11/26/97/11269786cdb625c60213212aa66273a9.png",
    "https://i.pinimg.com/originals/e2/21/20/e221203f319df949ee65585a657501a2.jpg",
    "https://i.pinimg.com/originals/bb/77/0f/bb770fad66a634a6b3bf93e9c00bf4e5.jpg"
  ]
};

global.shiroChannelJid = undefined;
config.onConnected = async () => {
  const inviteCode = config.info.urls.channel.split('/').filter(Boolean).at(-1);
  try {
    if (!inviteCode || !client.sock?.newsletterMetadata) {
      throw new Error("WhatsApp channel metadata lookup is unavailable");
    }
    const channel = await client.sock.newsletterMetadata("invite", inviteCode);
    if (!channel?.id) throw new Error("WhatsApp channel metadata did not include an ID");
    global.shiroChannelJid = channel.id;
    config.info.idChannel = channel.id;
  } catch (error) {
    console.error("Failed to resolve the WhatsApp channel:", error);
  }
};

/* =========== Start ========== */
client.start();

setTimeout(async () => {
if (client.commandSystem) { 
sub(client)
  }
}, 2000);


/* =========== Catch Errors ========== */
process.on('uncaughtException', (e) => {
    if (e.message.includes('rate-overlimit')) {}
});

process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err)
});


/* 
=========== Memory Monitor ========== 

setInterval(() => {
    const used = process.memoryUsage().rss / 1024 / 1024
    if (used > 800) {
        console.log(`🔄 Bot memory full (${used.toFixed(1)}MB), restarting...`)
        process.exit(1) 
    }
}, 300_000) 

*/