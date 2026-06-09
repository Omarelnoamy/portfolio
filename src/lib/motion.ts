export const easeInOutCubic = [0.22, 1, 0.36, 1] as const;
export const premiumSpring = { stiffness: 110, damping: 22, mass: 0.8 } as const;
export const restrainedSpring = { stiffness: 130, damping: 24, mass: 0.7 } as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.68, ease: easeInOutCubic },
  },
};

export const fade = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.62, ease: easeInOutCubic },
  },
};

export const stagger = (staggerChildren = 0.06, delayChildren = 0) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren },
  },
});

export const sectionReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.74, ease: easeInOutCubic },
  },
};

export const itemReveal = {
  hidden: { opacity: 0, y: 14, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.62, ease: easeInOutCubic },
  },
};

export const buttonHover = {
  y: -1.5,
  scale: 1.02,
  transition: { duration: 0.52, ease: easeInOutCubic },
};


