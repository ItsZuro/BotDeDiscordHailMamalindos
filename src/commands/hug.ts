import { EmbedBuilder } from "discord.js";
import { Command } from "../interfaces/Command";

export const hug: Command = {
  name: "hug",
  description: "Da un abrazo a alguien",
  execute: async (message) => {
    const target = message.mentions.users.first();
    if (!target)
      return message.reply("¿A quién quieres abrazar? Menciona a alguien. Penecialmente.");

    const embed = new EmbedBuilder()
      .setColor(0xff69b4)
      .setTitle("🤗 Abrazo Penecial")
      .setDescription(
        `**${message.author.username}** abrazó a **${target.username}**`,
      )
      .setImage(
        "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3ZidXN6bmM1eHh6eXp6eXp6eXp6eXp6eXp6eXp6eXp6eXp6ZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/u9BxkneOhiCx2/giphy.gif",
      );

    await message.reply({ embeds: [embed] });
  },
};
