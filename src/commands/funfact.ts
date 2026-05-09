import {
  AudioPlayerStatus,
  createAudioPlayer,
  createAudioResource,
  joinVoiceChannel,
} from "@discordjs/voice";

import {
  EmbedBuilder,
  GuildMember,
  MessageFlags,
  SlashCommandBuilder,
} from "discord.js";
import { Command } from "../interfaces/Command";
import db from "../utils/database";

const gifsMorderCulo = [
  "https://media.tenor.com/EjKhyx9FfC4AAAAC/bite-anime.gif",
  "https://media.tenor.com/QhE1D94bT6cAAAAd/bite.gif",
  "https://media.tenor.com/X-P14l3wVqgAAAAC/anime-bite.gif",
];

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
        .addStringOption((option) =>
          option
            .setName("velocidad")
            .setDescription("¿Qué tan rápido quieres que hable?")
            .setRequired(false)
            .addChoices(
              { name: "🐢 Lento", value: "slow" },
              { name: "🚶 Normal", value: "normal" },
              { name: "🏃 Rápido", value: "fast" },
              { name: "⚡ Modo Rap Eminem", value: "x-fast" },
            ),
        )
        .setDescription("Me meto a tu canal y leo un dato con voz de Loquendo")
        .addStringOption((option) =>
          option
            .setName("voz")
            .setDescription("Elige la voz de Loquendo")
            .setRequired(false)
            .addChoices(
              { name: "🇪🇸 Enrique (El Loquendo Clásico)", value: "Enrique" },
              { name: "🤖 Onyx (IA Hombre Grave)", value: "onyx" },
              { name: "🤖 Echo (IA Hombre)", value: "echo" },
              { name: "🤖 Fable (IA Mujer)", value: "fable" },
              { name: "🤖 Nova (IA Mujer Suave)", value: "nova" },
              { name: "🤖 Alloy (IA Mujer)", value: "alloy" },
              { name: "🤖 Shimmer (IA Mujer)", value: "shimmer" },
            ),
        ),
    )
    .addSubcommand((subcommand) =>
      subcommand
        .setName("decir")
        .setDescription("Haz que la IA diga el texto que tú escribas")
        .addStringOption((option) =>
          option
            .setName("texto")
            .setDescription("El texto que quieres que lea")
            .setRequired(true),
        ),
    ),

  executeSlash: async (interaction) => {
    const subcommand = interaction.options.getSubcommand();

    let textoAProcesar = "";
    let imagenFinal = "";

    if (subcommand === "fact" || subcommand === "speak") {
      const { fact, imgUrl } = obtenerDatoRandom();
      textoAProcesar = fact;
      imagenFinal = imgUrl;
    } else if (subcommand === "decir") {
      textoAProcesar = interaction.options.getString("texto", true);
      imagenFinal =
        "https://media.discordapp.net/attachments/754459350910763090/1498250998089519235/SPOILER_Captura_de_pantalla_3163.png";
    }

    if (textoAProcesar.toLowerCase().includes("te muerdo el culo")) {
      imagenFinal =
        gifsMorderCulo[Math.floor(Math.random() * gifsMorderCulo.length)];
    }

    const embed = generarFactEmbed(textoAProcesar, imagenFinal);

    if (subcommand === "fact") {
      await interaction.reply({ embeds: [embed] });
      return;
    }

    if (subcommand === "speak" || subcommand === "decir") {
      const member = interaction.member as GuildMember;
      const voiceChannel = member.voice?.channel;

      if (!voiceChannel) {
        return interaction.reply({
          content:
            "❌ ¡Debes estar en un canal de voz para que te pueda leer esto!",
          flags: MessageFlags.Ephemeral,
        });
      }

      await interaction.deferReply();

      let vozElegida = "Enrique";
      let velocidadElegida = "normal";
      if (subcommand === "speak") {
        vozElegida = interaction.options.getString("voz") ?? "Enrique";
        velocidadElegida =
          interaction.options.getString("velocidad") ?? "normal";
      }

      try {
        const connection = joinVoiceChannel({
          channelId: voiceChannel.id,
          guildId: voiceChannel.guild.id,
          adapterCreator: voiceChannel.guild.voiceAdapterCreator as any,
        });

        const palabras = textoAProcesar.split(" ");
        const chunks: string[] = [];
        let chunkActual = "";

        for (const palabra of palabras) {
          if ((chunkActual + " " + palabra).length <= 250) {
            chunkActual += (chunkActual === "" ? "" : " ") + palabra;
          } else {
            chunks.push(chunkActual);
            chunkActual = palabra;
          }
        }
        if (chunkActual) chunks.push(chunkActual);

        const player = createAudioPlayer();
        connection.subscribe(player);

        player.on("error", (error) => {
          console.error("❌ Error en el reproductor:", error.message);
        });

        let currentChunkIndex = 0;

        const playNextChunk = async () => {
          if (currentChunkIndex < chunks.length) {
            try {
              // Lista estricta de las voces de Inteligencia Artificial
              const vocesIA = [
                "alloy",
                "ash",
                "coral",
                "echo",
                "fable",
                "onyx",
                "nova",
                "sage",
                "shimmer",
              ];

              let textoFinal = chunks[currentChunkIndex];

              // 1. LÓGICA PARA LOQUENDO (Amazon Polly)
              // Solo inyecta el tag <prosody> si NO es una voz IA
              if (
                !vocesIA.includes(vozElegida) &&
                velocidadElegida !== "normal"
              ) {
                textoFinal = `<prosody rate="${velocidadElegida}">${textoFinal}</prosody>`;
              }

              const params = new URLSearchParams();
              params.append("msg", textoFinal);
              params.append("lang", vozElegida);
              params.append("source", "ttsmp3");

              // 2. LÓGICA PARA IA (OpenAI)
              // Aquí están los valores exactos para que tú mismo los calibres
              if (
                vocesIA.includes(vozElegida) &&
                velocidadElegida !== "normal"
              ) {
                const velocidadesIA: Record<string, string> = {
                  slow: "0.80", // Cámbialo a 0.70 si lo quieres más lento
                  fast: "1.10", // 1.10 es un buen punto. 1.30 era demasiado.
                  "x-fast": "1.30", // Para el modo Rap Eminem
                };

                params.append(
                  "speed",
                  velocidadesIA[velocidadElegida] || "1.0",
                );
              }

              const response = await fetch(
                "https://ttsmp3.com/makemp3_new.php",
                {
                  method: "POST",
                  body: params,
                },
              );

              const data = await response.json();

              if (data.Error !== 0) {
                console.error("❌ La API falló:", data);
                currentChunkIndex++;
                return playNextChunk();
              }

              const resource = createAudioResource(data.URL);
              player.play(resource);
              currentChunkIndex++;
            } catch (err) {
              console.error("❌ Error descargando el audio:", err);
              currentChunkIndex++;
              playNextChunk();
            }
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
        console.error("Error general reproduciendo audio:", error);
        await interaction.editReply(
          "❌ Hubo un error al intentar reproducir el audio.",
        );
      }
    }
  },

  execute: async (message) => {
    let { fact, imgUrl } = obtenerDatoRandom();
    if (fact.toLowerCase().includes("te muerdo el culo")) {
      imgUrl =
        gifsMorderCulo[Math.floor(Math.random() * gifsMorderCulo.length)];
    }
    const embed = generarFactEmbed(fact, imgUrl);
    await message.reply({ embeds: [embed] });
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
    .setTitle("🥴 El Mamalindo Dice:")
    .setDescription(`## **${fact}**`)
    .setImage(imageUrl)
    .setFooter({ text: "Mamalindo v2.0 - Androide Táctico" })
    .setTimestamp();
}
