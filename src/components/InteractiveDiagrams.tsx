import type { DiagramType } from '../types';

export function DiagramRenderer({ type }: { type?: DiagramType }) {
  if (!type) return null;
  return (
    <div className="surface-card" style={{ padding: '0.85rem 1rem', fontSize: '0.88rem' }}>
      图示组件：{type}
    </div>
  );
}
