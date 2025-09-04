"use client";
import { useEffect, useRef } from 'react';
import { animate } from 'animejs';

export function AnimeExample() {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (elementRef.current) {
      // Simple animation example - animejs v4 syntax
      animate(elementRef.current, {
        translateX: 250,
        rotate: '1turn',
        backgroundColor: '#3b82f6',
        duration: 2000,
        easing: 'easeInOutQuad',
        direction: 'alternate',
        loop: true
      });
    }
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-4 text-zinc-100">Anime.js Example</h2>
      <div 
        ref={elementRef}
        className="w-16 h-16 bg-red-500 rounded-lg"
      />
    </div>
  );
}
