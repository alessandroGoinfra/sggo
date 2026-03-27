import React from 'react';

/**
 * AdminCard Component (Stats Version)
 * Used to display key metrics and statistics in the dashboard.
 */
const AdminCard = ({ title, value, icon: Icon, badge, description }) => {
    return (
        <div className="flex flex-col p-6 bg-white border border-neutral-300 rounded-lg shadow-sm hover:shadow-premium transition-shadow">
            <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 bg-[#FDF2F4] text-brand-primary rounded-lg">
                    {Icon && <Icon size={24} />}
                </div>
                {badge && (
                    <span className="text-[10px] font-black uppercase bg-neutral-100 text-text-secondary px-2 py-1 rounded">
                        {badge}
                    </span>
                )}
            </div>
            <h3 className="text-2xl font-bold text-text-primary mb-1">{value}</h3>
            <p className="text-sm font-bold text-text-primary mb-1">{title}</p>
            <p className="text-xs text-text-secondary">{description}</p>
        </div>
    );
};

export default AdminCard;
