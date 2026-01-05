import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumbs = ({ items = [] }) => {
    // Items: [{ label: 'League', href: '#' }, { label: 'Teams', href: '#' }, ...]

    return (
        <nav className="flex" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-2">
                <li className="inline-flex items-center">
                    <a href="#" className="inline-flex items-center text-xs font-medium text-text-muted hover:text-text-primary transition-colors">
                        <Home className="w-3 h-3 mr-1" />
                        Home
                    </a>
                </li>
                {items.map((item, index) => (
                    <li key={index}>
                        <div className="flex items-center">
                            <ChevronRight className="w-3 h-3 text-slate-600 mx-1" />
                            <a
                                href={item.href || '#'}
                                className={`text-xs font-medium transition-colors ${index === items.length - 1
                                        ? 'text-text-primary pointer-events-none'
                                        : 'text-text-muted hover:text-text-primary'
                                    }`}
                            >
                                {item.label}
                            </a>
                        </div>
                    </li>
                ))}
            </ol>
        </nav>
    );
};

export default Breadcrumbs;
