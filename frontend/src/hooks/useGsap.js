import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register plugin once globally
gsap.registerPlugin(ScrollTrigger);

/**
 * Custom hook for GSAP animations with automatic cleanup.
 * @param {Function} animationFn - Receives { gsap, ScrollTrigger, container } when ready
 * @param {Array} deps - Dependency array (re-runs animation if deps change)
 */
const useGsap = (animationFn, deps = []) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create a scoped GSAP context for automatic cleanup
    const ctx = gsap.context(() => {
      animationFn({ gsap, ScrollTrigger, container: containerRef.current });
    }, containerRef);

    return () => {
      ctx.revert(); // kills all animations and ScrollTriggers in scope
    };
  }, deps);

  return containerRef;
};

export { gsap, ScrollTrigger };
export default useGsap;
