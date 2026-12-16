import { listMessages } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Messages" };

export default function AdminMessages() {
  const messages = listMessages() as { id: number; name: string; email: string; phone: string; subject: string; message: string; created_at: string }[];
  return (
    <>
      <div className="mb-9"><span className="eyebrow">Inbox</span><h1 className="font-serif text-4xl sm:text-5xl mt-3">Customer <span className="gold-gradient">Messages.</span></h1></div>
      <div className="admin-card space-y-4">
        {messages.map((m) => (
          <div key={m.id} className="border-b border-white/5 pb-5 last:border-0">
            <div className="flex flex-wrap justify-between gap-3"><p className="font-serif text-xl">{m.name} <span className="text-[.65rem] text-[#7f786c] ml-2">{m.email}{m.phone ? ` · ${m.phone}` : ""}</span></p><p className="text-[.65rem] text-[#7f786c]">{m.created_at}</p></div>
            {m.subject && <p className="text-xs text-[#d4af37] mt-2 uppercase tracking-[.14em]">{m.subject}</p>}
            <p className="text-sm text-[#b7b0a3] leading-7 mt-2">{m.message}</p>
          </div>
        ))}
        {!messages.length && <p className="text-sm text-[#7f786c] py-8">No messages yet.</p>}
      </div>
    </>
  );
}
