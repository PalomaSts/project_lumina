import React from "react";
import Link from "next/link";
import { LogOut, User } from "lucide-react";

export const Header = () => {
    return (
        <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm sm:px-6 lg:px-8">
            <div className="flex items-center gap-4">
                <Link href="/" className="text-xl font-bold text-gray-900">
                    Lumina
                </Link>
                <nav className="hidden items-center gap-4 md:flex">
                    <Link href="/dashboard" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                        Dashboard
                    </Link>
                    <Link href="/projects" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                        Projetos
                    </Link>
                </nav>
            </div>

            <div className="flex items-center gap-4">
                <button className="flex items-center justify-center rounded-full p-2 text-gray-600 hover:bg-gray-100">
                    <User className="h-5 w-5" />
                    <span className="sr-only">Perfil do usuário</span>
                </button>
                <button className="flex items-center gap-2 text-sm font-medium text-[var(--color-feedback-error)] hover:opacity-80">
                    <LogOut className="h-4 w-4" />
                    <span className="hidden sm:inline">Sair</span>
                </button>
            </div>
        </header>
    );
};
