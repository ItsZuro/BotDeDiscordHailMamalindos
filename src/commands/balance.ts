import { EmbedBuilder, SlashCommandBuilder } from "discord.js";
import { Command } from "../interfaces/Command";
import db from "../utils/database";

export const balance: Command = {
  name: "balance",
  description: "Revisa tus ahorros de Pene-pesos",
  data: new SlashCommandBuilder()
    .setName("balance")
    .setDescription("Revisa tus ahorros de Pene-pesos"),

  execute: async (message) => {
    const row: any = db.prepare("SELECT balance FROM usuarios WHERE id = ?").get(message.author.id);
    const plata = row ? row.balance : 0;
    
    await message.reply({ embeds: [generarBalanceEmbed(message.author.username, plata)] });
  },

  executeSlash: async (interaction) => {
    const row: any = db.prepare("SELECT balance FROM usuarios WHERE id = ?").get(interaction.user.id);
    const plata = row ? row.balance : 0;

    await interaction.reply({ embeds: [generarBalanceEmbed(interaction.user.username, plata)] });
  }
};

function generarBalanceEmbed(user: string, plata: number) {
  return new EmbedBuilder()
    .setColor(0x00FF00)
    .setTitle(`💰 Cartera de ${user}`)
    .setDescription(`## **Tienes ${plata} Pene-pesos**`)
    .setFooter({ text: "Sigue viciando en San Andrés para ganar más." });
}