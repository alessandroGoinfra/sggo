import React from 'react';
import { MasterHeader, MasterSidebar } from '../index';
import * as LucideIcons from 'lucide-react';
import UserProfilePanel from './panels/UserProfilePanel';
import UserSettingsPanel from './panels/UserSettingsPanel';
import UserNotificationsPanel from './panels/UserNotificationsPanel';
import UserSupportPanel from './panels/UserSupportPanel';

const DEFAULT_HEADER_NAV = [
    { id: 'home', label: 'Intranet Home', url: '/', icon: 'Home' },
    { id: 'equipes', label: 'Equipes', url: '#', icon: 'Users' },
    { id: 'servicos', label: 'Serviços', url: '#', icon: 'Briefcase' },
];

/**
 * IntranetTemplate Component
 * Premium shell for Intranet pages with dynamic header nav and user dropdown.
 */
const IntranetTemplate = ({
    children,
    title,
    sector = "Geral",
    description,
    navItems,
    headerNavItems,
    username = "Alessandro Rodrigues Fernandes da Silva",
    activeNavId = "_",
    customLogo
}) => {
    const [isScrolled, setIsScrolled] = React.useState(false);
    const [userMenuOpen, setUserMenuOpen] = React.useState(false);
    const [activePanel, setActivePanel] = React.useState(null); // 'profile' | 'settings' | 'notifications' | 'support'
    const [isSidebarCollapsed, setIsSidebarCollapsed] = React.useState(false);
    const scrollRef = React.useRef(null);
    const userMenuRef = React.useRef(null);

    const topNavItems = (headerNavItems && headerNavItems.length > 0) ? headerNavItems : DEFAULT_HEADER_NAV;

    React.useEffect(() => {
        const handleScroll = () => {
            if (scrollRef.current) setIsScrolled(scrollRef.current.scrollTop > 64);
        };
        const scroller = scrollRef.current;
        if (scroller) scroller.addEventListener('scroll', handleScroll, { passive: true });
        return () => scroller?.removeEventListener('scroll', handleScroll);
    }, []);

    // Close dropdown when clicking outside
    React.useEffect(() => {
        const handler = (e) => {
            if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
                setUserMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const userInitials = username.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();

    const openPanel = (panel) => { setActivePanel(panel); setUserMenuOpen(false); };
    const closePanel = () => setActivePanel(null);
    const closePanelKeepMenu = () => { setActivePanel(null); setUserMenuOpen(true); };
    const panelTitles = { profile: 'Meu Perfil', settings: 'Configurações', notifications: 'Notificações', support: 'Ajuda & Suporte' };

    const menuItems = [
        { label: 'Meu Perfil', icon: 'User', action: () => openPanel('profile') },
        { label: 'Configurações', icon: 'Settings', action: () => openPanel('settings') },
        { label: 'Notificações', icon: 'Bell', action: () => openPanel('notifications') },
        { label: 'Ajuda & Suporte', icon: 'HelpCircle', action: () => openPanel('support') },
        { divider: true },
        { label: 'Sair', icon: 'LogOut', action: () => { window.location.href = '/'; }, danger: true },
    ];

    return (
        <div className="relative flex flex-col h-full bg-[#F0F2F5] dark:bg-[#0a0506] font-sans text-slate-900 dark:text-slate-100 selection:bg-brand-primary/10 selection:text-brand-primary overflow-hidden">
            {/* 1. GLOBAL HERO HEADER */}
            <header
                id="intranet-hero-header"
                className={`relative header-area flex items-center justify-between border-b-[5px] border-brand-secondary bg-gradient-to-r from-brand-primary-dark via-brand-primary to-brand-primary-light px-6 md:px-10 py-4 text-white z-50 shrink-0 transition-all duration-500`}
            >
                {/* Decorative layer — overflow-hidden scoped here so dropdown is not clipped */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
                    <div className={`absolute -top-32 -right-32 bg-white/5 rounded-full blur-[120px] transition-all duration-[1200ms] ${isScrolled ? 'size-[320px] opacity-20' : 'size-[640px] opacity-100'}`} />
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent to-black/30" />
                </div>

                <div className="relative z-10 w-full flex items-center justify-between">
                    {/* LOGO GROUP */}
                    <div className="flex items-center gap-4">
                        {customLogo ? (
                            <a href="/" className="hover:opacity-80 transition-opacity">
                                {customLogo}
                            </a>
                        ) : (
                            <a href="/" className="flex items-center gap-3 text-white hover:opacity-80 transition-opacity">
                                <div className="size-10 flex items-center justify-center bg-white rounded-full text-brand-primary border-2 border-brand-secondary p-1">
                                    <LucideIcons.Landmark size={20} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold text-white/70 uppercase tracking-widest leading-none">GOINFRA · GOIÁS</span>
                                    <h2 className="text-white text-base font-bold leading-tight tracking-tight">CGTI - Coordenação-Geral de TI</h2>
                                </div>
                            </a>
                        )}

                        {/* SECTOR BADGE */}
                        {sector && sector !== 'Geral' && (
                            <div className="hidden md:flex items-center gap-2 ml-2">
                                <div className="h-4 w-px bg-white/20" />
                                <span className="text-[10px] font-black uppercase tracking-widest bg-white/10 border border-white/20 px-3 py-1 rounded-full text-white/90">
                                    {sector}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* DYNAMIC HEADER NAV + USER */}
                    <div className="flex items-center gap-6">
                        <nav className="hidden lg:flex items-center gap-6 h-full">
                            {topNavItems.map((item, i) => {
                                const Icon = LucideIcons[item.icon];
                                return (
                                    <a key={item.id || i} href={item.url || '#'}
                                        className="flex items-center gap-1.5 text-white/80 text-sm font-medium hover:text-white transition-colors border-b-2 border-transparent hover:border-white/40 py-1">
                                        {Icon && <Icon size={14} className="opacity-70" />}
                                        {item.label}
                                    </a>
                                );
                            })}
                        </nav>

                        {/* Botão de Notificações */}
                        <button
                            onClick={() => openPanel('notifications')}
                            className="size-10 flex items-center justify-center bg-white/10 hover:bg-white/20 transition-all rounded-full border border-white/20 hover:border-white/40 group relative"
                        >
                            <LucideIcons.Bell size={20} className="text-white group-hover:scale-110 transition-transform" />
                            <span className="absolute -top-1 -right-1 size-4 bg-brand-secondary text-white text-[9px] font-black flex items-center justify-center rounded-full border border-brand-primary shadow-sm">1</span>
                        </button>

                        {/* USER AVATAR + DROPDOWN */}
                        <div className="relative" ref={userMenuRef}>
                            <button
                                onClick={() => setUserMenuOpen(v => !v)}
                                className="flex items-center gap-2.5 bg-white/10 hover:bg-white/20 transition-all rounded-full pl-1 pr-3 py-1 border border-white/20 hover:border-white/40 group"
                            >
                                <div className="size-8 rounded-full bg-gradient-to-br from-brand-secondary to-amber-400 flex items-center justify-center text-white text-[11px] font-black shadow-inner">
                                    {userInitials || <LucideIcons.User size={16} />}
                                </div>
                                <span className="text-white text-xs font-bold hidden md:block max-w-[120px] truncate">{username}</span>
                                <LucideIcons.ChevronDown size={12} className={`text-white/70 transition-transform duration-200 ${userMenuOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {/* DROPDOWN PANEL — fixed so it renders above all flex children */}
                            {userMenuOpen && (
                                <div className="fixed right-4 top-[72px] w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden z-[200]">
                                    {/* User info header */}
                                    <div className="p-4 bg-gradient-to-br from-brand-primary to-brand-primary-dark text-white">
                                        <div className="flex items-center gap-3">
                                            <div className="size-10 rounded-full bg-gradient-to-br from-brand-secondary to-amber-400 flex items-center justify-center text-white text-sm font-black shadow">
                                                {userInitials}
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm leading-tight">{username}</p>
                                                <p className="text-white/60 text-[10px] uppercase tracking-wider">Usuário GOINFRA</p>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Menu items */}
                                    <div className="py-2">
                                        {menuItems.map((item, i) => {
                                            if (item.divider) return <div key={i} className="my-2 h-px bg-slate-100 dark:bg-slate-800 mx-3" />;
                                            const Icon = LucideIcons[item.icon];
                                            return (
                                                <button key={i} onClick={() => { item.action(); setUserMenuOpen(false); }}
                                                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors text-left ${item.danger ? 'text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
                                                    {Icon && <Icon size={16} className={item.danger ? 'text-red-400' : 'text-slate-400'} />}
                                                    {item.label}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* ── SLIDE-IN PANEL DRAWER ── id: intranet-panel-drawer */}
            {activePanel && (
                <div id="intranet-panel-drawer" className="fixed inset-0 z-[300] flex justify-end">
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={closePanel} />
                    {/* Panel — slides in from the right */}
                    <div
                        className="relative w-full max-w-md bg-white dark:bg-slate-900 shadow-2xl flex flex-col h-full"
                        style={{ animation: 'slideInFromRight 0.28s cubic-bezier(0.22,1,0.36,1) both' }}
                    >
                        <style>{`@keyframes slideInFromRight { from { transform: translateX(100%); opacity: 0.4; } to { transform: translateX(0); opacity: 1; } }`}</style>
                        {/* Panel Header */}
                        <div id="intranet-panel-header" className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
                            <span className="text-sm font-black uppercase tracking-widest text-slate-500">{panelTitles[activePanel]}</span>
                            <button onClick={closePanelKeepMenu} className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all">
                                <LucideIcons.X size={20} />
                            </button>
                        </div>
                        {/* Panel Content */}
                        <div id="intranet-panel-content" className="flex-1 overflow-hidden">
                            {activePanel === 'profile' && <UserProfilePanel username={username} onClose={closePanelKeepMenu} />}
                            {activePanel === 'settings' && <UserSettingsPanel onClose={closePanelKeepMenu} />}
                            {activePanel === 'notifications' && <UserNotificationsPanel onClose={closePanelKeepMenu} />}
                            {activePanel === 'support' && <UserSupportPanel onClose={closePanelKeepMenu} />}
                        </div>
                    </div>
                </div>
            )}

            {/* ── MAIN WORKSPACE ── id: intranet-workspace */}
            <div id="intranet-workspace" className="flex flex-1 overflow-hidden relative">
                {/* ── SIDEBAR ── id: intranet-sidebar */}
                <div id="intranet-sidebar" className="h-full">
                    <MasterSidebar
                        activeId={activeNavId}
                        items={navItems}
                        isCollapsed={isSidebarCollapsed}
                        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                    />
                </div>

                {/* ── CONTENT SCROLL AREA ── id: intranet-main */}
                <main
                    id="intranet-main"
                    ref={scrollRef}
                    className="main-area flex-1 overflow-y-auto bg-slate-50 dark:bg-[#0a0506] flex flex-col relative scroll-smooth overflow-x-hidden"
                >
                    {/* ── PAGE CONTENT ── id: intranet-content */}
                    <div id="intranet-content" className="container-fluid flex-1 flex flex-col p-8 md:p-12">
                        {/* HERO HEADER SECTION */}
                        {title && (
                            <div className="mb-10 flex items-center justify-between border-b border-slate-200 pb-8 shrink-0">
                                <div>
                                    <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">
                                        {title}
                                    </h1>
                                    {description && (
                                        <p className="text-slate-500 text-lg">
                                            {description}
                                        </p>
                                    )}
                                </div>
                                <div className="flex items-center gap-3">
                                    <button className="atendimento-button bg-white dark:bg-white/5 shadow-sm">
                                        <LucideIcons.Share2 size={18} />
                                    </button>
                                    <button className="atendimento-button bg-white dark:bg-white/5 shadow-sm">
                                        <LucideIcons.Star size={18} />
                                    </button>
                                </div>
                            </div>
                        )}


                        {/* CONTENT AREA */}
                        <div className="flex-1 w-full">
                            {children}
                        </div>
                    </div>

                    {/* ── FOOTER ── id: intranet-footer */}
                    <footer id="intranet-footer" className="w-full mt-auto bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-4 text-slate-400 px-8 md:px-12 py-3 shrink-0">
                        <div>
                            <h4 className="font-bold text-slate-400 uppercase text-[10px] tracking-wider mb-1">Localização</h4>
                            <p className="text-xs">Av. Gov. José Ludovico de Almeida, 20 — Caiçara</p>
                            <p className="text-xs">Goiânia/GO · CEP 74.775-013</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-400 uppercase text-[10px] tracking-wider mb-1">Contato</h4>
                            <p className="text-xs">Tel: (62) 3265-4000</p>
                            <p className="text-xs">goinfra.go.gov.br</p>
                        </div>
                        <div className="flex justify-end items-center opacity-20 grayscale">
                            <LucideIcons.Landmark size={20} />
                        </div>
                    </footer>
                </main>
            </div>
        </div>
    );
};

export default IntranetTemplate;
