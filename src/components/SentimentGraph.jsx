import { useState, useEffect, useRef } from 'react';

function SentimentGraph({ sentimentData }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 300 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({
          width: rect.width - 48, // padding
          height: 300
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const { width, height } = dimensions;
    const padding = { top: 30, right: 20, bottom: 50, left: 50 };
    const graphWidth = width - padding.left - padding.right;
    const graphHeight = height - padding.top - padding.bottom;

    // Set canvas size with device pixel ratio for sharp rendering
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(100, 116, 139, 0.2)';
    ctx.lineWidth = 1;

    // Horizontal grid lines
    for (let i = 0; i <= 4; i++) {
      const y = padding.top + (graphHeight / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(width - padding.right, y);
      ctx.stroke();
    }

    // Y-axis labels
    ctx.fillStyle = '#64748b';
    ctx.font = '11px system-ui';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    const yLabels = ['High', '', 'Medium', '', 'Low'];
    for (let i = 0; i <= 4; i++) {
      const y = padding.top + (graphHeight / 4) * i;
      ctx.fillText(yLabels[i], padding.left - 10, y);
    }

    // X-axis labels (time)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    const timeLabels = sentimentData.filter((_, i) => i % Math.ceil(sentimentData.length / 6) === 0);
    timeLabels.forEach((point, i) => {
      const x = padding.left + (i / (timeLabels.length - 1)) * graphWidth;
      ctx.fillText(point.time, x, height - padding.bottom + 10);
    });

    // Draw engagement zones
    const zones = [
      { min: 0.7, max: 1, color: 'rgba(34, 197, 94, 0.1)' },
      { min: 0.4, max: 0.7, color: 'rgba(234, 179, 8, 0.1)' },
      { min: 0, max: 0.4, color: 'rgba(239, 68, 68, 0.1)' },
    ];

    zones.forEach(zone => {
      ctx.fillStyle = zone.color;
      const yTop = padding.top + (1 - zone.max) * graphHeight;
      const yBottom = padding.top + (1 - zone.min) * graphHeight;
      ctx.fillRect(padding.left, yTop, graphWidth, yBottom - yTop);
    });

    // Helper function to get point coordinates
    const getPointCoords = (dataPoint, index) => ({
      x: padding.left + (index / (sentimentData.length - 1)) * graphWidth,
      y: padding.top + (1 - dataPoint.engagement) * graphHeight,
    });

    // Draw salesperson sentiment line
    ctx.beginPath();
    ctx.strokeStyle = '#8b5cf6';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    sentimentData.forEach((point, i) => {
      const coords = getPointCoords(point, i);
      if (i === 0) {
        ctx.moveTo(coords.x, coords.y);
      } else {
        ctx.lineTo(coords.x, coords.y);
      }
    });
    ctx.stroke();

    // Draw area fill under salesperson line
    ctx.beginPath();
    sentimentData.forEach((point, i) => {
      const coords = getPointCoords(point, i);
      if (i === 0) {
        ctx.moveTo(coords.x, coords.y);
      } else {
        ctx.lineTo(coords.x, coords.y);
      }
    });
    ctx.lineTo(padding.left + graphWidth, padding.top + graphHeight);
    ctx.lineTo(padding.left, padding.top + graphHeight);
    ctx.closePath();

    const gradient = ctx.createLinearGradient(0, padding.top, 0, padding.top + graphHeight);
    gradient.addColorStop(0, 'rgba(139, 92, 246, 0.3)');
    gradient.addColorStop(1, 'rgba(139, 92, 246, 0)');
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw customer sentiment line
    ctx.beginPath();
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 3;

    sentimentData.forEach((point, i) => {
      const x = padding.left + (i / (sentimentData.length - 1)) * graphWidth;
      const y = padding.top + (1 - point.customerEngagement) * graphHeight;
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.stroke();

    // Draw area fill under customer line
    ctx.beginPath();
    sentimentData.forEach((point, i) => {
      const x = padding.left + (i / (sentimentData.length - 1)) * graphWidth;
      const y = padding.top + (1 - point.customerEngagement) * graphHeight;
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.lineTo(padding.left + graphWidth, padding.top + graphHeight);
    ctx.lineTo(padding.left, padding.top + graphHeight);
    ctx.closePath();

    const customerGradient = ctx.createLinearGradient(0, padding.top, 0, padding.top + graphHeight);
    customerGradient.addColorStop(0, 'rgba(16, 185, 129, 0.2)');
    customerGradient.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = customerGradient;
    ctx.fill();

    // Draw data points for salesperson
    sentimentData.forEach((point, i) => {
      const coords = getPointCoords(point, i);

      ctx.beginPath();
      ctx.arc(coords.x, coords.y, hoveredPoint === i ? 8 : 5, 0, Math.PI * 2);
      ctx.fillStyle = '#8b5cf6';
      ctx.fill();
      ctx.strokeStyle = '#1e1b4b';
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Draw data points for customer
    sentimentData.forEach((point, i) => {
      const x = padding.left + (i / (sentimentData.length - 1)) * graphWidth;
      const y = padding.top + (1 - point.customerEngagement) * graphHeight;

      ctx.beginPath();
      ctx.arc(x, y, hoveredPoint === i ? 8 : 5, 0, Math.PI * 2);
      ctx.fillStyle = '#10b981';
      ctx.fill();
      ctx.strokeStyle = '#1e1b4b';
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Draw key moments markers
    sentimentData.forEach((point, i) => {
      if (point.keyMoment) {
        const coords = getPointCoords(point, i);

        // Draw marker triangle
        ctx.beginPath();
        ctx.moveTo(coords.x, padding.top - 15);
        ctx.lineTo(coords.x - 8, padding.top - 5);
        ctx.lineTo(coords.x + 8, padding.top - 5);
        ctx.closePath();
        ctx.fillStyle = point.keyMoment === 'positive' ? '#22c55e' : '#ef4444';
        ctx.fill();
      }
    });

  }, [sentimentData, dimensions, hoveredPoint]);

  const handleMouseMove = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const padding = { left: 50, right: 20 };
    const graphWidth = dimensions.width - padding.left - padding.right;

    const relativeX = x - padding.left;
    const index = Math.round((relativeX / graphWidth) * (sentimentData.length - 1));

    if (index >= 0 && index < sentimentData.length) {
      setHoveredPoint(index);
    } else {
      setHoveredPoint(null);
    }
  };

  const handleMouseLeave = () => {
    setHoveredPoint(null);
  };

  return (
    <div ref={containerRef} className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Engagement & Sentiment Over Time
          </h3>
          <p className="text-sm text-slate-400 mt-1">Track emotional engagement throughout the call</p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
            <span className="text-sm text-slate-400">Salesperson</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span className="text-sm text-slate-400">Customer</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[10px] border-l-transparent border-r-transparent border-b-green-500"></div>
            <span className="text-sm text-slate-400">Key Positive</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[10px] border-l-transparent border-r-transparent border-b-red-500"></div>
            <span className="text-sm text-slate-400">Missed Opportunity</span>
          </div>
        </div>
      </div>

      {/* Canvas Graph */}
      <div className="relative">
        <canvas
          ref={canvasRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="cursor-crosshair"
        />

        {/* Tooltip */}
        {hoveredPoint !== null && sentimentData[hoveredPoint] && (
          <div
            className="absolute bg-slate-900 border border-slate-700 rounded-lg p-3 shadow-xl pointer-events-none z-10"
            style={{
              left: `${50 + (hoveredPoint / (sentimentData.length - 1)) * (dimensions.width - 70)}px`,
              top: '50px',
              transform: 'translateX(-50%)',
            }}
          >
            <p className="text-white font-semibold text-sm mb-2">{sentimentData[hoveredPoint].time}</p>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                <span className="text-slate-400 text-xs">Salesperson:</span>
                <span className="text-white text-xs font-medium">
                  {Math.round(sentimentData[hoveredPoint].engagement * 100)}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-slate-400 text-xs">Customer:</span>
                <span className="text-white text-xs font-medium">
                  {Math.round(sentimentData[hoveredPoint].customerEngagement * 100)}%
                </span>
              </div>
            </div>
            {sentimentData[hoveredPoint].note && (
              <p className="text-xs text-indigo-300 mt-2 pt-2 border-t border-slate-700">
                {sentimentData[hoveredPoint].note}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Engagement Zones Legend */}
      <div className="flex items-center justify-center gap-8 mt-4 pt-4 border-t border-slate-700/50">
        <div className="flex items-center gap-2">
          <div className="w-4 h-3 rounded bg-green-500/30"></div>
          <span className="text-xs text-slate-400">High Engagement (70-100%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-3 rounded bg-yellow-500/30"></div>
          <span className="text-xs text-slate-400">Medium Engagement (40-70%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-3 rounded bg-red-500/30"></div>
          <span className="text-xs text-slate-400">Low Engagement (0-40%)</span>
        </div>
      </div>
    </div>
  );
}

export default SentimentGraph;
