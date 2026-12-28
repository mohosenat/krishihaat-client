"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { Bot, Leaf, LoaderCircle, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";
import apiClient from "@/services/api-client";
import type { Batch } from "@/types/batch.types";
interface ChatReply {
  reply: string;
  recommendations: Array<{
    batchId: string;
    title: string;
    cropName: string;
    district: string;
    harvestDate: string;
    availableKg: number;
    pricePerKg: number;
    farmName: string;
  }>;
}
interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
interface Message {
  role: "assistant" | "user";
  text: string;
  recommendations?: ChatReply["recommendations"];
}
export default function AiAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hello! I’m your KrishiHaat Harvest Assistant. Tell me what you’re looking for—crop, quantity, district or harvest timing—and I’ll help you explore available batches.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const send = async (e: FormEvent) => {
    e.preventDefault();
    const message = input.trim();
    if (!message || loading) return;
    setInput("");
    setMessages((v) => [...v, { role: "user", text: message }]);
    setLoading(true);
    try {
      const result = await apiClient<ApiResponse<ChatReply>>("/ai/chat", {
        method: "POST",
        body: JSON.stringify({ message }),
      });
      setMessages((v) => [
        ...v,
        {
          role: "assistant",
          text: result.data.reply,
          recommendations: result.data.recommendations,
        },
      ]);
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Assistant is temporarily unavailable.",
      );
      setMessages((v) => [
        ...v,
        {
          role: "assistant",
          text: "Sorry, I couldn’t reach the harvest assistant right now. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="min-h-[75vh] bg-[#F7FAF0]">
      <div className="page-container py-10 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DCE9C2] bg-white px-4 py-2 text-sm font-semibold text-[#5A8203]">
              <Sparkles size={15} /> AI-powered harvest discovery
            </span>
            <h1 className="mt-5 text-3xl font-extrabold text-[#264C00] sm:text-4xl">
              KrishiHaat Harvest Assistant
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#68765A]">
              Ask about crops, seasonal harvests and available batches.
              Recommendations are checked against live marketplace data.
            </p>
          </div>
          <section className="mt-8 overflow-hidden rounded-3xl border border-[#E4EAD8] bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-[#E4EAD8] bg-[#F7FAF0] p-5">
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-gradient text-white">
                <Bot size={23} />
              </span>
              <div>
                <h2 className="font-bold text-[#264C00]">Harvest Assistant</h2>
                <p className="text-xs text-[#82916C]">
                  Powered by Gemini · KrishiHaat data
                </p>
              </div>
            </div>
            <div className="max-h-[520px] min-h-[330px] space-y-4 overflow-y-auto p-4 sm:p-6">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl p-4 ${m.role === "user" ? "bg-[#4F7602] text-white" : "bg-[#F7FAF0] text-[#536342]"}`}
                  >
                    <p className="whitespace-pre-wrap text-sm leading-7">
                      {m.text}
                    </p>
                    {m.recommendations?.length ? (
                      <div className="mt-4 space-y-2">
                        {m.recommendations.map((b) => (
                          <Link
                            key={b.batchId}
                            href={`/batches/${b.batchId}`}
                            className="block rounded-xl border border-[#DCE8C9] bg-white p-3 text-[#264C00] hover:border-[#719E03]"
                          >
                            <p className="text-sm font-bold">{b.title}</p>
                            <p className="mt-1 text-xs text-[#82916C]">
                              {b.cropName} · {b.district} · ৳{b.pricePerKg}/kg
                            </p>
                            <p className="mt-1 text-xs text-[#5A8203]">
                              Available {b.availableKg} kg · {b.farmName}
                            </p>
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex items-center gap-2 text-sm text-[#82916C]">
                  <LoaderCircle className="animate-spin" size={17} /> Checking
                  available harvests...
                </div>
              )}
            </div>
            <form
              onSubmit={send}
              className="flex gap-2 border-t border-[#E4EAD8] bg-white p-3 sm:p-4"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={1000}
                placeholder="e.g. I need 10 kg of mango in Dhaka..."
                className="h-12 min-w-0 flex-1 rounded-xl border border-[#DCE5CE] px-4 text-sm text-[#264C00] outline-none focus:border-[#719E03]"
              />
              <button
                disabled={!input.trim() || loading}
                className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white disabled:opacity-50"
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </form>
          </section>
          <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-[#82916C]">
            <Leaf size={14} /> AI suggestions are informational. Always review
            current batch details before ordering.
          </p>
        </div>
      </div>
    </main>
  );
}
