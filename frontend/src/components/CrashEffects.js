// Helper functions for creating crash effects

/**
 * Creates particles that fly out from the crash point
 * @param {number} count - Number of particles to create
 * @param {Object} options - Configuration options
 * @returns {Array} Array of particle objects
 */
export const createParticles = (count = 10, options = {}) => {
  const particles = [];
  const {
    minSize = 2,
    maxSize = 8,
    colors = ['#ffffff', '#d32f2f', '#1976d2', '#212121'] // White, Red, Blue, Dark
  } = options;

  for (let i = 0; i < count; i++) {
    // Random angle for the particle to fly out
    const angle = Math.random() * Math.PI * 2;
    // Random distance for the particle to travel
    const distance = 30 + Math.random() * 70;
    // Calculate end position based on angle and distance
    const endX = Math.cos(angle) * distance;
    const endY = Math.sin(angle) * distance;

    particles.push({
      id: i,
      size: minSize + Math.random() * (maxSize - minSize),
      startX: 0,
      startY: 0,
      endX,
      endY,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: 0.7 + Math.random() * 0.3,
      duration: 300 + Math.random() * 500
    });
  }

  return particles;
};

/**
 * Creates skid marks that appear during the crash
 * @param {number} count - Number of skid marks to create
 * @returns {Array} Array of skid mark objects
 */
export const createSkidMarks = (count = 2) => {
  const skidMarks = [];

  for (let i = 0; i < count; i++) {
    skidMarks.push({
      id: i,
      width: 20 + Math.random() * 30,
      angle: -5 + Math.random() * 10,
      offsetX: -10 + Math.random() * 20,
      offsetY: 10 + Math.random() * 5,
      opacity: 0.5 + Math.random() * 0.3,
      duration: 200 + Math.random() * 300
    });
  }

  return skidMarks;
};

/**
 * Creates shockwave effect for the crash
 * @returns {Object} Shockwave configuration
 */
export const createShockwave = () => {
  return {
    duration: 600,
    size: 100,
    opacity: 0.3
  };
};

/**
 * Creates smoke effect that appears after the crash
 * @param {number} count - Number of smoke particles
 * @returns {Array} Array of smoke particle objects
 */
export const createSmoke = (count = 5) => {
  const smoke = [];

  for (let i = 0; i < count; i++) {
    smoke.push({
      id: i,
      size: 10 + Math.random() * 20,
      offsetX: -20 + Math.random() * 40,
      offsetY: -10 - Math.random() * 10,
      opacity: 0.2 + Math.random() * 0.3,
      duration: 1000 + Math.random() * 1000,
      delay: Math.random() * 200
    });
  }

  return smoke;
};

/**
 * Applies a shake effect to the target element
 * @param {HTMLElement} element - Element to apply the effect to
 * @param {number} duration - Duration of the effect in ms
 */
export const applyShakeEffect = (element, duration = 500) => {
  if (!element) return;

  // Save original transform
  const originalTransform = element.style.transform || '';

  // Apply shake effect
  const shake = () => {
    const xPos = Math.random() * 4 - 2;
    const yPos = Math.random() * 4 - 2;
    const rotation = Math.random() * 2 - 1;

    element.style.transform = `translate(${xPos}px, ${yPos}px) rotate(${rotation}deg)`;
  };

  // Start shaking
  const interval = setInterval(shake, 50);

  // Stop shaking after duration
  setTimeout(() => {
    clearInterval(interval);
    element.style.transform = originalTransform;
  }, duration);
};
