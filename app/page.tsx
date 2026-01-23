"use client"
import { useState } from "react";
import { API_URL } from "./config";
import { redirect } from "next/dist/server/api-utils";
import { useRouter } from "next/navigation";

export default function Home() {
  type Message = {
    role: string;
    text: string;
  }
  const [input, setInput] = useState("")
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "Olá, por onde começamos?" }
  ])

  const [loading, setLoading] = useState(false)

  async function enviarMensagem(){
    if(localStorage.getItem('email') === null){
      router.push('/verifyEmail')
      return
    }
    if (!input.trim()) return;

    const userMessage: Message = {
      role: "user",
      text: input
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try{
      const response = await fetch(`${API_URL}`, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userMessage.text }),
      })

      const data = await response.json()

      const botMessage: Message = {
        role: "bot",
        text: data.output
      }

      setMessages((prev) => [...prev, botMessage])
    }catch(error){
      console.log(error)
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Erro ao conectar com o servidor." },
      ]);
    }finally {
      setLoading(false);
    }
  }
  return (
    <div className="flex min-h-screen justify-center bg-zinc-50 dark:bg-black">
      <main
        className="
          flex min-h-screen w-full max-w-3xl flex-col
          bg-white dark:bg-black
          px-4 py-6
          sm:px-8 sm:py-10
          md:px-16 md:py-32
        "
      >
        {/* Título */}
        <header className="mb-4 text-center">
          <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
            SN BOT
          </h1>
          <p className="text-sm text-zinc-500">
            Aluguel inteligente
          </p>
        </header>

        {/* Área de mensagens */}
        <div className="flex-1 space-y-3 overflow-y-auto pb-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`max-w-xs rounded-2xl px-4 py-3 text-sm
                ${
                  msg.role === "user"
                    ? "ml-auto bg-white text-black"
                    : "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100 text-black"
                }
              `}
            >
              {msg.text}
            </div>
          ))}

          {loading && (
            <div className="max-w-xs rounded-2xl bg-zinc-100 px-4 py-3 text-sm text-black">
              Digitando...
            </div>
          )}
        </div>

        {/* Input fixo embaixo */}
        <div
          className="
            sticky bottom-0
            flex w-full items-center gap-2
            bg-white dark:bg-black
            pt-2
          "
        >
          <div className="sticky bottom-0 flex w-full items-center gap-2 bg-white pt-2 dark:bg-black">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && enviarMensagem()}
            placeholder="Digite sua mensagem..."
            className="flex-1 rounded-full border border-zinc-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-400"
          />

          <button
            onClick={enviarMensagem}
            disabled={loading}
            className="rounded-full bg-black px-4 py-3 text-sm text-white hover:bg-zinc-800 disabled:opacity-50"
          >
            Enviar
          </button>
         </div>
        </div>
      </main>
    </div>
  );
}
