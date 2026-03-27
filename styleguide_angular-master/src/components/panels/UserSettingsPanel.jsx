import React from 'react';
import * as LucideIcons from 'lucide-react';

const Toggle = ({ checked, onChange }) => (
    <button onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${checked ? 'bg-brand-primary' : 'bg-slate-200'}`}>
        <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
);

const UserSettingsPanel = ({ onClose }) => {
    const [settings, setSettings] = React.useState({
        emailNotif: true,
        sysNotif: false,
        darkMode: false,
        compactView: false,
        autoReload: true,
        sound: false,
    });

    const toggle = (key) => setSettings(s => ({ ...s, [key]: !s[key] }));

    const groups = [
        {
            title: 'Notificações',
            icon: 'Bell',
            items: [
                { key: 'emailNotif', label: 'Notificações por e-mail', desc: 'Receba avisos por e-mail institucional' },
                { key: 'sysNotif', label: 'Notificações do sistema', desc: 'Alertas em tempo real no navegador' },
                { key: 'sound', label: 'Sons de notificação', desc: 'Toque sonoro ao receber alertas' },
            ]
        },
        {
            title: 'Aparência',
            icon: 'Monitor',
            items: [
                { key: 'darkMode', label: 'Modo escuro', desc: 'Interface com tema de alto contraste' },
                { key: 'compactView', label: 'Visualização compacta', desc: 'Reduz espaçamento entre elementos' },
            ]
        },
        {
            title: 'Sistema',
            icon: 'Settings',
            items: [
                { key: 'autoReload', label: 'Atualização automática', desc: 'Recarrega o conteúdo periodicamente' },
            ]
        },
    ];

    return (
        <div className="flex flex-col h-full">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 text-white shrink-0">
                <p className="text-white/50 text-[10px] uppercase tracking-widest font-bold mb-2">Painel</p>
                <h2 className="text-2xl font-black">Configurações</h2>
                <p className="text-white/50 text-sm mt-1">Personalize sua experiência na intranet</p>
            </div>
            <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50">
                {groups.map((group) => {
                    const Icon = LucideIcons[group.icon];
                    return (
                        <div key={group.title}>
                            <div className="flex items-center gap-2 mb-3">
                                {Icon && <Icon size={14} className="text-brand-primary" />}
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{group.title}</p>
                            </div>
                            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-50">
                                {group.items.map(item => (
                                    <div key={item.key} className="flex items-center justify-between p-5 gap-4">
                                        <div>
                                            <p className="text-slate-800 font-semibold text-sm">{item.label}</p>
                                            <p className="text-slate-400 text-xs mt-0.5">{item.desc}</p>
                                        </div>
                                        <Toggle checked={settings[item.key]} onChange={() => toggle(item.key)} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default UserSettingsPanel;
