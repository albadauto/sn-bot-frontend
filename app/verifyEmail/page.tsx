"use client"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { API_URL } from "../config"
import { toast } from "react-toastify"

export default function VerifyEmail() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [code, setCode] = useState("")
    const [loading, setLoading] = useState(false)
    const [visible, setVisible] = useState(false)
    async function sendCodeMail() {
        setLoading(true)
        const response = await fetch(`${API_URL}/send-code-email`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email: email, code: "" }),
            }
        )
        setLoading(false)
        
        const data = await response.json()
        if (response.status === 200) {
            toast("Código enviado para o e-mail informado.", { type: "success" })
            setVisible(true)
        } else {
            toast("Erro ao enviar código. E-mail informado não está cadastrado", { type: "error" })
        }
    }

    async function sendCodeVerification(){
        setLoading(true)
        const response = await fetch(`${API_URL}/verify-code`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email: email, code: code }),
            }
        )
        setLoading(false)

        const data = await response.json()
        if (response.status === 200) {
            toast("Código verificado com sucesso.", { type: "success" })
            localStorage.setItem("email", email)
            router.push("/")
        } else {
            toast("Erro ao verificar código.", { type: "error" })
        }
    }

    function returnToMain() {
        router.push("/")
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
                        Login na plataforma
                    </h1>
                    <p className="text-sm text-zinc-500">
                        Verifique seu e-mail para continuar
                    </p>
                </header>

                <input className="border rounded-full h-15 py-3 px-5" placeholder="E-mail" onChange={(e) => setEmail(e.target.value)}></input>
                <button className="border rounded-2xl h-10 mt-5 hover:bg-zinc-800" disabled={loading} onClick={sendCodeMail}>Enviar</button>
                <button className="border rounded-2xl h-10 mt-5 hover:bg-zinc-800" onClick={returnToMain}>Voltar</button>

                <div className={`flex flex-col mt-10 ${visible ? "" : "hidden"}`}>
                    <div className="mb-4 text-center">
                        <h1 className="text-xl font-bold tracking-tight sm:text-2xl mt-10">
                            Foi enviado um código para o e-mail informado
                        </h1>
                    </div>

                    <input className="border rounded-full h-15 py-3 px-5" type="text" placeholder="Código" inputMode="numeric" pattern="[0-9]" maxLength={6} onChange={(e) => setCode(e.target.value)}></input>
                    <button className="border rounded-2xl h-10 mt-5 hover:bg-zinc-800" onClick={sendCodeVerification} disabled={loading}>Verificar</button>
                </div>


            </main>

        </div>
    )
}