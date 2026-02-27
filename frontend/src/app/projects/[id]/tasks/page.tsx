import React from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Plus, ChevronLeft, Calendar, Flag, CheckCircle2, Circle } from "lucide-react";

export default function ProjectTasksPage() {
    const tasks = [
        { id: 1, name: "Definição de Requisitos", priority: "alta", deadline: "2026-03-01", status: "pendente", delay: true },
        { id: 2, name: "Design da Interface", priority: "media", deadline: "2026-03-05", status: "em_andamento", delay: false },
        { id: 3, name: "Aprovação do Cliente", priority: "baixa", deadline: "2026-03-10", status: "concluida", delay: false },
    ];

    return (
        <div className="flex min-h-screen flex-col bg-[var(--color-surface-bg)] pt-16">
            <Header />

            <main className="flex-1 pb-10">
                <div className="mx-auto max-w-[1200px] p-4 sm:p-6 lg:p-8 space-y-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <Link href="/projects" className="flex items-center hover:text-gray-900">
                            <ChevronLeft className="h-4 w-4 mr-1" />
                            Voltar para Projetos
                        </Link>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Website Reformulation</h1>
                            <p className="text-sm text-gray-500 mt-1">Objetivo: Renovar a marca digital</p>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline">Editar Projeto</Button>
                            <Button><Plus className="mr-2 h-4 w-4" /> Nova Tarefa</Button>
                        </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-4">
                        <div className="md:col-span-1 space-y-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm text-gray-500">Progresso do Projeto</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-3xl font-bold text-gray-900 mb-2">33%</div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-[var(--color-brand-primary)] h-2 rounded-full" style={{ width: `33%` }}></div>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-3">1 de 3 tarefas concluídas</p>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm text-gray-500">Filtros</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-2">Status</h4>
                                        <div className="space-y-2">
                                            <label className="flex items-center gap-2 text-sm text-gray-600"><input type="checkbox" className="rounded border-gray-300 text-brand-primary" /> Pendentes</label>
                                            <label className="flex items-center gap-2 text-sm text-gray-600"><input type="checkbox" className="rounded border-gray-300 text-brand-primary" /> Em andamento</label>
                                            <label className="flex items-center gap-2 text-sm text-gray-600"><input type="checkbox" className="rounded border-gray-300 text-brand-primary" /> Concluídas</label>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="md:col-span-3 space-y-3">
                            {tasks.map((task) => (
                                <div key={task.id} className={`flex items-start sm:items-center justify-between p-4 bg-white rounded-xl border ${task.delay ? 'border-[var(--color-feedback-error)]/50 shadow-sm' : 'border-gray-200'} transition-all hover:shadow-md`}>
                                    <div className="flex items-start sm:items-center gap-4">
                                        <button className="mt-1 sm:mt-0 text-gray-400 hover:text-[var(--color-brand-primary)] transition-colors">
                                            {task.status === 'concluida' ?
                                                <CheckCircle2 className="h-6 w-6 text-[var(--color-feedback-success)]" /> :
                                                <Circle className="h-6 w-6" />
                                            }
                                        </button>
                                        <div>
                                            <h3 className={`font-medium ${task.status === 'concluida' ? 'text-gray-400 line-through' : 'text-gray-900'}`}>{task.name}</h3>
                                            <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-gray-500">
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="h-3.5 w-3.5" />
                                                    <span className={task.delay ? "text-[var(--color-feedback-error)] font-medium" : ""}>
                                                        {new Date(task.deadline).toLocaleDateString('pt-BR')}
                                                    </span>
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Flag className="h-3.5 w-3.5" />
                                                    <span className="capitalize">{task.priority}</span>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="hidden sm:flex items-center gap-2">
                                        <Badge variant={task.status === 'concluida' ? 'success' : task.status === 'em_andamento' ? 'neutral' : 'error'}>
                                            {task.status.replace('_', ' ')}
                                        </Badge>
                                        <Button variant="secondary" size="sm">Editar</Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
}
