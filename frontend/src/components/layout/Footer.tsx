import React from "react";

export const Footer = () => {
    return (
        <footer className="border-t border-gray-200 bg-white py-6">
            <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
                <div className="flex flex-col items-center gap-1 sm:items-start">
                    <span className="text-sm font-medium text-gray-900">DevAI Lumina</span>
                    <span className="text-xs text-gray-500">
                        E-commerce Simples com IA
                    </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                    <a href="#" className="hover:text-gray-900">
                        Termos
                    </a>
                    <a href="#" className="hover:text-gray-900">
                        Privacidade
                    </a>
                    <a href="#" className="hover:text-gray-900">
                        Contato
                    </a>
                </div>
            </div>
        </footer>
    );
};
