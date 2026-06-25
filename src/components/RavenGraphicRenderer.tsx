import React from 'react';
import { RavenGraphic } from '../types';

interface RavenGraphicRendererProps {
  graphic: RavenGraphic;
  size?: number; // default is 100px
  interactive?: boolean;
  onClickWithCoord?: (x: number, y: number) => void;
}

export default function RavenGraphicRenderer({
  graphic,
  size = 100,
  interactive = false,
  onClickWithCoord,
}: RavenGraphicRendererProps) {
  const {
    shape,
    color = 'indigo',
    rotation = 0,
    count = 1,
    fill = 'solid',
    dotCoords = [],
  } = graphic;

  // Map of semantic tailwind-like colors to actual hex codes for raw SVGs
  const getColorHex = (c: string) => {
    switch (c) {
      case 'indigo': return '#4f46e5';
      case 'rose': return '#e11d48';
      case 'amber': return '#d97706';
      case 'emerald': return '#059669';
      case 'slate': return '#475569';
      case 'violet': return '#7c3aed';
      case 'sky': return '#0284c7';
      case 'purple': return '#9333ea';
      case 'pink': return '#db2777';
      default: return '#4f46e5';
    }
  };

  const primaryColor = getColorHex(color);

  // Handle click coordinates for CFIT target parameter logging
  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!interactive || !onClickWithCoord) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    onClickWithCoord(x, y);
  };

  // Generate SVG patterns or masks based on the fill mode
  const renderDefs = () => {
    return (
      <defs>
        {/* Striped Pattern */}
        <pattern id={`striped-${color}`} width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="10" stroke={primaryColor} strokeWidth="3" />
        </pattern>
        {/* Dotted Pattern */}
        <pattern id={`dotted-${color}`} width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="2" fill={primaryColor} />
        </pattern>
        {/* Grid Pattern */}
        <pattern id="grid-pattern" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#e2e8f0" strokeWidth="1" />
        </pattern>
      </defs>
    );
  };

  const getFillAttr = () => {
    if (fill === 'solid') return primaryColor;
    if (fill === 'outline') return 'none';
    if (fill === 'striped') return `url(#striped-${color})`;
    if (fill === 'dots') return `url(#dotted-${color})`;
    if (fill === 'invert') return '#ffffff';
    if (fill === 'half') return primaryColor; // Render half filled separately or outline
    return primaryColor;
  };

  const getStrokeAttr = () => {
    if (fill === 'outline' || fill === 'striped' || fill === 'dots' || fill === 'half') {
      return primaryColor;
    }
    if (fill === 'invert') return primaryColor;
    return 'none';
  };

  const getStrokeWidth = () => {
    return fill === 'outline' ? 4 : 2.5;
  };

  // Renders the individual base shape inside 100x100 space
  const renderSingleShape = (cx: number, cy: number, r: number) => {
    const f = getFillAttr();
    const s = getStrokeAttr();
    const sw = getStrokeWidth();

    switch (shape) {
      case 'circle':
        return <circle cx={cx} cy={cy} r={r} fill={f} stroke={s} strokeWidth={sw} />;
      
      case 'ring':
        return (
          <g>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke={primaryColor} strokeWidth={sw} />
            <circle cx={cx} cy={cy} r={r * 0.5} fill="none" stroke={primaryColor} strokeWidth={sw / 2} />
          </g>
        );

      case 'dot_in_circle':
        return (
          <g>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke={primaryColor} strokeWidth={sw} />
            <circle cx={cx} cy={cy} r={4} fill={primaryColor} />
          </g>
        );

      case 'square':
        return (
          <rect
            x={cx - r}
            y={cy - r}
            width={r * 2}
            height={r * 2}
            rx={2}
            fill={f}
            stroke={s}
            strokeWidth={sw}
          />
        );

      case 'nested_squares':
        return (
          <g>
            <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} fill="none" stroke={primaryColor} strokeWidth={sw} />
            <rect x={cx - r * 0.6} y={cy - r * 0.6} width={r * 1.2} height={r * 1.2} fill="none" stroke={primaryColor} strokeWidth={sw} />
            <rect x={cx - r * 0.25} y={cy - r * 0.25} width={r * 0.5} height={r * 0.5} fill={primaryColor} />
          </g>
        );

      case 'triangle':
        const topY = cy - r;
        const bottomY = cy + r;
        const leftX = cx - r * 1.1;
        const rightX = cx + r * 1.1;
        return (
          <polygon
            points={`${cx},${topY} ${leftX},${bottomY} ${rightX},${bottomY}`}
            fill={f}
            stroke={s}
            strokeWidth={sw}
          />
        );

      case 'diamond':
        return (
          <polygon
            points={`${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`}
            fill={f}
            stroke={s}
            strokeWidth={sw}
          />
        );

      case 'pentagon': {
        const points = [];
        for (let i = 0; i < 5; i++) {
          const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
          points.push(`${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`);
        }
        return <polygon points={points.join(' ')} fill={f} stroke={s} strokeWidth={sw} />;
      }

      case 'hexagon': {
        const points = [];
        for (let i = 0; i < 6; i++) {
          const angle = (i * 2 * Math.PI) / 6 - Math.PI / 2;
          points.push(`${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`);
        }
        return <polygon points={points.join(' ')} fill={f} stroke={s} strokeWidth={sw} />;
      }

      case 'cross':
      case 'plus': {
        const size = r * 1.8;
        const thickness = r * 0.45;
        const verticalBar = (
          <rect
            x={cx - thickness / 2}
            y={cy - size / 2}
            width={thickness}
            height={size}
            rx={1}
            fill={f}
            stroke={s}
            strokeWidth={sw / 2}
          />
        );
        const horizontalBar = (
          <rect
            x={cx - size / 2}
            y={cy - thickness / 2}
            width={size}
            height={thickness}
            rx={1}
            fill={f}
            stroke={s}
            strokeWidth={sw / 2}
          />
        );
        return (
          <g transform={shape === 'cross' ? `rotate(45 ${cx} ${cy})` : ''}>
            {verticalBar}
            {horizontalBar}
          </g>
        );
      }

      case 'star': {
        const points = [];
        const numPoints = 5;
        const outerRadius = r;
        const innerRadius = r * 0.4;
        for (let i = 0; i < numPoints * 2; i++) {
          const radius = i % 2 === 0 ? outerRadius : innerRadius;
          const angle = (i * Math.PI) / numPoints - Math.PI / 2;
          points.push(`${cx + radius * Math.cos(angle)},${cy + radius * Math.sin(angle)}`);
        }
        return <polygon points={points.join(' ')} fill={f} stroke={s} strokeWidth={sw} />;
      }

      case 'arc':
        return (
          <path
            d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
            fill="none"
            stroke={primaryColor}
            strokeWidth={sw + 1}
            strokeLinecap="round"
          />
        );

      case 'bar_h':
        return (
          <line
            x1={cx - r * 1.2}
            y1={cy}
            x2={cx + r * 1.2}
            y2={cy}
            stroke={primaryColor}
            strokeWidth={sw + 2}
            strokeLinecap="round"
          />
        );

      case 'bar_v':
        return (
          <line
            x1={cx}
            y1={cy - r * 1.2}
            x2={cx}
            y2={cy + r * 1.2}
            stroke={primaryColor}
            strokeWidth={sw + 2}
            strokeLinecap="round"
          />
        );

      case 'dots': {
        // Render 4 small dots at corners of center
        const offset = r * 0.55;
        return (
          <g fill={primaryColor}>
            <circle cx={cx - offset} cy={cy - offset} r="5" />
            <circle cx={cx + offset} cy={cy - offset} r="5" />
            <circle cx={cx - offset} cy={cy + offset} r="5" />
            <circle cx={cx + offset} cy={cy + offset} r="5" />
          </g>
        );
      }

      case 'grid': {
        const w = r * 1.5;
        return (
          <g stroke={primaryColor} strokeWidth="2.5" strokeLinecap="round">
            {/* Draw a grid pattern */}
            <line x1={cx - w} y1={cy - w / 3} x2={cx + w} y2={cy - w / 3} />
            <line x1={cx - w} y1={cy + w / 3} x2={cx + w} y2={cy + w / 3} />
            <line x1={cx - w / 3} y1={cy - w} x2={cx - w / 3} y2={cy + w} />
            <line x1={cx + w / 3} y1={cy - w} x2={cx + w / 3} y2={cy + w} />
          </g>
        );
      }

      case 'empty':
        return null;

      case 'missing':
        return (
          <g>
            <rect
              x={cx - r}
              y={cy - r}
              width={r * 2}
              height={r * 2}
              rx={6}
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <text
              x={cx}
              y={cy + 6}
              textAnchor="middle"
              fill="#94a3b8"
              className="text-base font-bold font-sans"
            >
              ?
            </text>
          </g>
        );

      default:
        return <circle cx={cx} cy={cy} r={r} fill={f} stroke={s} strokeWidth={sw} />;
    }
  };

  // Render multiple shapes if count > 1
  const renderShapesGroup = () => {
    if (shape === 'missing' || shape === 'empty') {
      return renderSingleShape(50, 50, 36);
    }

    if (count === 1) {
      // Single centered shape
      if (fill === 'half') {
        // Half filled has a split circle/rect
        return (
          <g>
            {/* Outline background */}
            {renderSingleShape(50, 50, 32)}
            {/* Filled mask overlay for left half */}
            <clipPath id="half-clip">
              <rect x="0" y="0" width="50" height="100" />
            </clipPath>
            <g clipPath="url(#half-clip)">
              {shape === 'circle' && <circle cx="50" cy="50" r="32" fill={primaryColor} />}
              {shape === 'square' && <rect x="18" y="18" width="64" height="64" rx={2} fill={primaryColor} />}
              {shape === 'diamond' && <polygon points="50,18 82,50 50,82 18,50" fill={primaryColor} />}
            </g>
          </g>
        );
      }
      return renderSingleShape(50, 50, 32);
    }

    if (count === 2) {
      // Two horizontal/vertical layout
      return (
        <g>
          {renderSingleShape(32, 50, 18)}
          {renderSingleShape(68, 50, 18)}
        </g>
      );
    }

    if (count === 3) {
      // Triangular alignment
      return (
        <g>
          {renderSingleShape(50, 30, 16)}
          {renderSingleShape(28, 68, 16)}
          {renderSingleShape(72, 68, 16)}
        </g>
      );
    }

    if (count === 4) {
      // Quad corners alignment
      return (
        <g>
          {renderSingleShape(30, 30, 15)}
          {renderSingleShape(70, 30, 15)}
          {renderSingleShape(30, 70, 15)}
          {renderSingleShape(70, 70, 15)}
        </g>
      );
    }

    if (count === 5) {
      // 5-dice alignment
      return (
        <g>
          {renderSingleShape(26, 26, 12)}
          {renderSingleShape(74, 26, 12)}
          {renderSingleShape(50, 50, 12)}
          {renderSingleShape(26, 74, 12)}
          {renderSingleShape(74, 74, 12)}
        </g>
      );
    }

    return renderSingleShape(50, 50, 32);
  };

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      onClick={handleSvgClick}
      className={`select-none ${interactive ? 'cursor-crosshair transition-transform active:scale-98' : ''}`}
      style={{
        transform: `rotate(${rotation}deg)`,
        transformOrigin: '50% 50%',
      }}
    >
      {/* Background checker / grid pattern for scientific look */}
      <rect width="100" height="100" fill="url(#grid-pattern)" rx={8} />
      
      {/* Dynamic Definitions */}
      {renderDefs()}

      {/* Shapes Drawing */}
      {renderShapesGroup()}

      {/* CFIT Topological Dot Overlay Rules */}
      {dotCoords.map((dot, idx) => (
        <circle
          key={`dot-${idx}`}
          cx={dot.x}
          cy={dot.y}
          r="4.5"
          fill="#1e293b"
          stroke="#ffffff"
          strokeWidth="1.5"
          className="shadow-sm animate-pulse"
        />
      ))}
    </svg>
  );
}
