import React, { useState } from 'react';
import {
    ShieldCheck,
    Users,
    Activity,
    Plus,
    Search,
    Bell,
    User,
    LayoutDashboard,
    Shield,
    Settings,
    LogOut,
    X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import CustomSwitch from '../../src/components/CustomSwitch.jsx';
import AdminCard from '../../src/components/AdminCard.jsx';
import Modal from '../../src/components/Modal.jsx';

/** 
 * MAIN DASHBOARD PAGE 
 */
const Dashboard = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [users, setUsers] = useState([
        { id: 1, name: 'Lucas Oliveira', email: 'lucas.o@goinfra.go.gov.br', role: 'Administrador Regional', status: true },
        { id: 2, name: 'Ana Beatriz', email: 'ana.b@goinfra.go.gov.br', role: 'Gestor Local', status: false },
        { id: 3, name: 'Roberto Santos', email: 'roberto.s@goinfra.go.gov.br', role: 'Auditor Pleno', status: true },
        { id: 4, name: 'Juliana Lima', email: 'juliana.l@goinfra.go.gov.br', role: 'Gestor Local', status: true },
    ]);

    const toggleUserStatus = (id) => {
        setUsers(users.map(u => u.id === id ? { ...u, status: !u.status } : u));
    };

    return (
        <div className="flex min-h-screen bg-[#F8FAFC]">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-neutral-300 hidden lg:flex flex-col">
                <div className="p-6 border-b border-neutral-300">
                    <div className="flex items-center gap-2 text-brand-primary">
                        <ShieldCheck size={32} />
                        <span className="text-xl font-black tracking-tight">SGP PRO</span>
                    </div>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <a href="#" className="flex items-center gap-3 px-4 py-3 bg-[#FDF2F4] text-brand-primary rounded-lg font-bold">
                        <LayoutDashboard size={20} /> Dashboard
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 text-text-secondary hover:bg-neutral-100 rounded-lg font-medium transition-colors">
                        <Users size={20} /> Usuários
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 text-text-secondary hover:bg-neutral-100 rounded-lg font-medium transition-colors">
                        <Shield size={20} /> Regras
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 text-text-secondary hover:bg-neutral-100 rounded-lg font-medium transition-colors">
                        <Settings size={20} /> Configurações
                    </a>
                </nav>
                <div className="p-4 border-t border-neutral-300">
                    <button className="flex items-center gap-3 px-4 py-3 w-full text-feedback-error hover:bg-rose-50 rounded-lg font-bold transition-colors">
                        <LogOut size={20} /> Sair do Sistema
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col">
                {/* Header */}
                <header className="h-16 bg-white border-b border-neutral-300 px-8 flex items-center justify-between sticky top-0 z-40">
                    <div className="flex items-center bg-neutral-100 rounded-lg px-3 py-2 w-96 border border-neutral-300">
                        <Search size={18} className="text-text-secondary mr-2" />
                        <input type="text" placeholder="Buscar usuários ou regras..." className="bg-transparent border-none outline-none text-sm w-full" />
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="p-2 text-text-secondary hover:bg-neutral-100 rounded-full relative">
                            <Bell size={20} />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-primary rounded-full border-2 border-white"></span>
                        </button>
                        <div className="h-8 w-px bg-neutral-300 mx-2"></div>
                        <div className="flex items-center gap-3">
                            <div className="text-right">
                                <p className="text-xs font-black text-text-primary uppercase tracking-tight">Admin Master</p>
                                <p className="text-[10px] text-text-secondary">Unidade Central</p>
                            </div>
                            <div className="h-10 w-10 rounded-full bg-brand-primary flex items-center justify-center text-white font-bold">
                                AM
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Body */}
                <div className="p-8 space-y-8 max-w-[1400px] mx-auto w-full">
                    {/* Section Title */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-text-primary">Visão Geral do Sistema</h1>
                            <p className="text-text-secondary text-sm">Gerencie acessos e monitore atividades em tempo real.</p>
                        </div>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="flex items-center justify-center gap-2 px-6 py-3 bg-brand-primary text-white rounded-lg font-bold hover:bg-[#801426] shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
                        >
                            <Plus size={20} /> Adicionar Nova Regra
                        </button>
                    </div>

                    {/* Stats Grid */}
                    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--spacing-md)]">
                        <AdminCard title="Perfis Ativos" value="1.284" icon={Users} badge="Total" description="7% a mais que o mês passado" />
                        <AdminCard title="Regras Criadas" value="42" icon={Shield} badge="Segurança" description="Gestão de acesso regional" />
                        <AdminCard title="Logs de Hoje" value="856" icon={Activity} badge="Auditoria" description="Últimos 24h de atividade" />
                        <AdminCard title="Solicitações" value="12" icon={Bell} badge="Pendentes" description="Aguardando aprovação central" />
                    </section>

                    {/* Management Table Area */}
                    <section className="bg-white border border-neutral-300 rounded-xl overflow-hidden shadow-sm">
                        <div className="px-6 py-4 border-b border-neutral-300 flex items-center justify-between bg-neutral-50">
                            <h2 className="text-lg font-bold text-text-primary">Gestão de Usuários</h2>
                            <span className="text-xs font-bold text-text-secondary uppercase">{users.length} usuários listados</span>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-neutral-300 bg-neutral-100">
                                        <th className="px-6 py-4 text-xs font-black text-text-primary uppercase tracking-wider">Usuário</th>
                                        <th className="px-6 py-4 text-xs font-black text-text-primary uppercase tracking-wider">Perfil Vinculado</th>
                                        <th className="px-6 py-4 text-xs font-black text-text-primary uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-4 text-xs font-black text-text-primary uppercase tracking-wider text-center">Ações</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-neutral-200">
                                    {users.map((user, idx) => (
                                        <tr key={user.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F7FAFC]'}>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-bold text-text-primary">{user.name}</div>
                                                <div className="text-xs text-text-secondary">{user.email}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="text-xs font-medium text-text-secondary">{user.role}</span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2.5 py-1 text-[10px] font-black rounded uppercase tracking-wider ${user.status ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                                                    }`}>
                                                    {user.status ? 'Ativo' : 'Inativo'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <CustomSwitch isChecked={user.status} onToggle={() => toggleUserStatus(user.id)} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </main>

            {/* Modal de Criação de Regra */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Criar Nova Regra de Acesso"
                onConfirm={() => {
                    alert('Regra criada com sucesso!');
                    setIsModalOpen(false);
                }}
            >
                <p className="mb-4 text-sm">Esta ação criará uma nova diretiva de acesso para a unidade selecionada. Certifique-se de que as normas internas da GOINFRA estão sendo respeitadas.</p>
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-black text-text-primary uppercase mb-1">Nome da Regra</label>
                        <input type="text" className="w-full bg-white border border-neutral-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-primary/20 transition-all" placeholder="Ex: Acesso Regional SIDA" />
                    </div>
                    <div>
                        <label className="block text-xs font-black text-text-primary uppercase mb-1">Nível de Permissão</label>
                        <select className="w-full bg-white border border-neutral-300 rounded-lg px-3 py-2 text-sm outline-none">
                            <option>Administrador</option>
                            <option>Gestor</option>
                            <option>Auditor</option>
                        </select>
                    </div>
                </div>
            </Modal>

            {/* Grid Overlay / Layout Guidelines (Visual only) */}
            <style jsx global>{`
        :root {
          --brand-primary: #9E1830;
          --brand-secondary: #A38400;
          --text-primary: #1A202C;
          --text-secondary: #4A5568;
          --neutral-300: #E2E8F0;
          --spacing-md: 24px;
        }

        body {
          margin: 0;
          font-family: 'Inter', sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        .shadow-premium {
          box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
        }
      `}</style>
        </div>
    );
};

export default Dashboard;
