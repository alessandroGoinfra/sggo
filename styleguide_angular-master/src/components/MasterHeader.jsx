import { Bell, Landmark, Search, User } from 'lucide-react';

const MasterHeader = ({ 
    title = "GOINFRA", 
    username = "Usuário", 
    onSearch, 
    onToggleNotifications,
    notificationCount = 0 
}) => {
    return (
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-8 md:px-16 py-5 shrink-0 z-30 shadow-sm transition-all">
            <div className="flex items-center gap-12">
                <a href="#" className="flex items-center gap-4 text-[#00B140] hover:opacity-80 transition-opacity">
                    <div className="size-10 flex items-center justify-center bg-[#00B140]/10 rounded-xl text-[#00B140] shadow-inner">
                        <Landmark size={24} />
                    </div>
                    <div className="flex flex-col">
                        <h2 className="text-[#1A202C] dark:text-white text-xl font-black leading-none tracking-tight">
                            {title}
                        </h2>
                        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">Portal Governamental</span>
                    </div>
                </a>

                <label className="hidden lg:flex flex-col min-w-64 h-11">
                    <div className="flex w-full flex-1 items-stretch rounded-xl h-full overflow-hidden border border-slate-100 dark:border-slate-800 focus-within:border-[#00B140]/30 transition-all shadow-sm">
                        <div className="text-slate-400 dark:text-slate-500 flex bg-slate-50 dark:bg-slate-800/50 items-center justify-center pl-4">
                            <Search size={18} />
                        </div>
                        <input
                            className="flex w-full min-w-0 flex-1 border-none bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white focus:ring-0 h-full placeholder:text-slate-400 px-4 text-xs font-medium"
                            placeholder="Pesquisar por conteúdo ou sistemas..."
                            onChange={(e) => onSearch && onSearch(e.target.value)}
                        />
                    </div>
                </label>
            </div>

            <div className="flex items-center gap-12">
                <nav className="hidden xl:flex items-center gap-10">
                    <a className="text-[#4A5568] dark:text-slate-300 text-[11px] font-black uppercase tracking-widest hover:text-[#00B140] transition-colors" href="#">Usuários</a>
                    <a className="text-[#00B140] text-[11px] font-black uppercase tracking-widest border-b-2 border-[#00B140] py-1" href="#">Painel</a>
                    <a className="text-[#4A5568] dark:text-slate-300 text-[11px] font-black uppercase tracking-widest hover:text-[#00B140] transition-colors" href="#">Configurações</a>
                </nav>

                <div className="w-px h-8 bg-slate-100 dark:bg-slate-800 hidden xl:block" />

                <div className="flex items-center gap-5">
                    {/* Botão de Notificações */}
                    <div 
                        onClick={onToggleNotifications}
                        className="h-11 w-11 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-300 border border-slate-100 dark:border-slate-700 shadow-sm hover:border-[#00B140]/30 transition-all cursor-pointer relative group"
                    >
                        <Bell size={20} className="group-hover:text-[#00B140] transition-colors" />
                        {notificationCount > 0 && (
                            <span className="absolute -top-1 -right-1 size-5 bg-[#00B140] text-white text-[10px] font-black flex items-center justify-center rounded-full border-2 border-white dark:border-slate-900 shadow-md">
                                {notificationCount}
                            </span>
                        )}
                    </div>

                    <div className="hidden md:flex flex-col items-end">
                        <span className="text-sm font-black text-[#1A202C] dark:text-white leading-none">{username}</span>
                        <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest mt-1.5 flex items-center gap-1.5">
                            <div className="size-1 bg-green-500 rounded-full" />
                            Acesso Gestor
                        </span>
                    </div>
                    <div className="h-11 w-11 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-300 border border-slate-100 dark:border-slate-700 shadow-sm hover:border-[#00B140]/30 transition-all cursor-pointer overflow-hidden">
                        <User size={22} />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default MasterHeader;
