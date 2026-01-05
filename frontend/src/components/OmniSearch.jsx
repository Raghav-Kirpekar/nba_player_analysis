import React, { useState, useEffect, useRef } from 'react';
import { Search, Command, Clock, User, Shield, Calendar } from 'lucide-react';

const OmniSearch = ({ onSelect }) => {
    const [query, setQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const inputRef = useRef(null);

    // Mock data for demonstration
    const recentSearches = [
        { id: 1, type: 'player', name: 'Jayson Tatum', subtext: 'BOS • Forward' },
        { id: 2, type: 'team', name: 'Golden State Warriors', subtext: 'Western Conference' },
    ];

    const results = [
        { id: 3, type: 'player', name: 'LeBron James', subtext: 'LAL • Forward' },
        { id: 4, type: 'player', name: 'Stephen Curry', subtext: 'GSW • Guard' },
        { id: 5, type: 'team', name: 'Boston Celtics', subtext: 'Eastern Conference' },
    ];

    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                inputRef.current?.focus();
                setIsOpen(true);
            }
            if (e.key === 'Escape') {
                setIsOpen(false);
                inputRef.current?.blur();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const getIcon = (type) => {
        switch (type) {
            case 'player': return <User className="w-4 h-4 text-text-secondary" />;
            case 'team': return <Shield className="w-4 h-4 text-text-secondary" />;
            case 'game': return <Calendar className="w-4 h-4 text-text-secondary" />;
            default: return <Search className="w-4 h-4 text-text-secondary" />;
        }
    };

    return (
        <div className="relative w-full max-w-md">
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-text-muted group-focus-within:text-brand-primary transition-colors duration-200" />
                </div>
                <input
                    ref={inputRef}
                    type="text"
                    className="block w-full pl-10 pr-12 py-2.5 bg-bg-surface border border-slate-700 rounded-lg 
                     text-text-primary placeholder-text-muted focus:outline-none focus:border-brand-primary 
                     focus:ring-1 focus:ring-brand-primary transition-all duration-200 sm:text-sm"
                    placeholder="Search players, teams, games..."
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setIsOpen(true);
                    }}
                    onFocus={() => setIsOpen(true)}
                    onBlur={() => setTimeout(() => setIsOpen(false), 200)}
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <kbd className="hidden sm:inline-flex items-center h-5 px-1.5 border border-slate-700 rounded 
                          font-mono text-[10px] font-medium text-text-muted bg-bg-base">
                        <span className="text-xs">⌘</span>K
                    </kbd>
                </div>
            </div>

            {isOpen && (
                <div className="absolute z-50 mt-2 w-full bg-bg-surface rounded-xl shadow-2xl border border-slate-700 overflow-hidden ring-1 ring-black ring-opacity-5">
                    {query === '' ? (
                        <div className="py-2">
                            <div className="px-4 py-2 text-xs font-semibold text-text-muted uppercase tracking-wider">
                                Recent Searches
                            </div>
                            {recentSearches.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        onSelect && onSelect(item);
                                        setIsOpen(false);
                                    }}
                                    className="w-full text-left px-4 py-3 flex items-center hover:bg-bg-surface-hover transition-colors duration-150 group"
                                >
                                    <Clock className="w-4 h-4 text-text-muted mr-3 group-hover:text-text-secondary" />
                                    <div>
                                        <div className="text-sm font-medium text-text-primary">{item.name}</div>
                                        <div className="text-xs text-text-secondary">{item.subtext}</div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="py-2">
                            <div className="px-4 py-2 text-xs font-semibold text-text-muted uppercase tracking-wider">
                                Results
                            </div>
                            {results.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        onSelect && onSelect(item);
                                        setIsOpen(false);
                                        setQuery('');
                                    }}
                                    className="w-full text-left px-4 py-3 flex items-center hover:bg-bg-surface-hover transition-colors duration-150"
                                >
                                    <div className="mr-3 p-1.5 bg-bg-base rounded-full border border-slate-700">
                                        {getIcon(item.type)}
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-text-primary">{item.name}</div>
                                        <div className="text-xs text-text-secondary">{item.subtext}</div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default OmniSearch;
