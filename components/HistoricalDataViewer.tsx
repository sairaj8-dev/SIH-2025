import React, { useState, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { HISTORICAL_SENSOR_DATA } from '../constants';
import { HistoricalSensorReading } from '../types';
import { CalendarIcon } from './IconComponents';

type SensorType = 'Vibration' | 'Acoustic' | 'Visual' | 'Thermal';

const SENSOR_COLORS: Record<SensorType, string> = {
    'Vibration': '#f97316',
    'Acoustic': '#64ffda',
    'Visual': '#eab308',
    'Thermal': '#ef4444'
};

export const HistoricalDataViewer: React.FC = () => {
    const [sensorType, setSensorType] = useState<SensorType>('Vibration');

    const initialStartDate = HISTORICAL_SENSOR_DATA.length > 0 ? HISTORICAL_SENSOR_DATA[0].timestamp.split('T')[0] : '';
    const initialEndDate = HISTORICAL_SENSOR_DATA.length > 0 ? HISTORICAL_SENSOR_DATA[HISTORICAL_SENSOR_DATA.length - 1].timestamp.split('T')[0] : '';

    const [startDate, setStartDate] = useState(initialStartDate);
    const [endDate, setEndDate] = useState(initialEndDate);
    const [minValue, setMinValue] = useState('');
    const [maxValue, setMaxValue] = useState('');
    const [filteredData, setFilteredData] = useState<HistoricalSensorReading[]>([]);

    const containerRef = useRef<HTMLDivElement>(null);
    const svgRef = useRef<SVGSVGElement>(null);
    const tooltipRef = useRef<HTMLDivElement>(null);

    // Effect to reset value filters when switching to 'Visual' sensor
    useEffect(() => {
        if (sensorType === 'Visual') {
            setMinValue('');
            setMaxValue('');
        }
    }, [sensorType]);

    // Main data filtering effect
    useEffect(() => {
        if (!startDate || !endDate) return;
        const start = new Date(startDate).getTime();
        const end = new Date(new Date(endDate).getTime() + 24 * 60 * 60 * 1000).getTime();

        const min = minValue === '' ? -Infinity : parseFloat(minValue);
        const max = maxValue === '' ? Infinity : parseFloat(maxValue);

        const data = HISTORICAL_SENSOR_DATA.filter(d => {
            const timestamp = new Date(d.timestamp).getTime();
            const valueMatch = sensorType === 'Visual' || (d.value >= min && d.value <= max);
            return d.sensorType === sensorType && timestamp >= start && timestamp <= end && valueMatch;
        });
        setFilteredData(data);
    }, [sensorType, startDate, endDate, minValue, maxValue]);

    // D3 chart rendering effect
    useEffect(() => {
        if (!svgRef.current || !containerRef.current || filteredData.length === 0) {
            if (svgRef.current) d3.select(svgRef.current).selectAll("*").remove();
            return;
        }

        const { width } = containerRef.current.getBoundingClientRect();
        const height = 400;
        const margin = { top: 20, right: 30, bottom: 40, left: 50 };

        const svg = d3.select(svgRef.current).attr('width', width).attr('height', height);
        svg.selectAll("*").remove();

        const data = filteredData.map(d => ({ ...d, timestamp: new Date(d.timestamp) }));

        const xScale = d3.scaleTime()
            .domain(d3.extent(data, d => d.timestamp) as [Date, Date])
            .range([margin.left, width - margin.right]);

        const yMax = d3.max(data, d => d.value) as number;
        const yScale = d3.scaleLinear()
            .domain([0, sensorType === 'Visual' ? 1.5 : yMax * 1.2])
            .range([height - margin.bottom, margin.top]);

        const xAxis = g => g.attr("transform", `translate(0,${height - margin.bottom})`).call(d3.axisBottom(xScale).ticks(width / 80).tickSizeOuter(0));
        const yAxis = g => g.attr("transform", `translate(${margin.left},0)`).call(d3.axisLeft(yScale));

        svg.append("g").call(xAxis).call(g => g.selectAll(".tick text, .domain").attr("stroke", "#8892b0"));
        svg.append("g").call(yAxis).call(g => g.selectAll(".tick text, .domain").attr("stroke", "#8892b0"));
        
        svg.append("g").attr("class", "grid").attr("transform", `translate(0,${height-margin.bottom})`).call(d3.axisBottom(xScale).tickSize(-height+margin.top+margin.bottom).tickFormat(() => "")).selectAll("line").attr("stroke", "rgba(100, 255, 218, 0.1)");
        svg.append("g").attr("class", "grid").attr("transform", `translate(${margin.left},0)`).call(d3.axisLeft(yScale).tickSize(-width+margin.left+margin.right).tickFormat(() => "")).selectAll("line").attr("stroke", "rgba(100, 255, 218, 0.1)");

        const tooltip = d3.select(tooltipRef.current);
        const color = SENSOR_COLORS[sensorType];

        if (sensorType === 'Visual') {
            svg.selectAll("anomalies")
                .data(data.filter(d => d.value === 1))
                .enter()
                .append("path")
                .attr("d", d3.symbol().type(d3.symbolTriangle).size(64))
                .attr("transform", d => `translate(${xScale(d.timestamp)}, ${yScale(d.value)})`)
                .style("fill", color)
                .style("stroke", "#ccd6f6")
                .style("stroke-width", 1.5)
                .on("mouseover", (event, d) => {
                    tooltip.style("opacity", 1).html(`<strong>${d.details}</strong><br/>${d.timestamp.toLocaleString()}`);
                })
                .on("mousemove", (event) => {
                    tooltip.style("left", (event.pageX + 15) + "px").style("top", (event.pageY - 28) + "px");
                })
                .on("mouseout", () => {
                    tooltip.style("opacity", 0);
                });
        } else {
            svg.append("path")
                .datum(data)
                .attr("fill", "none")
                .attr("stroke", color)
                .attr("stroke-width", 1.5)
                .attr("d", d3.line<any>().x(d => xScale(d.timestamp)).y(d => yScale(d.value)));
            
            // Interaction overlay
            const focus = svg.append("g").style("display", "none");
            focus.append("circle").attr("r", 4).attr("fill", color);
            focus.append("line").attr("class", "x-hover-line hover-line").attr("y1", 0).attr("y2", height);
            
            const bisectDate = d3.bisector((d: any) => d.timestamp).left;
            
            svg.append("rect")
                .attr("width", width)
                .attr("height", height)
                .style("fill", "none")
                .style("pointer-events", "all")
                .on("mouseover", () => { focus.style("display", null); tooltip.style("opacity", 1); })
                .on("mouseout", () => { focus.style("display", "none"); tooltip.style("opacity", 0); })
                .on("mousemove", (event) => {
                    const x0 = xScale.invert(d3.pointer(event)[0]);
                    const i = bisectDate(data, x0, 1);
                    const d0 = data[i - 1];
                    const d1 = data[i];
                    if (!d0 || !d1) return;
                    const d = (x0.getTime() - d0.timestamp.getTime()) > (d1.timestamp.getTime() - x0.getTime()) ? d1 : d0;
                    
                    focus.attr("transform", `translate(${xScale(d.timestamp)},${yScale(d.value)})`);
                    tooltip.html(`Value: ${d.value.toFixed(3)}<br/>${d.timestamp.toLocaleString()}`)
                         .style("left", (event.pageX + 15) + "px")
                         .style("top", (event.pageY - 28) + "px");
                });
        }

    }, [filteredData]);

    return (
        <div className="holographic-panel p-4">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
                <h3 className="text-lg font-semibold text-sentinel-light-slate flex items-center">
                    <CalendarIcon />
                    Historical Sensor Data
                </h3>
                <div className="flex space-x-2">
                    {(['Vibration', 'Acoustic', 'Thermal', 'Visual'] as SensorType[]).map(sensor => (
                        <button key={sensor} onClick={() => setSensorType(sensor)} className={`text-xs font-semibold py-1 px-3 rounded-full transition-colors ${sensorType === sensor ? 'bg-sentinel-green text-sentinel-blue' : 'bg-sentinel-blue/50 text-sentinel-slate hover:bg-sentinel-blue'}`}>
                            {sensor}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pb-4 mb-4 border-b border-sentinel-green/10">
                <div className="flex items-center gap-2 text-sm">
                    <label htmlFor="start-date" className="text-sentinel-slate">From:</label>
                    <input type="date" id="start-date" value={startDate} onChange={e => setStartDate(e.target.value)} className="bg-sentinel-blue border border-sentinel-green/30 rounded px-2 py-1 text-sentinel-light-slate focus:ring-1 focus:ring-sentinel-green focus:outline-none" />
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <label htmlFor="end-date" className="text-sentinel-slate">To:</label>
                    <input type="date" id="end-date" value={endDate} onChange={e => setEndDate(e.target.value)} className="bg-sentinel-blue border border-sentinel-green/30 rounded px-2 py-1 text-sentinel-light-slate focus:ring-1 focus:ring-sentinel-green focus:outline-none" />
                </div>
                 <div className="flex items-center gap-2 text-sm">
                    <label htmlFor="min-value" className="text-sentinel-slate">Min Value:</label>
                    <input
                        type="number"
                        id="min-value"
                        value={minValue}
                        onChange={e => setMinValue(e.target.value)}
                        placeholder="any"
                        className="bg-sentinel-blue border border-sentinel-green/30 rounded px-2 py-1 w-24 text-sentinel-light-slate focus:ring-1 focus:ring-sentinel-green focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={sensorType === 'Visual'}
                    />
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <label htmlFor="max-value" className="text-sentinel-slate">Max Value:</label>
                    <input
                        type="number"
                        id="max-value"
                        value={maxValue}
                        onChange={e => setMaxValue(e.target.value)}
                        placeholder="any"
                        className="bg-sentinel-blue border border-sentinel-green/30 rounded px-2 py-1 w-24 text-sentinel-light-slate focus:ring-1 focus:ring-sentinel-green focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={sensorType === 'Visual'}
                    />
                </div>
            </div>

            <div ref={containerRef} className="relative">
                <svg ref={svgRef}></svg>
                {filteredData.length === 0 && <div className="absolute inset-0 flex items-center justify-center text-sentinel-slate">No data available for selected filters.</div>}
                <div ref={tooltipRef} className="absolute text-center text-xs p-2 rounded pointer-events-none transition-opacity opacity-0 bg-sentinel-blue/90 border border-sentinel-green/50 text-sentinel-light-slate"></div>
            </div>
        </div>
    );
};