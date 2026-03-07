import {z} from "zod";

const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  text: z.string().min(1),
});

const tagSchema = z.object({
  text: z.string().min(1),
  bg: z.string().min(1),
  fg: z.string().min(1),
});

const widgetSchema = z.object({
  title: z.string().min(1),
  tags: z.array(tagSchema).min(1),
  rows: z.array(
    z.object({
      label: z.string().min(1),
      value: z.string().min(1),
    }),
  ),
});

export const glassyChatSchema = z.object({
  assistantName: z.string().min(1),
  assistantStatus: z.string().min(1),
  messages: z.array(messageSchema).length(3),
  widget: widgetSchema,
  composerPlaceholder: z.string().min(1),
});

export type GlassyChatProps = z.infer<typeof glassyChatSchema>;

export const defaultGlassyChatProps: GlassyChatProps = {
  assistantName: "BROJO",
  assistantStatus: "Available",
  messages: [
    {role: "user", text: "I am stuck and cannot focus today."},
    {role: "assistant", text: "No problem. I made a focused plan you can start now."},
    {role: "user", text: "Show me the plan."},
  ],
  widget: {
    title: "Homework In Artificial Intelligence",
    tags: [
      {text: "Study & Education", bg: "#9FAFF9", fg: "#2E4CD2"},
      {text: "Artificial Intelligence", bg: "#FFBCD9", fg: "#BE2F75"},
      {text: "Medium", bg: "#FFD796", fg: "#CC8A17"},
      {text: "Heavy", bg: "#FFADAD", fg: "#D53636"},
    ],
    rows: [
      {label: "Due Date", value: "Tue, Mar 3, 2026"},
      {label: "Estimated Duration", value: "5h"},
      {label: "First Session", value: "14:00 - 15:00"},
      {label: "Progress", value: "1/5 sessions"},
    ],
  },
  composerPlaceholder: "Type a message...",
};
