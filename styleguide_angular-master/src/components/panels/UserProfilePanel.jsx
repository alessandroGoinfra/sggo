import React, { useRef } from 'react';
import * as LucideIcons from 'lucide-react';

const UserProfilePanel = ({ username, profilePic, onUpdateProfilePic, onClose }) => {
    const initials = username.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            if (onUpdateProfilePic) {
                onUpdateProfilePic(event.target.result);
            }
        };
        reader.readAsDataURL(file);
    };

    const fields = [
        { label: 'Nome Completo', value: username, icon: 'User' },
        { label: 'Cargo', value: 'Servidor(a) / Colaborador(a)', icon: 'Briefcase' },
        { label: 'Órgão', value: 'GOINFRA – Agência Goiana de Infraestrutura e Transportes', icon: 'Landmark' },
        { label: 'Unidade', value: 'Goiânia – GO', icon: 'Network' },
        { label: 'E-mail institucional', value: username.toLowerCase().replace(' ', '.') + '@goinfra.go.gov.br', icon: 'Mail' },
        { label: 'Telefone', value: '(62) 3265-4000', icon: 'Phone' },
    ];

    return (
        <div className="flex flex-col h-full">
            {/* Hero */}
            <div className="bg-gradient-to-br from-brand-primary-dark via-brand-primary to-brand-primary-light p-10 text-white shrink-0">
                <div className="flex items-center gap-6">
                    <div
                        className="group relative size-20 rounded-2xl bg-gradient-to-br from-brand-secondary to-amber-400 flex items-center justify-center text-white text-2xl font-black shadow-xl overflow-hidden cursor-pointer active:scale-95 transition-all"
                        onClick={() => fileInputRef.current?.click()}
                        title="Mudar foto de perfil"
                    >
                        {profilePic ? (
                            <img src={profilePic} alt={username} className="w-full h-full object-cover" />
                        ) : (
                            initials
                        )}

                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all flex flex-col items-center justify-center gap-1">
                            <LucideIcons.Camera size={20} />
                            <span className="text-[8px] font-black uppercase tracking-tighter">Mudar Foto</span>
                        </div>

                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                    </div>
                    <div>
                        <p className="text-white/60 text-[10px] uppercase tracking-widest font-bold mb-1">Perfil do Servidor</p>
                        <h2 className="text-2xl font-black leading-tight">{username}</h2>
                        <div className="flex items-center gap-2 mt-2">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                            <span className="text-white/70 text-xs font-medium">Ativo</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Fields */}
            <div className="flex-1 overflow-y-auto p-8 space-y-4 bg-slate-50">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">Informações Institucionais</p>
                {fields.map((f, i) => {
                    const Icon = LucideIcons[f.icon];
                    return (
                        <div key={i} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-start gap-4">
                            <div className="p-2.5 bg-brand-primary/5 rounded-xl text-brand-primary shrink-0">
                                {Icon && <Icon size={18} />}
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">{f.label}</p>
                                <p className="text-slate-800 font-semibold text-sm">{f.value}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default UserProfilePanel;
