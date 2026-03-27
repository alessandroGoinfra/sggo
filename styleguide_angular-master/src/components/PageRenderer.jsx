import React, { useState } from 'react';
import AdminCard from './AdminCard';
import IntranetTemplate from './IntranetTemplate';
import * as LucideIcons from 'lucide-react';

const CarouselBlock = ({ items }) => {
    const [current, setCurrent] = useState(0);

    if (!items || items.length === 0) return null;

    const prev = () => setCurrent(c => c === 0 ? items.length - 1 : c - 1);
    const next = () => setCurrent(c => c === items.length - 1 ? 0 : c + 1);

    return (
        <div className="my-8 relative group rounded-2xl overflow-hidden shadow-lg bg-slate-100 dark:bg-slate-800 aspect-video">
            <div className="absolute inset-0 flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${current * 100}%)` }}>
                {items.map((item, i) => (
                    <div key={i} className="min-w-full h-full relative">
                        {item.url ? <img src={item.url} alt={item.caption || 'Slide'} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-slate-200 dark:bg-slate-700"></div>}
                        {(item.title || item.summary || item.caption) && (
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pb-20 px-6 pt-32 flex flex-col items-center justify-end">
                                {item.title && <h3 className="text-white text-xl md:text-2xl font-black mb-2 drop-shadow-lg text-center">{item.title}</h3>}
                                {(item.summary || item.caption) && <p className="text-white/90 text-sm md:text-base font-medium drop-shadow-md text-center max-w-3xl">{item.summary || item.caption}</p>}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {items.length > 1 && (
                <>
                    <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all">
                        <LucideIcons.ChevronLeft size={24} />
                    </button>
                    <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all">
                        <LucideIcons.ChevronRight size={24} />
                    </button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                        {items.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrent(i)}
                                className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'}`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

/**
 * PageRenderer Component
 * Dynamically renders a page based on a JSON structure from the CMS.
 * Maps block types to Design System atomic components.
 */
const PageRenderer = ({ data, navItems, standalone = false }) => {
    if (!data || !data.blocks) return null;

    const OrganogramCard = ({ node, isSmall = false }) => {
        const s = node.type === 'root'
            ? { wrap: 'bg-amber-400 border-amber-500 shadow-amber-200/50', text: 'text-amber-950', sub: 'text-amber-900/70', badge: 'bg-amber-500 text-amber-950' }
            : node.type === 'assessoria'
                ? { wrap: 'bg-slate-700 border-slate-600 shadow-slate-300/20', text: 'text-white', sub: 'text-slate-400', badge: 'bg-slate-600 text-slate-300' }
                : { wrap: 'bg-[#003057] border-[#002040] shadow-blue-900/20', text: 'text-white', sub: 'text-blue-300/70', badge: 'bg-[#002040] text-blue-200' };

        const label = node.type === 'root' ? '⭐ Root' : node.type === 'assessoria' ? '◎ Assessoria' : '● Normal';

        return (
            <div className={`rounded-xl border shadow-md transition-all ${s.wrap} ${isSmall ? 'w-40' : 'w-52'}`}>
                <div className={`p-3 ${isSmall ? 'p-3' : 'p-4'}`}>
                    <span className={`text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${s.badge} mb-2 inline-block`}>
                        {label}
                    </span>
                    <p className={`font-bold leading-tight ${isSmall ? 'text-xs' : 'text-sm'} ${s.text}`}>
                        {node.name || '—'}
                    </p>
                    {node.role && (
                        <p className={`text-[10px] mt-1 leading-snug ${s.sub}`}>
                            {node.role}
                        </p>
                    )}
                </div>
            </div>
        );
    };

    const renderBlock = (block, index) => {
        switch (block.type) {
            case 'header':
                const Tag = `h${block.data.level || 1}`;
                return (
                    <div key={index} className="relative pt-1 pb-1 mb-4">
                        <Tag className={`font-bold text-slate-900 dark:text-white tracking-tight leading-tight ${block.data.level === 1 ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'}`}>
                            {block.data.text}
                        </Tag>
                        <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-brand-primary rounded-full" />
                    </div>
                );
            case 'paragraph':
                return (
                    <p key={index} className="text-base leading-relaxed text-slate-600 dark:text-slate-400 font-normal tracking-normal mb-6">
                        {block.data.text}
                    </p>
                );
            case 'rich-text':
                return (
                    <div key={index} className="prose-premium prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 font-normal leading-relaxed" dangerouslySetInnerHTML={{ __html: block.data.html }} />
                );
            case 'columns':
                const colCount = block.data.columns?.length || 2;
                return (
                    <div key={index} className={`grid gap-8 my-8 ${colCount === 3 ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'}`}>
                        {block.data.columns.map((col, cIdx) => (
                            <div key={cIdx} className="space-y-4">
                                {col.map((subBlock, sbIdx) => renderBlock(subBlock, `${index}-${cIdx}-${sbIdx}`))}
                            </div>
                        ))}
                    </div>
                );
            case 'organogram':
                const levels = block.data?.levels || [];
                return (
                    <div key={index} className="py-20 w-full max-w-6xl mx-auto border-y border-slate-50 dark:border-slate-800">
                        <div className="flex flex-col items-center gap-0">
                            {levels.map((level, levelIdx) => {
                                const cards = level.cards || [];
                                if (cards.length === 0) return null;

                                const rootCards = cards.filter(c => c.type === 'root');
                                const normalCards = cards.filter(c => c.type === 'normal' || c.type === 'none');
                                const assessoriaCards = cards.filter(c => c.type === 'assessoria');

                                return (
                                    <React.Fragment key={levelIdx}>
                                        {levelIdx > 0 && (
                                            <div className="flex justify-center">
                                                <svg width="3" height="48" className="overflow-visible">
                                                    <line x1="1.5" y1="0" x2="1.5" y2="40" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="5,4" />
                                                    <polygon points="-5,36 8,36 1.5,44" fill="#CBD5E1" />
                                                </svg>
                                            </div>
                                        )}
                                        <div className="relative flex items-center justify-center w-full gap-4">
                                            <div className="flex flex-wrap justify-center items-center gap-4">
                                                {[...rootCards, ...assessoriaCards, ...normalCards].map((node, i) => (
                                                    <OrganogramCard key={i} node={node} isSmall={levelIdx > 0} />
                                                ))}
                                            </div>
                                        </div>
                                    </React.Fragment>
                                );
                            })}
                        </div>
                    </div>
                );
            case 'list':
                return (
                    <ul key={index} className="list-disc pl-5 space-y-1 mb-6 text-sm text-slate-600 dark:text-slate-400">
                        {(block.data.items || []).map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ul>
                );
            case 'image':
                return (
                    <figure key={index} className="my-6">
                        <div className="bg-white dark:bg-slate-800 p-1 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
                            <img src={block.data.url} alt={block.data.caption} className="w-full h-auto rounded-lg" />
                        </div>
                        {block.data.caption && (
                            <figcaption className="text-center text-[10px] font-bold text-slate-400 mt-2 tracking-widest uppercase">
                                {block.data.caption}
                            </figcaption>
                        )}
                    </figure>
                );
            case 'carousel':
                return <CarouselBlock key={index} items={block.data.items} />;
            case 'video':
                const isExternal = block.data.url?.includes('youtube.com') || block.data.url?.includes('vimeo.com') || block.data.url?.includes('youtu.be');
                return (
                    <div key={index} className="my-6 rounded-2xl overflow-hidden shadow-lg aspect-video bg-black">
                        {isExternal ? (
                            <iframe
                                src={block.data.url.replace('watch?v=', 'embed/')}
                                className="w-full h-full"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        ) : (
                            <video src={block.data.url} controls className="w-full h-full" />
                        )}
                    </div>
                );
            case 'table':
                return (
                    <div key={index} className="my-6 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm bg-white dark:bg-slate-800">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-slate-50/50 dark:bg-slate-900/50">
                                <tr>
                                    {(block.data.headers || []).map((h, i) => (
                                        <th key={i} className="px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100 dark:border-slate-700">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 dark:divide-slate-700">
                                {(block.data.rows || []).map((row, i) => (
                                    <tr key={i} className="group hover:bg-slate-50/50 dark:hover:bg-slate-900/50 transition-colors">
                                        {row.map((cell, j) => (
                                            <td key={j} className="px-6 py-3 text-sm text-slate-600 dark:text-slate-400 transition-colors">{cell}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );
            case 'card':
                const Icon = LucideIcons[block.icon] || LucideIcons.HelpCircle;
                return (
                    <div key={index} className="my-6">
                        <AdminCard
                            title={block.title}
                            value={block.value}
                            icon={Icon}
                            badge={block.badge}
                            description={block.description}
                        />
                    </div>
                );
            default:
                return null;
        }
    };

    const content = (
        <div className="space-y-6 pb-16">
            {data.blocks.map((block, index) => renderBlock(block, index))}
        </div>
    );

    if (standalone) return content;

    return (
        <IntranetTemplate
            title={data.title}
            description={data.description}
            sector={data.category_name || "Geral"}
            navItems={navItems}
            activeNavId="_"
        >
            {content}
        </IntranetTemplate>
    );
};

export default PageRenderer;
