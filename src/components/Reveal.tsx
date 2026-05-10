import { ReactNode } from 'react';
import { motion } from 'framer-motion';

type RevealTag = 'div' | 'article' | 'form';

type RevealProps = {
  as?: RevealTag;
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ as = 'div', children, className, delay = 0 }: RevealProps) {
  const components = {
    div: motion.div,
    article: motion.article,
    form: motion.form,
  };
  const Component = components[as];

  return (
    <Component
      className={className}
      initial={false}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-90px' }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
