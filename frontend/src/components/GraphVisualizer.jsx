// frontend/src/components/GraphVisualizer.jsx
import React, { useRef, useEffect, useState } from 'react';
import ForceGraph2D from 'react-force-graph-2d';

export default function GraphVisualizer({ graphData, width = 600, height = 300 }) {
  const fgRef = useRef();

  useEffect(() => {
    // Optional: center the graph after a small delay to let physics settle
    setTimeout(() => {
      if (fgRef.current) {
        fgRef.current.zoomToFit(400, 20);
      }
    }, 500);
  }, [graphData]);

  const getNodeColor = (node) => {
    if (node.riskScore > 0.8) return '#ef4444'; // Red
    if (node.riskScore > 0.4) return '#f59e0b'; // Amber
    return '#10b981'; // Green
  };

  return (
    <div style={{ border: '1px solid #e2e8f0', borderRadius: '6px', background: '#f8fafc', overflow: 'hidden' }}>
      <div style={{ padding: '8px 12px', background: '#f1f5f9', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '12px', fontWeight: 600, color: '#334155' }}>
          🕸️ Account Transfer Network (Mule Ring Detection)
        </span>
        <div style={{ display: 'flex', gap: '10px', fontSize: '10px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444' }}></div> High Risk</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#f59e0b' }}></div> Medium Risk</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981' }}></div> Safe</span>
        </div>
      </div>
      <ForceGraph2D
        ref={fgRef}
        width={width}
        height={height}
        graphData={graphData}
        nodeLabel="name"
        nodeColor={getNodeColor}
        nodeRelSize={4}
        linkColor={(link) => link.color || '#94a3b8'}
        linkWidth={1.5}
        linkDirectionalArrowLength={3.5}
        linkDirectionalArrowRelPos={1}
        onNodeClick={(node) => {
          fgRef.current.centerAt(node.x, node.y, 1000);
          fgRef.current.zoom(4, 2000);
        }}
        d3VelocityDecay={0.3}
      />
    </div>
  );
}
