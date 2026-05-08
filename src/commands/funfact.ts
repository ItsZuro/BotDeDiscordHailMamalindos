import {
  AudioPlayerStatus,
  createAudioPlayer,
  createAudioResource,
  joinVoiceChannel,
} from "@discordjs/voice";

import * as googleTTS from "google-tts-api";
const discordTTS = require("discord-tts");

import {
  EmbedBuilder,
  GuildMember,
  MessageFlags,
  SlashCommandBuilder,
} from "discord.js";
import { Command } from "../interfaces/Command";
import db from "../utils/database";

export const funfact: Command = {
  name: "fun",
  description: "Comandos de diversión",
  data: new SlashCommandBuilder()
    .setName("fun")
    .setDescription("Comandos de diversión")
    .addSubcommand((subcommand) =>
      subcommand
        .setName("fact")
        .setDescription("Datos curiosos y estupideces del Mamalindo"),
    )
    .addSubcommand((subcommand) =>
      subcommand
        .setName("speak")
        .setDescription("Me meto a tu canal de voz y te leo un dato curioso"),
    ),

  execute: async (message) => {
    const { fact, imgUrl } = obtenerDatoRandom();
    const embed = generarFactEmbed(fact, imgUrl);
    await message.reply({ embeds: [embed] });
  },

  executeSlash: async (interaction) => {
    const subcommand = interaction.options.getSubcommand();

    if (subcommand === "fact") {
      const { fact, imgUrl } = obtenerDatoRandom();
      const embed = generarFactEmbed(fact, imgUrl);
      await interaction.reply({ embeds: [embed] });
    }

    if (subcommand === "speak") {
      const member = interaction.member as GuildMember;
      const voiceChannel = member.voice.channel;

      if (!voiceChannel) {
        return interaction.reply({
          content:
            "❌ ¡Debes estar en un canal de voz para que te pueda leer esto!",
          flags: MessageFlags.Ephemeral,
        });
      }

      await interaction.deferReply();

      const { fact, imgUrl } = obtenerDatoRandom();
      const embed = generarFactEmbed(fact, imgUrl);

      try {
        const connection = joinVoiceChannel({
          channelId: voiceChannel.id,
          guildId: voiceChannel.guild.id,
          adapterCreator: voiceChannel.guild.voiceAdapterCreator as any,
        });

        const audioChunks = googleTTS.getAllAudioUrls(fact, {
          lang: "es",
          slow: false,
          host: "https://translate.google.com",
          splitPunct: ",.?!",
        });

        const player = createAudioPlayer();
        connection.subscribe(player);

        let currentChunkIndex = 0;

        const playNextChunk = () => {
          if (currentChunkIndex < audioChunks.length) {
            const resource = createAudioResource(
              audioChunks[currentChunkIndex].url,
            );
            player.play(resource);
            currentChunkIndex++;
          } else {
            connection.destroy();
          }
        };

        player.on(AudioPlayerStatus.Idle, () => {
          playNextChunk();
        });

        playNextChunk();

        await interaction.editReply({
          content: `🗣️ Leyendo en <#${voiceChannel.id}>...`,
          embeds: [embed],
        });
      } catch (error) {
        console.error("Error reproduciendo audio:", error);
        await interaction.editReply(
          "❌ Hubo un error al intentar reproducir el audio.",
        );
      }
    }
  },
};

function obtenerDatoRandom() {
  const factRow = db
    .prepare("SELECT texto FROM facts ORDER BY RANDOM() LIMIT 1")
    .get() as { texto: string } | undefined;
  const imgRow = db
    .prepare("SELECT url FROM images ORDER BY RANDOM() LIMIT 1")
    .get() as { url: string } | undefined;

  return {
    fact: factRow ? factRow.texto : "No encontré datos.",
    imgUrl: imgRow ? imgRow.url : "https://via.placeholder.com/150",
  };
}

function generarFactEmbed(fact: string, imageUrl: string): EmbedBuilder {
  return new EmbedBuilder()
    .setColor(0xff0000)
    .setTitle("🥴 Dato Curioso (o una estupidez)")
    .setDescription(`## **${fact}**`)
    .setImage(imageUrl)
    .setFooter({ text: "Mamalindo v2.0 - El Androide Lamebolas de Pisco" })
    .setTimestamp();
}
