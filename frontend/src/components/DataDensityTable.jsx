import React, { useState, useMemo } from 'react';
import {
    useReactTable,
    getCoreRowModel,
    getSortedRowModel,
    flexRender,
    createColumnHelper,
} from '@tanstack/react-table';
import { ChevronUp, ChevronDown, Play, Maximize2 } from 'lucide-react';
import clsx from 'clsx';

const DataDensityTable = ({ data = [] }) => {
    const [sorting, setSorting] = useState([]);

    // Mock data if none provided
    const tableData = useMemo(() => data.length > 0 ? data : [
        { id: 1, date: '2023-10-25', opponent: 'NYK', result: 'W', pts: 34, reb: 11, ast: 4, fg_pct: 0.612, plus_minus: 12 },
        { id: 2, date: '2023-10-27', opponent: 'MIA', result: 'W', pts: 22, reb: 8, ast: 5, fg_pct: 0.450, plus_minus: 4 },
        { id: 3, date: '2023-10-30', opponent: 'WAS', result: 'W', pts: 33, reb: 6, ast: 3, fg_pct: 0.720, plus_minus: 25 },
        { id: 4, date: '2023-11-01', opponent: 'IND', result: 'W', pts: 30, reb: 12, ast: 4, fg_pct: 0.580, plus_minus: 18 },
        { id: 5, date: '2023-11-04', opponent: 'BKN', result: 'W', pts: 32, reb: 11, ast: 1, fg_pct: 0.500, plus_minus: 9 },
        { id: 6, date: '2023-11-06', opponent: 'MIN', result: 'L', pts: 32, reb: 5, ast: 2, fg_pct: 0.410, plus_minus: -5 },
        { id: 7, date: '2023-11-08', opponent: 'PHI', result: 'L', pts: 16, reb: 15, ast: 6, fg_pct: 0.380, plus_minus: -8 },
        { id: 8, date: '2023-11-10', opponent: 'BKN', result: 'W', pts: 23, reb: 10, ast: 3, fg_pct: 0.440, plus_minus: 14 },
        { id: 9, date: '2023-11-11', opponent: 'TOR', result: 'W', pts: 27, reb: 8, ast: 4, fg_pct: 0.550, plus_minus: 19 },
        { id: 10, date: '2023-11-13', opponent: 'NYK', result: 'W', pts: 35, reb: 6, ast: 7, fg_pct: 0.590, plus_minus: 11 },
    ], [data]);

    const columnHelper = createColumnHelper();

    const columns = useMemo(() => [
        columnHelper.accessor('date', {
            header: 'Date',
            cell: info => <span className="text-text-secondary font-mono text-xs">{info.getValue()}</span>,
        }),
        columnHelper.accessor('opponent', {
            header: 'Opp',
            cell: info => <span className="font-bold text-text-primary">{info.getValue()}</span>,
        }),
        columnHelper.accessor('result', {
            header: 'W/L',
            cell: info => {
                const val = info.getValue();
                return (
                    <span className={clsx(
                        "px-2 py-0.5 rounded text-[10px] font-bold",
                        val === 'W' ? "bg-emerald-900/30 text-emerald-400" : "bg-red-900/30 text-red-400"
                    )}>
                        {val}
                    </span>
                );
            },
        }),
        columnHelper.accessor('pts', {
            header: 'PTS',
            cell: info => {
                const val = info.getValue();
                // Heatmap logic: 30+ is high (green), <20 is low (transparent/red)
                const intensity = Math.max(0, Math.min(1, (val - 15) / 20)); // Normalize 15-35 to 0-1
                const bgStyle = val >= 30 ? `rgba(74, 222, 128, ${intensity * 0.2})` : 'transparent';
                return (
                    <div className="w-full h-full flex items-center justify-end pr-4" style={{ backgroundColor: bgStyle }}>
                        <span className={clsx("font-mono font-medium", val >= 30 ? "text-data-good" : "text-text-primary")}>
                            {val}
                        </span>
                    </div>
                );
            },
            meta: { isNumeric: true },
        }),
        columnHelper.accessor('reb', {
            header: 'REB',
            cell: info => <div className="text-right pr-4 font-mono text-text-primary">{info.getValue()}</div>,
            meta: { isNumeric: true },
        }),
        columnHelper.accessor('ast', {
            header: 'AST',
            cell: info => <div className="text-right pr-4 font-mono text-text-primary">{info.getValue()}</div>,
            meta: { isNumeric: true },
        }),
        columnHelper.accessor('fg_pct', {
            header: 'FG%',
            cell: info => {
                const val = info.getValue();
                return (
                    <div className="text-right pr-4 font-mono text-text-primary">
                        {(val * 100).toFixed(1)}%
                    </div>
                );
            },
            meta: { isNumeric: true },
        }),
        columnHelper.accessor('plus_minus', {
            header: '+/-',
            cell: info => {
                const val = info.getValue();
                return (
                    <div className={clsx(
                        "text-right pr-4 font-mono",
                        val > 0 ? "text-data-good" : val < 0 ? "text-data-bad" : "text-text-muted"
                    )}>
                        {val > 0 ? '+' : ''}{val}
                    </div>
                );
            },
            meta: { isNumeric: true },
        }),
        columnHelper.display({
            id: 'actions',
            header: '',
            cell: () => (
                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1 hover:bg-bg-surface-hover rounded text-brand-primary">
                        <Play className="w-3 h-3" />
                    </button>
                    <button className="p-1 hover:bg-bg-surface-hover rounded text-text-secondary">
                        <Maximize2 className="w-3 h-3" />
                    </button>
                </div>
            ),
        }),
    ], [columnHelper]);

    const table = useReactTable({
        data: tableData,
        columns,
        state: {
            sorting,
        },
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
    });

    return (
        <div className="w-full overflow-hidden rounded-xl border border-slate-800 bg-bg-surface">
            <div className="overflow-x-auto max-h-[400px]">
                <table className="w-full text-sm text-left border-collapse">
                    <thead className="text-xs text-text-secondary uppercase bg-bg-surface border-b border-slate-800 sticky top-0 z-10">
                        {table.getHeaderGroups().map(headerGroup => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map(header => (
                                    <th
                                        key={header.id}
                                        className={clsx(
                                            "px-4 py-3 font-medium select-none cursor-pointer hover:text-text-primary transition-colors",
                                            header.column.columnDef.meta?.isNumeric && "text-right"
                                        )}
                                        onClick={header.column.getToggleSortingHandler()}
                                    >
                                        <div className={clsx("flex items-center gap-1", header.column.columnDef.meta?.isNumeric && "justify-end")}>
                                            {flexRender(header.column.columnDef.header, header.getContext())}
                                            {{
                                                asc: <ChevronUp className="w-3 h-3" />,
                                                desc: <ChevronDown className="w-3 h-3" />,
                                            }[header.column.getIsSorted()] ?? null}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {table.getRowModel().rows.map(row => (
                            <tr
                                key={row.id}
                                className="group hover:bg-bg-surface-hover transition-colors even:bg-bg-base/30"
                            >
                                {row.getVisibleCells().map(cell => (
                                    <td key={cell.id} className="px-0 py-2 first:pl-4 last:pr-4">
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DataDensityTable;
