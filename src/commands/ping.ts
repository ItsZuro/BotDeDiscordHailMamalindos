import { SlashCommandBuilder } from "discord.js";
import { Command } from "../interfaces/Command";

export const ping: Command = {
  name: "ping",
  description: "Revisa la latencia",
  data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Revisa la latencia del centinela"),

  execute: async (message) => {
    await message.reply("🏓 Pong (vía Prefijo)");
  },

  executeSlash: async (interaction) => {
    await interaction.reply("🏓 Pong (vía Slash Command)");
  },
};
