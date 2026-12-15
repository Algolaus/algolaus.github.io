import { type ReactNode, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  external = false,
  className = '',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 400, damping: 30 });
  const y = useSpring(rawY, { stiffness: 400, damping: 30 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 5;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 5;
    rawX.set(dx);
    rawY.set(dy);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const variantClasses: Record<'primary' | 'secondary' | 'ghost', string> = {
    primary:
      'bg-[#38BDF8] text-[#041019] hover:bg-[#7DD3FC] font-semibold shadow-[0_0_28px_rgba(56,189,248,0.22)]',
    secondary:
      'bg-[#0F1216]/90 text-[#F5F6F8] border border-white/15 hover:border-[#38BDF8]/60 hover:bg-[#161B22]',
    ghost:
      'bg-transparent text-[#98A1B2] hover:text-[#F5F6F8] border border-white/10 hover:border-white/25',
  };

  const baseClass = `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 cursor-pointer select-none ${variantClasses[variant]} ${className}`;

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          aria-label={ariaLabel}
          className={baseClass}
        >
          {children}
        </a>
      ) : (
        <button type="button" onClick={onClick} aria-label={ariaLabel} className={baseClass}>
          {children}
        </button>
      )}
    </motion.div>
  );
}
