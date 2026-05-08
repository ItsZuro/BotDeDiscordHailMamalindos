import { ChatInputCommandInteraction, Message, SlashCommandBuilder } from "discord.js";

export interface Command {
  name: string;
  description: string;
  category?: string;
  data?: SlashCommandBuilder | any;
  execute: (message: Message, args: string[]) => Promise<any>;
  executeSlash?: (interaction: ChatInputCommandInteraction) => Promise<any>;
}
