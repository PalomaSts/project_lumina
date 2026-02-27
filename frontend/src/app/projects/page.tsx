import React from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Plus, MoreVertical, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/Input";

export default function ProjectsPage() {
    const projects = [
        { id: 1, name: "Website Reformulation", progress: 75, tasks: 12, deadline: "2026-03-10", status: "success" },
        { id: 2, name: "Marketing Campaign Q2", progress: 40, tasks: 24, deadline: "2026-04-15", status: "neutral" },
        { id: 3, name: "Product Launch Alpha", progress: 90, tasks: 5, deadline: "2026-02-28", status: "error" },
    ];

    return (
        <div className="flex min-h-screen flex-col bg-[var(--color-surface-bg)] pt-16">
            <Header />

            <main className="flex-1 pb-10">
                <div className="mx-auto max-w-[1200px] p-4 sm:p-6 lg:p-8 space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Projetos</h1>
                            <p className="text-sm text-gray-500">Gerencie todos os seus projetos e objetivos</p>
                        </div>
                        <Button><Plus className="mr-2 h-4 w-4" /> Novo Projeto</Button>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-gray-200">
                        <div className="flex w-full max-w-sm items-center space-x-2">
                            <div className="relative w-full">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                                <Input type="search" placeholder="Buscar projetos..." className="pl-9" />
                            </div>
                        </div>
                        <Button variant="outline"><Filter className="mr-2 h-4 w-4" /> Filtrar</Button>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-50 text-gray-500">
                                    <tr>
                                        <th className="px-6 py-3 font-medium">Nome do Projeto</th>
                                        <th className="px-6 py-3 font-medium text-center">Progresso</th>
                                        <th className="px-6 py-3 font-medium text-center">Tarefas</th>
                                        <th className="px-6 py-3 font-medium">Prazo</th>
                                        <th className="px-6 py-3 font-medium">Status</th>
                                        <th className="px-6 py-3 font-medium text-right">Ações</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {projects.map((project) => (
                                        <tr key={project.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900">{project.name}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    <div className="w-full max-w-[100px] bg-gray-200 rounded-full h-2">
                                                        <div className="bg-[var(--color-brand-primary)] h-2 rounded-full" style={{ width: `${project.progress}%` }}></div>
                                                    </div>
                                                    <span className="text-xs text-gray-500 w-8 text-right">{project.progress}%</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center text-gray-600">{project.tasks}</td>
                                            <td className="px-6 py-4 text-gray-600">
                                                {new Date(project.deadline).toLocaleDateString('pt-BR')}
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant={project.status as any}>
                                                    {project.status === 'success' ? 'Em dia' : project.status === 'error' ? 'Atrasado' : 'Em andamento'}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link href={`/projects/${project.id}/tasks`}>
                                                        <Button variant="secondary" size="sm">Abrir</Button>
                                                    </Link>
                                                    <button className="text-gray-400 hover:text-gray-900 p-1 rounded">
                                                        <MoreVertical className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
