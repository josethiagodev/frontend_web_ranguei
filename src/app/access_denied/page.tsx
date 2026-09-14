import Link from 'next/link'
import Image from 'next/image'
import { getUserLogged } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function AccessDenied() {
    const user = await getUserLogged()

    // Se o usuário não for ADMIN
    if(!user) {
        redirect("/login")
    }

    return (
        <main className="min-h-screen flex items-center justify-center bg-black m-0 px-6 py-4">
            <section className="grid w-full max-w-5xl justify-center items-center gap-4 sm:grid-row md:grid-cols-2 rounded-3xl border-none m-auto p-0 shadow-lg">
                <div className="flex items-center justify-center">
                    <Image
                        src="/access_denied_403.png"
                        alt="Acesso negado"
                        width={550}
                        height={550}
                        className="w-full max-w-md h-auto object-contain"
                    />
                </div>
                <div className="w-full flex flex-col items-start justify-center gap-4">
                    <h1 className="w-full text-4xl font-bold leading-tight text-white/85 md:text-4xl normal-case">
                        Desculpe, acesso negado!
                    </h1>
                    <div className="w-full flex flex-col items-start gap-8">
                        <p className="text-base leading-7 text-white/50 md:text-lg normal-case">
                            Você não tem permissão para acessar internamente o sistema Ranguei, se caso achar que isso é um erro, fale com o resposavel
                        </p>
                        <Link 
                            href="/login" 
                            className="w-auto h-auto m-0 px-6 py-3 text-white font-bold bg-linear-to-r from-brand-200 to-brand-300 hover:from-brand-300 hover:to-brand-200 focus:from-brand-300 focus:to-brand-200 focus-visible:from-brand-300 focus-visible:to-brand-200 active:from-brand-300 active:to-brand-200 active:scale-[0.99] hover:opacity-90 transition-all duration-300 ease-in-out shadow-sm rounded-full normal-case font-sans"
                        >
                            Voltar ao login
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    )
}