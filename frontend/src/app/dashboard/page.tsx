import React from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, AlertCircle, Clock, Plus } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="flex min-h-screen flex-col bg-[var(--color-surface-bg)] pt-16">
            <Header />

            <main className="flex-1">
                <div className="mx-auto max-w-[1200px] p-4 sm:p-6 lg:p-8 space-y-6">
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Dashboard</h1>
                        <div className="flex gap-2">
                            <Link href="/projects">
                                <Button variant="outline"><Plus className="mr-2 h-4 w-4" /> Novo Projeto</Button>
                            </Link>
                            <Button><Plus className="mr-2 h-4 w-4" /> Nova Tarefa</Button>
                        </div>
                    </div>

                    {/* Resumos de Progresso */}
                    <div className="grid gap-4 md:grid-cols-3">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                                <CardTitle className="text-sm font-medium text-gray-500">Projetos em Andamento</CardTitle>
                                <Clock className="h-4 w-4 text-[var(--color-brand-primary)]" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">12</div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                                <CardTitle className="text-sm font-medium text-gray-500">Tarefas do Dia</CardTitle>
                                <CheckCircle2 className="h-4 w-4 text-[var(--color-feedback-success)]" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">5</div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                                <CardTitle className="text-sm font-medium text-gray-500">Próximos do Prazo</CardTitle>
                                <AlertCircle className="h-4 w-4 text-[var(--color-feedback-error)]" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">3</div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        {/* Projetos Recentes */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Projetos Recentes</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex items-center justify-between rounded-lg border p-3">
                                        <div>
                                            <h4 className="font-medium text-sm">Projeto Alfa {i}</h4>
                                            <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                                                <div className="bg-[var(--color-brand-primary)] h-1.5 rounded-full" style={{ width: `${i * 20}%` }}></div>
                                            </div>
                                        </div>
                                        <Link href={`/projects/${i}/tasks`}>
                                            <span className="text-sm text-[var(--color-brand-primary)] font-medium">Abrir</span>
                                        </Link>
                                    </div>
                                ))}
                                <Link href="/projects" className="block text-center text-sm text-[var(--color-brand-primary)] pt-2 font-medium">Ver todos os projetos</Link>
                            </CardContent>
                        </Card>

                        {/* Tarefas do Dia */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Tarefas do Dia</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex items-center space-x-3 rounded-lg border p-3">
                                        <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-primary" />
                                        <div className="flex-1">
                                            <p className="text-sm font-medium">Revisar documentação {i}</p>
                                            <p className="text-xs text-gray-500">Projeto Alfa {i}</p>
                                        </div>
                                    </div>
                                ))}
                                <button className="w-full text-center text-sm text-[var(--color-brand-primary)] pt-2 font-medium">Ver todas as tarefas</button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
