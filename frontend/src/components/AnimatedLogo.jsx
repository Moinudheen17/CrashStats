import React, { useState, useEffect, useRef } from 'react';
import './AnimatedLogo.css';
import { createParticles, createSkidMarks, createShockwave, createSmoke, applyShakeEffect } from './CrashEffects';

function AnimatedLogo() {
  const [isCrashing, setIsCrashing] = useState(false);
  const [particles, setParticles] = useState([]);
  const [skidMarks, setSkidMarks] = useState([]);
  const [shockwave, setShockwave] = useState(null);
  const [smoke, setSmoke] = useState([]);
  const [collisionPoint, setCollisionPoint] = useState(false);
  const logoRef = useRef(null);

  // Create crash effect with particles
  const createCrashEffect = () => {
    if (isCrashing) return; // Prevent multiple crashes at once

    setIsCrashing(true);

    // Create particles for the crash effect
    setParticles(createParticles(15, {
      minSize: 2,
      maxSize: 8,
      colors: ['#ffffff', '#ff5252', '#69f0ae', '#ffeb3b']
    }));

    // Create skid marks
    setSkidMarks(createSkidMarks(3));

    // Delay the collision effects slightly to match the movement
    setTimeout(() => {
      // Create shockwave
      setShockwave(createShockwave());

      // Activate collision point
      setCollisionPoint(true);
    }, 150);

    // Create smoke with delay
    setTimeout(() => {
      setSmoke(createSmoke(7));
    }, 100);

    // Apply shake effect to the logo
    if (logoRef.current) {
      applyShakeEffect(logoRef.current, 600);
    }

    // Reset crash state after animation completes
    setTimeout(() => {
      setIsCrashing(false);
      setParticles([]);
      setSkidMarks([]);
      setShockwave(null);
      setSmoke([]);
      setCollisionPoint(false);
    }, 1500);
  };

  // Split text into individual letters for more control
  const renderLetters = (text, className, isLeft = true) => {
    return text.split('').map((letter, index) => {
      // Calculate animation properties based on whether it's the left or right part
      const delay = index * 0.05;

      // Calculate transform for the crash animation
      let transform = 'none';
      if (isCrashing) {
        if (isLeft) {
          // "Crash" moves right during collision
          const moveRight = 10 - index * 2; // Last letters move less
          transform = `translateX(${moveRight}px) rotate(${index - 2}deg)`;
        } else {
          // "Stats" moves left during collision
          const moveLeft = -10 + index * 2; // First letters move less
          transform = `translateX(${moveLeft}px) rotate(${-index + 2}deg)`;
        }
      }

      return (
        <span
          key={index}
          className={`logo-letter ${className} ${isCrashing ? 'colliding' : ''}`}
          style={{
            animationDelay: `${delay}s`,
            transform,
            transition: 'transform 0.3s cubic-bezier(.36,.07,.19,.97)'
          }}
        >
          {letter}
        </span>
      );
    });
  };

  return (
    <div
      className="logo-container"
      onClick={createCrashEffect}
      ref={logoRef}
    >
      <h1 className={`logo-text ${isCrashing ? 'crash-animation' : ''}`}>
        <div className="logo-parts-container">
          <div className={`logo-part left ${isCrashing ? 'crashing-left' : ''}`}>
            {renderLetters('Crash', 'crash', true)}
          </div>
          <div className={`logo-part right ${isCrashing ? 'crashing-right' : ''}`}>
            {renderLetters('Stats', 'stats', false)}
          </div>
          {/* Collision point in the middle */}
          <div className={`collision-point ${collisionPoint ? 'active' : ''}`}></div>
        </div>

        {/* Particles that appear during crash */}
        {particles.map(particle => (
          <span
            key={particle.id}
            className="crash-particle active"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color,
              opacity: particle.opacity,
              animation: `particle ${particle.duration}ms ease-out forwards`,
              transform: `translate(${particle.endX}px, ${particle.endY}px)`,
            }}
          />
        ))}

        {/* Skid marks that appear during crash */}
        {skidMarks.map(skid => (
          <span
            key={skid.id}
            className="skid-mark active"
            style={{
              width: `${skid.width}%`,
              transform: `translateX(${skid.offsetX}px) translateY(${skid.offsetY}px) rotate(${skid.angle}deg)`,
              opacity: skid.opacity,
              animation: `skid ${skid.duration}ms ease-out forwards`,
            }}
          />
        ))}

        {/* Shockwave effect */}
        {shockwave && (
          <span
            className="shockwave"
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              transform: 'scale(0)',
              animation: `shockwave ${shockwave.duration}ms ease-out forwards`,
            }}
          />
        )}

        {/* Smoke effect */}
        {smoke.map(smokeParticle => (
          <span
            key={smokeParticle.id}
            className="smoke-particle"
            style={{
              position: 'absolute',
              width: `${smokeParticle.size}px`,
              height: `${smokeParticle.size}px`,
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              transform: `translate(${smokeParticle.offsetX}px, ${smokeParticle.offsetY}px) scale(0)`,
              opacity: 0,
              animation: `smoke ${smokeParticle.duration}ms ease-out ${smokeParticle.delay}ms forwards`,
            }}
          />
        ))}
      </h1>
    </div>
  );
}

export default AnimatedLogo;
