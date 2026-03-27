import React from 'react';
import * as LucideIcons from 'lucide-react';

const FAQ = [
    { q: 'Como publicar uma página no CMS?', a: 'Acesse o CMS pelo admin, selecione o setor, clique em "Criar Nova Página", preencha o conteúdo e selecione o status "Publicado" ao salvar.' },
    { q: 'Como configurar o menu lateral de um setor?', a: 'Em Setores, clique em "Configurar Menu" no card do setor desejado, adicione os atalhos e clique em "Salvar Alterações".' },
    { q: 'Esqueci minha senha. O que faço?', a: 'Entre em contato com o suporte institucional pelo telefone (62) 3265-4000 ou pelo canal Fale conosco em goinfra.go.gov.br.' },
    { q: 'Como adicionar um novo usuário ao setor?', a: 'Somente gestores podem adicionar usuários. Acesse Configurações > Usuários e utilize a função "Convidar Usuário".' },
];

const UserSupportPanel = ({ onClose }) => {
    const [openFaq, setOpenFaq] = React.useState(null);

    return (
        <div className="flex flex-col h-full">
            <div className="bg-gradient-to-br from-violet-600 to-purple-800 p-8 text-white shrink-0">
                <p className="text-white/50 text-[10px] uppercase tracking-widest font-bold mb-2">Central de</p>
                <h2 className="text-2xl font-black">Ajuda & Suporte</h2>
                <p className="text-white/60 text-sm mt-1">Encontre respostas ou entre em contato</p>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50">
                {/* Contact cards */}
                <div className="grid grid-cols-2 gap-4">
                    {[
                        { icon: 'Phone', label: 'Telefone', value: '(62) 3265-4000', color: 'text-green-600 bg-green-50 border-green-100' },
                        { icon: 'Mail', label: 'Site', value: 'goinfra.go.gov.br', color: 'text-blue-600 bg-blue-50 border-blue-100' },
                    ].map(c => {
                        const Icon = LucideIcons[c.icon];
                        return (
                            <div key={c.label} className={`rounded-2xl border p-4 flex flex-col items-center gap-2 text-center ${c.color}`}>
                                {Icon && <Icon size={22} />}
                                <p className="text-[10px] font-black uppercase tracking-widest opacity-60">{c.label}</p>
                                <p className="text-sm font-bold break-all">{c.value}</p>
                            </div>
                        );
                    })}
                </div>

                {/* Hours */}
                <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-amber-50 rounded-xl border border-amber-100 text-amber-500 shrink-0">
                        <LucideIcons.Clock size={18} />
                    </div>
                    <div>
                        <p className="text-slate-800 font-bold text-sm">Horário de Atendimento</p>
                        <p className="text-slate-500 text-xs mt-0.5">Segunda a Sexta, das 08h às 20h (exceto feriados nacionais)</p>
                    </div>
                </div>

                {/* FAQ */}
                <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Perguntas Frequentes</p>
                    <div className="space-y-3">
                        {FAQ.map((item, i) => (
                            <div key={i} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex items-center justify-between p-5 text-left gap-4"
                                >
                                    <p className="text-slate-800 font-semibold text-sm">{item.q}</p>
                                    <LucideIcons.ChevronDown
                                        size={16}
                                        className={`text-slate-400 shrink-0 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`}
                                    />
                                </button>
                                {openFaq === i && (
                                    <div className="px-5 pb-5">
                                        <p className="text-slate-500 text-sm leading-relaxed border-t border-slate-50 pt-4">{item.a}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserSupportPanel;
