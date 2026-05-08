import {
  Client,
  Collection,
  Events,
  GatewayIntentBits,
  MessageFlags,
} from "discord.js";
import "dotenv/config";
import { balance } from "./commands/balance";
import { funfact } from "./commands/funfact";
import { help } from "./commands/help";
import { hug } from "./commands/hug";
import { ping } from "./commands/ping";
import { roblox } from "./commands/roblox";
import { work } from "./commands/work";
import { Command } from "./interfaces/Command";
import { detectarPregunta } from "./utils/responder";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates,
  ],
});

const PREFIX = "!";
const commands = new Collection<string, Command>();
(client as any).commands = commands;

[ping, hug, help, funfact, roblox, balance, work].forEach((cmd) =>
  commands.set(cmd.name, cmd),
);

client.once(Events.ClientReady, async (c) => {
  console.log(`[LOG] - ${c.user.tag} operativo.`);

  const slashData = commands
    .filter((cmd) => cmd.data !== undefined)
    .map((cmd) => cmd.data.toJSON());

  try {
    const GUILD_ID = "754459350910763088";
    const guild = client.guilds.cache.get(GUILD_ID);

    if (guild) {
      await guild.commands.set(slashData);
      console.log(
        `✅ Slash Commands registrados INSTANTÁNEAMENTE en: ${guild.name}`,
      );
    } else {
      await client.application?.commands.set(slashData);
      console.log(
        "⚠️ Servidor no encontrado, se registraron como globales (pueden tardar).",
      );
    }
  } catch (error) {
    console.error("🚨 Error al registrar Slash Commands:", error);
  }
});

client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;

  if (!message.content.startsWith(PREFIX)) {
    await detectarPregunta(message);
    return;
  }

  const args = message.content.slice(PREFIX.length).trim().split(/ +/);
  const commandName = args.shift()?.toLowerCase();

  if (!commandName) return;
  const command = commands.get(commandName);

  if (command) {
    try {
      await command.execute(message, args);
    } catch (error) {
      console.error(error);
      await message.reply("🚨 Hubo un fallo crítico al ejecutar el comando.");
    }
  }
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = commands.get(interaction.commandName);

  if (command && command.executeSlash) {
    try {
      await command.executeSlash(interaction);
    } catch (error) {
      console.error(
        `[ERROR] Hubo un problema al ejecutar ${interaction.commandName}:`,
        error,
      );

      if (interaction.replied || interaction.deferred) {
        await interaction
          .followUp({
            content: "❌ Ocurrió un error al ejecutar este comando.",
            flags: MessageFlags.Ephemeral,
          })
          .catch((e) => console.error("No se pudo enviar el followUp", e));
      } else {
        await interaction
          .reply({
            content: "❌ Ocurrió un error al ejecutar este comando.",
            flags: MessageFlags.Ephemeral,
          })
          .catch((e) => console.error("No se pudo enviar el reply", e));
      }
    }
  }
});

client.login(process.env.DISCORD_TOKEN);
