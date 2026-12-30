export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  role: ChatRole;
  content: string;
};

export type LeadPriority = "Emergency" | "High Intent" | "Normal" | "Information Only";

export type Lead = {
  name: string;
  phone: string;
  whatsapp?: string | undefined;
  area: string;
  service: string;
  problem_description: string;
  urgency: string;
  preferred_time?: string | undefined;
  additional_notes?: string | undefined;
  source_page?: string | undefined;
  created_at: string;
  priority: LeadPriority;
};

export type AssistantResponse = {
  reply: string;
  lead?: Lead;
  whatsappSummary?: string;
};
