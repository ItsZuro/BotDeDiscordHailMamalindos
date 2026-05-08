import { EmbedBuilder, SlashCommandBuilder } from "discord.js";
import { Command } from "../interfaces/Command";
import axios from "axios";

export const roblox: Command = {
  name: "roblox",
  description: "Descubre juegos recientes y populares",
  data: new SlashCommandBuilder()
    .setName("roblox")
    .setDescription("Comandos relacionados con Roblox")
    .addSubcommand(subcommand =>
      subcommand
        .setName("nuevos")
        .setDescription("Muestra juegos recientes que la están rompiendo")
    ),

  execute: async (message) => {
    if ('sendTyping' in message.channel) await message.channel.sendTyping();
    const embed = await generarRobloxNuevosEmbed();
    await message.reply({ embeds: [embed] });
  },

  executeSlash: async (interaction) => {
    await interaction.deferReply();
    const embed = await generarRobloxNuevosEmbed();
    await interaction.editReply({ embeds: [embed] });
  },
};

async function generarRobloxNuevosEmbed() {
  try {
    const headers = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' };

    const sortsUrl = "https://games.roblox.com/v1/games/sorts?model.gameSorts=UpAndComing";
    const sortsResponse = await axios.get(sortsUrl, { headers });
    
    const token = sortsResponse.data.sorts[0]?.token;

    if (!token) throw new Error("No se encontró el token de novedades.");

    const gamesUrl = `https://games.roblox.com/v1/games/list?model.sortToken=${token}&model.maxRows=6`;
    const gamesResponse = await axios.get(gamesUrl, { headers });
    const games = gamesResponse.data.games;

    const embed = new EmbedBuilder()
      .setColor(0x00FFFF)
      .setTitle("🆕 NOVEDADES TÁCTICAS DE ROBLOX")
      .setThumbnail("https://images.rbxcdn.com/cece570e37aa8f95a4563e0599ad1dcc.png")
      .setDescription(`## **Mi IA estúpida encontró estos juegos frescos. Se están llenando más rápido que el historial de búsqueda de 'pene' en San Andrés.**`)
      .setTimestamp();

    const comentarios = [
      "Este juego es tan nuevo que aún no sabe qué es un pene.",
      "Aquí es donde Daniela está probando su nuevo portal.",
      "Recién salido del horno, como el pan que confundo con el pene.",
      "Dicen que si llegas al final de este juego, ves el Rabarex de Daniela.",
      "IA detectando vicio inminente... y culazos.",
      "Un juego fresco para un androide que se lame las bolas."
    ];

    games.forEach((game: any, index: number) => {
      embed.addFields({
        name: `${index + 1}. ${game.name}`,
        value: `👤 **${game.playerCount.toLocaleString()}** viciados ahora.\n> *${comentarios[index] || "Pene."}*`,
        inline: false
      });
    });

    embed.setFooter({ text: "Datos de 'Up and Coming' | San Andrés Connection" });

    return embed;

  } catch (error) {
    console.error("🚨 FALLO DINÁMICO:", error);
    return new EmbedBuilder()
      .setColor(0xFF0000)
      .setTitle("🚨 ERROR DE CONEXIÓN SATELITAL")
      .setDescription("No pude rastrear juegos nuevos. Seguramente un pene gigante en Pisco está haciendo interferencia con el satélite de Daniela.");
  }
}