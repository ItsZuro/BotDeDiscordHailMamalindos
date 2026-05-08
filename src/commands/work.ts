import { EmbedBuilder, SlashCommandBuilder } from "discord.js";
import { Command } from "../interfaces/Command";
import db from "../utils/database";

export const work: Command = {
  name: "work",
  description: "Chambea en San Andrés para ganar Pene-pesos",
  data: new SlashCommandBuilder()
    .setName("work")
    .setDescription("Chambea en San Andrés para ganar Pene-pesos"),

  execute: async (message) => {
    const res = chambear(message.author.id);
    await message.reply({ embeds: [generarWorkEmbed(res.msg, res.ganancia)] });
  },

  executeSlash: async (interaction) => {
    const res = chambear(interaction.user.id);
    await interaction.reply({
      embeds: [generarWorkEmbed(res.msg, res.ganancia)],
    });
  },
};

function chambear(userId: string) {
  const ganancia = Math.floor(Math.random() * 500) + 50;

  const frases = [
    "Ayudaste a Daniela a hacer su tarea.",
    "Vendiste pan en el muelle de San Andrés y no lo confundiste con el pene.",
    "Le diste mantenimiento táctico al Rabarex.",
    "Limpiaste el aceite que dejó el Mamalindo después de lamerse las bolas.",
    "Pescaste un pene de mar en Pisco y lo vendiste caro.",
  ];

  const msg = frases[Math.floor(Math.random() * frases.length)];

  db.prepare(
    `
    INSERT INTO usuarios (id, balance) VALUES (?, ?)
    ON CONFLICT(id) DO UPDATE SET balance = balance + ?
  `,
  ).run(userId, ganancia, ganancia);

  return { msg, ganancia };
}

function generarWorkEmbed(msg: string, plata: number) {
  return new EmbedBuilder()
    .setColor(0xffff00)
    .setTitle("👷 ¡Chamba Táctica Realizada!")
    .setDescription(`## **${msg}**\nGanaste **${plata}** Pene-pesos.`)
    .setTimestamp();
}
