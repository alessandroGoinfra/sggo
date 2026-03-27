import React from 'react';
import * as LucideIcons from 'lucide-react';
import {
    LayoutDashboard, Shield, Users, Network, Scale, Settings, ChevronRight, FileText, User, LogOut
} from 'lucide-react';

const DEFAULT_ITEMS = [
    { id: 'ambiente', label: 'Meu Ambiente', icon: 'LayoutDashboard', url: '#' },
    { id: 'trilhas', label: 'Minhas Trilhas', icon: 'BookOpen', url: '#' },
    { id: 'eventos', label: 'Meus Eventos', icon: 'CalendarDays', url: '#' },
    { id: 'config', label: 'Configurações', icon: 'Settings', url: '#' },
];

const MasterSidebar = ({ activeId = 'painel', items, isCollapsed = false, onToggle }) => {
    const menuItems = items && items.length > 0
        ? items.map((item, i) => ({ ...item, id: item.id || `nav_${i}` }))
        : DEFAULT_ITEMS;

    return (
        <aside className={`${isCollapsed ? 'w-20' : 'w-72'} h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0 z-10 transition-all duration-300 relative`}>
            {/* Toggle Button */}
            {onToggle && (
                <button
                    onClick={onToggle}
                    className="absolute -right-3 top-10 size-6 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-brand-primary shadow-sm hover:shadow-md transition-all z-20 group"
                >
                    <ChevronRight size={14} className={`transition-transform duration-300 ${isCollapsed ? '' : 'rotate-180'}`} />
                </button>
            )}

            {/* Scrollable nav area */}
            <div className="flex-1 overflow-y-auto p-4 master-sidebar-scrollable custom-scrollbar">
                <div className="flex flex-col gap-1">
                    {!isCollapsed && (
                        <h3 className="text-text-secondary/50 text-[10px] font-bold uppercase tracking-[0.2em] px-3 mb-2 whitespace-nowrap overflow-hidden">
                            Estrutura CGTI
                        </h3>
                    )}
                    <nav className="flex flex-col gap-0.5">
                        {menuItems.map((item) => {
                            if (item.type === 'header') {
                                return !isCollapsed && (
                                    <h4 key={item.id} className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 px-3 mt-6 mb-2">
                                        {item.label}
                                    </h4>
                                );
                            }
                            const Icon = LucideIcons[item.icon] || FileText;
                            const isActive = item.id === activeId;
                            return (
                                <a
                                    key={item.id}
                                    href={item.url || item.path || '#'}
                                    title={isCollapsed ? item.label : ''}
                                    className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-all relative group/item ${isActive
                                        ? 'bg-brand-primary/5 text-brand-primary font-bold'
                                        : 'text-text-secondary hover:bg-slate-50 dark:hover:bg-slate-800'
                                        }`}
                                >
                                    {isActive && !isCollapsed && (
                                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-brand-primary rounded-r-full" />
                                    )}
                                    <Icon
                                        size={20}
                                        className={`shrink-0 transition-colors ${isActive ? 'text-brand-primary' : 'text-slate-400 group-hover/item:text-brand-primary'}`}
                                    />
                                    {!isCollapsed && (
                                        <span className="text-sm truncate animate-in fade-in duration-300">
                                            {item.label}
                                        </span>
                                    )}
                                    {isCollapsed && isActive && (
                                        <div className="absolute right-2 size-1.5 bg-brand-primary rounded-full" />
                                    )}
                                </a>
                            );
                        })}
                    </nav>
                </div>
            </div>

            {/* User Profile Card - MATCHING SCREENSHOT */}
            <div className="mt-auto border-t border-slate-200 dark:border-slate-800 p-4">
                <div className={`bg-brand-primary p-4 rounded-xl flex items-center gap-3 text-white shadow-lg shadow-brand-primary/20 ${isCollapsed ? 'justify-center' : ''}`}>
                    <div className="size-10 rounded-full bg-slate-200 overflow-hidden flex-shrink-0 border-2 border-white/20">
                        <User size={24} className="text-slate-400 m-auto mt-2" />
                    </div>
                    {!isCollapsed && (
                        <div className="flex-1 min-w-0">
                            <p className="text-[10px] font-black leading-none truncate">Alessandro Rodrigues</p>
                            <p className="text-[10px] font-black leading-none truncate mt-0.5">Fernandes da Silva</p>
                            <p className="text-[8px] font-bold text-white/60 uppercase tracking-widest mt-1">CGTI</p>
                        </div>
                    )}
                    {!isCollapsed && (
                        <LogOut size={16} className="text-white/60 hover:text-white cursor-pointer" />
                    )}
                </div>
            </div>
        </aside>
    );
};

export default MasterSidebar;
