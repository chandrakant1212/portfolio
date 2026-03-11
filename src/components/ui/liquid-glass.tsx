'use client';
import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

const blurMap = { sm: 'blur(8px)', md: 'blur(16px)', lg: 'blur(24px)' };
const glowMap = {
  sm: '0 0 15px rgba(255,255,255,0.04), inset 0 0 15px rgba(255,255,255,0.02)',
  md: '0 0 30px rgba(255,255,255,0.06), inset 0 0 30px rgba(255,255,255,0.03)',
  lg: '0 0 50px rgba(255,255,255,0.08), inset 0 0 50px rgba(255,255,255,0.04)',
};
const shadowMap = {
  sm: '0 4px 20px rgba(0,0,0,0.3)',
  md: '0 8px 40px rgba(0,0,0,0.4)',
  lg: '0 12px 60px rgba(0,0,0,0.5)',
};

interface LiquidGlassCardProps extends React.ComponentProps<'div'> {
  glowIntensity?: 'sm' | 'md' | 'lg';
  shadowIntensity?: 'sm' | 'md' | 'lg';
  blurIntensity?: 'sm' | 'md' | 'lg';
  borderRadius?: string;
  draggable?: boolean;
  children?: React.ReactNode;
}

export function LiquidGlassCard({
  glowIntensity = 'sm',
  shadowIntensity = 'sm',
  blurIntensity = 'md',
  borderRadius = '16px',
  draggable = false,
  className,
  children,
  ...props
}: LiquidGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  const Component = draggable ? motion.div : 'div';
  const dragProps = draggable ? { drag: true, dragElastic: 0.1, dragConstraints: { top: 0, bottom: 0, left: 0, right: 0 } } : {};

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn('liquid-glass-card relative overflow-hidden', className)}
      style={{
        borderRadius,
        backdropFilter: blurMap[blurIntensity],
        WebkitBackdropFilter: blurMap[blurIntensity],
        background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.04) 100%)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: `${glowMap[glowIntensity]}, ${shadowMap[shadowIntensity]}`,
      }}
      {...dragProps}
      {...props}
    >
      {/* Mouse-follow glow */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          borderRadius,
          background: 'radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.06), transparent 40%)',
        }}
      />
      <div className="relative z-10">{children}</div>
    </Component>
  );
}
