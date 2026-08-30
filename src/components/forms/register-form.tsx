"use client"

import { useActionState, useEffect } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { registerAccountAction } from "@/actions/auth"

export function RegisterForm() {
  const [state, formAction, isPending] = useActionState(registerAccountAction, null)
  const router = useRouter()

  useEffect(() => {
    if(state?.success && state?.redirectTo) {
      router.replace(state.redirectTo)
    }
  }, [state, router])

  return (
    <div className="flex justify-center items-center w-full max-w-sm mx-auto">
      <Card className="flex w-full bg-gray-100 shadow-lg rounded-2xl gap-6">

        <CardHeader className="w-full flex text-left">
          <h1 className="text-blue-900 text-xl font-bold">
            Vem rangar com a gente!
          </h1>
        </CardHeader>

        <CardContent>
          <form action={formAction}>
            <div className="flex flex-col gap-3">
              <div className="grid gap-2">
                <Label 
                  className="text-sm text-black capitalize" 
                  htmlFor="name"
                >
                  Nome
                </Label>
                <Input 
                  className="size-12 w-full px-4 border-2 rounded-sm border-slate-300 hover:border-indigo-200 active:border-indigo-300 focus:border-indigo-300 hover:border-b-2 focus:border-b-2 active:border-b-2 focus-visible:border-b-indigo-300 text-gray-600 text-lg"
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Digite seu nome completo"
                  required
                  minLength={3}
                />
              </div>
              <div className="grid gap-2">
                <Label 
                  className="text-sm text-black capitalize" 
                  htmlFor="email"
                >
                  Email
                </Label>
                <Input 
                  className="size-12 w-full px-4 border-2 rounded-sm border-slate-300 hover:border-indigo-200 active:border-indigo-300 focus:border-indigo-300 hover:border-b-2 focus:border-b-2 active:border-b-2 focus-visible:border-b-indigo-300 text-gray-600 text-lg"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Digite seu e-mail"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label 
                  className="text-sm text-black capitalize" 
                  htmlFor="password"
                >
                  Senha
                </Label>
                <Input 
                  className="size-12 w-full px-4 border-2 rounded-sm border-slate-300 hover:border-indigo-200 active:border-indigo-300 focus:border-indigo-300 hover:border-b-2 focus:border-b-2 active:border-b-2 focus-visible:border-b-indigo-300 text-gray-600 text-lg"
                  id="password" 
                  name="password"
                  type="password" 
                  placeholder="Digite sua senha"
                  required 
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <a 
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline text-blue-800 hover:text-blue-900"
                  >
                    Esqueceu sua senha?
                  </a>
                </div>
              </div>

              <div className="w-full grid gap-2">
                <Button 
                  type="submit" 
                  className="w-full rounded-3xl text-base bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-600 color-white px-4 py-6"
                >
                  { isPending ? "Criando conta..." : "Criar conta" }
                </Button>
              </div>

              <div className="flex gap-4 text-center justify-center items-center mt-4">
                <p className="text-sm text-black font-medium">Já tem conta?</p>
                <Link 
                  href="/login"
                  className="border rounded-3xl text-xs bg-transparent hover:bg-indigo-100 border-indigo-500 hover:border-indigo-500 text-indigo-500 hover:text-indigo-500 font-semibold px-6 py-2.5"
                >
                  Fazer login
                </Link>
              </div>
            </div>
          </form>
        </CardContent>

      </Card>
    </div>
  )
}
