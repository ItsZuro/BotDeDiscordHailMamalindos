import { EmbedBuilder, Message } from "discord.js";

export async function detectarPregunta(message: Message) {
  const esPregunta =
    message.content.includes("?") ||
    message.content.includes("¿") ||
    message.content.toLowerCase().startsWith("que") ||
    message.content.toLowerCase().startsWith("qué");

  if (Math.random() < 0.05) {
    return message.reply("Pene.");
  }

  if (esPregunta) {
    const embed = new EmbedBuilder()
      .setColor(0x5865f2)
      .setTitle("💡 Acaso dijiste pene?")
      .setDescription(
        "Pene pene pene pene pene pene pene pene pene pene pene pene pene pene pene pene pene.",
      )
      .setFooter({ text: "Penetastico" })
      .setTimestamp();

    await message.reply({ embeds: [embed] });
  }
}
