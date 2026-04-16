import React, { useCallback, useRef, useState } from 'react';
import styles from './PanelResizer.module.css';

export interface PanelResizerProps {
  zone: 'leftPanel' | 'rightPanel';
  minWidth: number;
  maxWidth: number;
  currentWidth: number;
  onResize: (width: number) => void;
}

export function PanelResizer({ zone, minWidth, maxWidth, currentWidth, onResize }: PanelResizerProps) {
  const [active, setActive] = useState(false);
  const startX = useRef(0);
  const startWidth = useRef(currentWidth);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setActive(true);
    startX.current = e.clientX;
    startWidth.current = currentWidth;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const delta = zone === 'leftPanel'
        ? moveEvent.clientX - startX.current
        : startX.current - moveEvent.clientX;
      const newWidth = Math.min(maxWidth, Math.max(minWidth, startWidth.current + delta));
      onResize(newWidth);
    };

    const handleMouseUp = () => {
      setActive(false);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, [zone, minWidth, maxWidth, currentWidth, onResize]);

  return (
    <div
      className={`${styles.resizer} ${active ? styles.resizerActive : ''}`}
      onMouseDown={handleMouseDown}
      role="separator"
      aria-orientation="vertical"
    />
  );
}
