import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { hexbin } from 'd3-hexbin';

const ShotChart = ({ shots = [] }) => {
    const svgRef = useRef(null);
    const [filter, setFilter] = useState('all'); // all, make, miss

    // Mock data generation if no shots provided
    const data = shots.length > 0 ? shots : Array.from({ length: 500 }, () => ({
        x: Math.random() * 50 - 25, // -25 to 25 (width 50ft)
        y: Math.random() * 40,      // 0 to 40 (half court length ~47ft)
        made: Math.random() > 0.5,
    }));

    useEffect(() => {
        if (!svgRef.current) return;

        const width = 500;
        const height = 470;
        // const margin = { top: 20, right: 20, bottom: 20, left: 20 };

        // Clear previous
        d3.select(svgRef.current).selectAll("*").remove();

        const svg = d3.select(svgRef.current)
            .attr("viewBox", `0 0 ${width} ${height}`)
            .append("g")
            .attr("transform", `translate(${width / 2}, ${height - 470}) scale(10)`); // Scale to fit 50x47 ft into 500x470px

        // --- Draw Court (Simplified) ---
        const courtColor = "#475569"; // text-muted
        // const courtWidth = 50;
        // const courtHeight = 47;

        // Hoop
        svg.append("circle")
            .attr("cx", 0)
            .attr("cy", 5.25)
            .attr("r", 0.75)
            .attr("fill", "none")
            .attr("stroke", courtColor)
            .attr("stroke-width", 0.1);

        // Backboard
        svg.append("line")
            .attr("x1", -3)
            .attr("y1", 4)
            .attr("x2", 3)
            .attr("y2", 4)
            .attr("stroke", courtColor)
            .attr("stroke-width", 0.1);

        // Paint
        svg.append("rect")
            .attr("x", -8)
            .attr("y", 0)
            .attr("width", 16)
            .attr("height", 19)
            .attr("fill", "none")
            .attr("stroke", courtColor)
            .attr("stroke-width", 0.1);

        // 3-point line (approximate)
        const threePointRadius = 23.75;
        const threePointSide = 14; // Distance from baseline where arc starts

        const arcPath = d3.path();
        arcPath.moveTo(-22, 0);
        arcPath.lineTo(-22, threePointSide);
        // arc(x, y, radius, startAngle, endAngle)
        // Angles in radians. 0 is right (3 o'clock). -PI/2 is up (12 o'clock).
        // We need arc from left side to right side.
        // Calculate angles for the arc part
        // This is a simplified 3pt line for demo
        arcPath.arc(0, 5.25, threePointRadius, Math.PI - 0.38, 0 + 0.38, true);
        // Note: The real NBA 3pt line is complex. This is a placeholder.
        // Better to use a pre-defined SVG path for the court.

        // Using a simpler arc for visual context
        svg.append("path")
            .attr("d", `M -22 0 L -22 14 A 23.75 23.75 0 0 1 22 14 L 22 0`)
            .attr("fill", "none")
            .attr("stroke", courtColor)
            .attr("stroke-width", 0.1);


        // --- Hexbin Data ---
        const filteredData = filter === 'all' ? data : data.filter(d => filter === 'make' ? d.made : !d.made);

        // X scale: -25 to 25 -> mapped to SVG coordinates
        // Y scale: 0 to 47 -> mapped to SVG coordinates
        // Actually, we already set a transform scale(10) and translate.
        // So x=0 is center, y=0 is baseline.
        // We just need to pass raw coordinates to hexbin if we use the same scale.

        // Hexbin generator
        const hexbinGenerator = hexbin()
            .x(d => d.x)
            .y(d => d.y)
            .radius(1.5) // 1.5ft radius
            .extent([[-25, 0], [25, 47]]);

        const bins = hexbinGenerator(filteredData);

        // Color scale based on efficiency (mocked as random for now or calculated)
        // In real app, calculate FG% per bin vs league avg
        const colorScale = d3.scaleSequential(d3.interpolateRdBu)
            .domain([0, 1]); // 0=Cold (Blue), 1=Hot (Red). Invert if needed.

        // Radius scale based on frequency
        const radiusScale = d3.scaleSqrt()
            .domain([0, d3.max(bins, d => d.length)])
            .range([0, 1.4]);

        // Draw Hexagons
        svg.append("g")
            .selectAll("path")
            .data(bins)
            .join("path")
            .attr("d", d => hexbinGenerator.hexagon(radiusScale(d.length)))
            .attr("transform", d => `translate(${d.x},${d.y})`)
            .attr("fill", d => {
                const made = d.filter(s => s.made).length;
                const total = d.length;
                const pct = total > 0 ? made / total : 0;
                return colorScale(pct); // Red is hot (high pct), Blue is cold
            })
            .attr("opacity", 0.8)
            .attr("stroke", "none")
            .on("mouseenter", function () {
                d3.select(this).attr("stroke", "white").attr("stroke-width", 0.2);
                // Show tooltip (implementation omitted for brevity, can use state)
            })
            .on("mouseleave", function () {
                d3.select(this).attr("stroke", "none");
            });

    }, [data, filter]);

    return (
        <div className="bg-bg-surface border border-slate-800 rounded-xl p-6">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-text-primary">Shot Chart</h3>
                <div className="flex bg-bg-base rounded-lg p-1 border border-slate-700">
                    {['all', 'make', 'miss'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-3 py-1 text-xs font-medium rounded-md capitalize transition-colors ${filter === f
                                ? 'bg-brand-primary text-white shadow-sm'
                                : 'text-text-muted hover:text-text-primary'
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="relative w-full aspect-[50/47] max-w-md mx-auto">
                <svg ref={svgRef} className="w-full h-full overflow-visible" />
            </div>

            <div className="flex justify-center gap-6 mt-4 text-xs text-text-muted">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>
                    <span>Cold (&lt;40%)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-sm"></div>
                    <span>Hot (&gt;60%)</span>
                </div>
            </div>
        </div>
    );
};

export default ShotChart;
