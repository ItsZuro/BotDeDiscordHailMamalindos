import { Collection, EmbedBuilder, SlashCommandBuilder } from "discord.js";
import { Command } from "../interfaces/Command";

export const help: Command = {
  name: "help",
  description: "Muestra la lista de comandos automáticos",
  category: "🕹️ Generales",
  data: new SlashCommandBuilder()
    .setName("help")
    .setDescription("Muestra la lista de comandos disponibles"),

  execute: async (message) => {
    const commands = (message.client as any).commands as Collection<
      string,
      Command
    >;
    const embed = generarHelpEmbed(commands);
    await message.reply({ embeds: [embed] });
  },

  executeSlash: async (interaction) => {
    const commands = (interaction.client as any).commands as Collection<
      string,
      Command
    >;
    const embed = generarHelpEmbed(commands);
    await interaction.reply({ embeds: [embed] });
  },
};

function generarHelpEmbed(commands: Collection<string, Command>) {
  const embed = new EmbedBuilder()
    .setColor(0x5865f2)
    .setTitle("📚 Manual Automático del Mamalindo")
    .setThumbnail("https://cdn-icons-png.flaticon.com/512/682/682055.png")
    .setDescription("He rastreado mis circuitos y esto es lo que encontré:")
    .setTimestamp();

  const categorias: { [key: string]: string[] } = {};

  commands.forEach((cmd) => {
    const cat = cmd.category || "📦 Otros";
    if (!categorias[cat]) categorias[cat] = [];
    categorias[cat].push(`\`${cmd.name}\` - ${cmd.description}`);
  });

  for (const [nombreCat, listaCmds] of Object.entries(categorias)) {
    embed.addFields({
      name: nombreCat,
      value: listaCmds.join("\n"),
      inline: false,
    });
  }

  embed.addFields({
    name: "🤖 Funciones Automáticas",
    value:
      "Si me haces una pregunta con `?`, te responderé con la verdad absoluta sobre el pene y el Rabarex.",
  });

  embed.setFooter({ text: "Mamalindo - El Androide que se autogestiona" });

  return embed;
}
