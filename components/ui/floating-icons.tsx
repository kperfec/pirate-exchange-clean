import { motion, Transition } from 'framer-motion';
import { useCurrencies } from '@/contexts/CurrencyContext';
import { useMemo } from 'react';

const FloatingIcons = () => {
  const { currencies, loading } = useCurrencies();

  const icons = useMemo(() => {
    if (loading) return [];
    
    const allIcons = currencies
      .filter(c => c.icon_url)
      .map((c, index) => ({
        id: c.id || index,
        src: c.icon_url!,
        alt: c.name,
      }));

    return allIcons.map(icon => {
        const transition: Transition = {
            duration: Math.random() * 20 + 20,
            repeat: Infinity,
            repeatType: 'mirror' as const,
            ease: 'easeInOut',
            delay: Math.random() * 5,
        };
        return {
            ...icon,
            style: {
              height: Math.random() * 30 + 20,
              width: Math.random() * 30 + 20,
              position: 'absolute',
              filter: `blur(${Math.random() * 1.5}px)`,
            },
            initial: {
              x: `${Math.random() * 100}vw`,
              y: `${Math.random() * 100}vh`,
              opacity: 0,
              scale: Math.random() * 0.5 + 0.5,
            },
            animate: {
              x: `${Math.random() * 100}vw`,
              y: `${Math.random() * 100}vh`,
              opacity: [0, 0.4, 0.4, 0],
              scale: Math.random() * 0.5 + 0.5,
            },
            transition,
        }
    });
  }, [currencies, loading]);

  if (loading) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {icons.map(icon => (
        <motion.img
          key={icon.id}
          src={icon.src}
          alt={icon.alt}
          style={icon.style as any}
          initial={icon.initial}
          animate={icon.animate}
          transition={icon.transition}
        />
      ))}
    </div>
  );
};

export default FloatingIcons;
