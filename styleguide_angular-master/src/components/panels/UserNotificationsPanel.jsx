import React from 'react';
import * as LucideIcons from 'lucide-react';

const NOTIFS = [
    { id: 0, type: 'warning', icon: 'ClipboardList', title: 'Solicitação de Preenchimento', desc: 'Sua participação é fundamental! Por favor, preencha o formulário de feedback para que possamos indicar novas trilhas de cursos personalizadas para você.', time: 'Agora', unread: true },
    { id: 1, type: 'info', icon: 'FileText', title: 'Nova página publicada', desc: 'A página "Humanograma CGTI" foi publicada no setor CGTI.', time: '10 min atrás', unread: true },
    { id: 2, type: 'success', icon: 'CheckCircle', title: 'Conteúdo salvo', desc: 'Suas alterações no menu de navegação foram salvas com sucesso.', time: '30 min atrás', unread: true },
];

const colors = {
    info: 'bg-blue-50 text-blue-500 border-blue-100',
    success: 'bg-green-50 text-green-500 border-green-100',
    warning: 'bg-amber-50 text-amber-500 border-amber-100',
};

const UserNotificationsPanel = ({ onClose }) => {
    const [notifs, setNotifs] = React.useState(NOTIFS);
    const unreadCount = notifs.filter(n => n.unread).length;

    const markAllRead = () => setNotifs(ns => ns.map(n => ({ ...n, unread: false })));

    return (
        <div className="flex flex-col h-full">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 text-white shrink-0">
                <p className="text-white/50 text-[10px] uppercase tracking-widest font-bold mb-2">Central</p>
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-black">Notificações</h2>
                    {unreadCount > 0 && (
                        <span className="bg-white/20 text-white text-xs font-black px-3 py-1 rounded-full">
                            {unreadCount} novas
                        </span>
                    )}
                </div>
            </div>

            {unreadCount > 0 && (
                <div className="px-8 pt-4 shrink-0">
                    <button onClick={markAllRead} className="text-xs font-bold text-brand-primary hover:underline flex items-center gap-1">
                        <LucideIcons.CheckCheck size={14} /> Marcar todas como lidas
                    </button>
                </div>
            )}

            <div className="flex-1 overflow-y-auto p-8 space-y-3 bg-slate-50">
                {notifs.map(n => {
                    const Icon = LucideIcons[n.icon];
                    return (
                        <div key={n.id} className={`bg-white rounded-2xl border p-5 shadow-sm flex items-start gap-4 transition-opacity ${n.unread ? 'opacity-100' : 'opacity-60'}`}>
                            <div className={`p-3 rounded-xl border shrink-0 ${colors[n.type]}`}>
                                {Icon && <Icon size={18} />}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                    <p className="text-slate-800 font-bold text-sm leading-tight">{n.title}</p>
                                    {n.unread && <div className="size-2 bg-brand-primary rounded-full shrink-0 mt-1" />}
                                </div>
                                <p className="text-slate-500 text-xs mt-1 leading-relaxed">{n.desc}</p>
                                <p className="text-slate-300 text-[10px] mt-2 font-bold uppercase tracking-wide">{n.time}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default UserNotificationsPanel;
