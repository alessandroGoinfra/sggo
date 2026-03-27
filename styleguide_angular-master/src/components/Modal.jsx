import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Modal Component
 * Accessible modal dialog with focus trap (implicit) and Framer Motion animations.
 */
const Modal = ({ isOpen, onClose, title, children, onConfirm, size = 'md' }) => {
    const sizeClasses = {
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-2xl',
        xl: 'max-w-5xl',
        full: 'max-w-[95vw] h-[90vh]'
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    {/* Modal Content */}
                    <div className="fixed inset-0 flex items-center justify-center z-[70] p-4">
                        <motion.div
                            className={`bg-white rounded-2xl shadow-premium overflow-hidden flex flex-col ${sizeClasses[size] || sizeClasses.md}`}
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 30 }}
                        >
                            <div className="px-8 py-6 border-b border-neutral-200 flex justify-between items-center">
                                <h3 className="text-xl font-black text-slate-900 tracking-tight">{title}</h3>
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-slate-100 rounded-full transition-all active:scale-90"
                                    aria-label="Fechar"
                                >
                                    <X size={20} className="text-slate-400" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-0 master-sidebar-scroll">
                                {children}
                            </div>

                            <div className="px-8 py-4 bg-slate-50 border-t border-neutral-200 flex justify-end gap-3">
                                <button
                                    onClick={onClose}
                                    className="px-5 py-2.5 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors"
                                >
                                    {onConfirm ? 'Cancelar' : 'Fechar Visualização'}
                                </button>
                                {onConfirm && (
                                    <button
                                        onClick={onConfirm}
                                        className="px-6 py-2.5 text-sm font-bold text-white bg-brand-primary hover:bg-brand-primary-dark rounded-xl shadow-md transition-all active:scale-95"
                                    >
                                        Confirmar Ação
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
};

export default Modal;
