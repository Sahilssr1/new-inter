"use client";

import { Suspense, lazy, useState, useEffect } from 'react';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface HeroSplineProps {
    scene: string;
    className?: string;
}

export function HeroSpline({ scene, className }: HeroSplineProps) {
    const [isMobile, setIsMobile] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const [shouldRender, setShouldRender] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);

        // DELAYED RENDERING: Wait for initial page hydration before starting heavy Spline load
        const timer = setTimeout(() => setShouldRender(true), 500);

        return () => {
            window.removeEventListener('resize', checkMobile);
            clearTimeout(timer);
        };
    }, []);

    // PERFORMANCE: On mobile, use a static high-res image instead of 3D
    // This solves 100% of mobile crash/lag issues.
    if (isMobile) {
        return (
            <div className={`relative w-full h-full bg-zinc-950 ${className || ''}`}>
                <img 
                    src="/robot-hero-mobile.png" 
                    alt="Robot Animation"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/20 via-transparent to-zinc-950/80" />
            </div>
        );
    }

    return (
        <div className={`relative w-full h-full ${className || ''}`}>
            {/* Show loader until the scene formally calls onLoad() */}
            {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-zinc-950 z-10 transition-opacity duration-700 ease-in-out">
                    <div className="flex flex-col items-center gap-6">
                        <div className="w-16 h-16 rounded-full border-2 border-zinc-800 border-t-emerald-500 animate-spin" />
                        <div className="text-zinc-500 font-mono text-xs tracking-[0.3em] uppercase animate-pulse">
                            Initializing Neural Graphics...
                        </div>
                    </div>
                </div>
            )}

            {shouldRender && (
                <Suspense fallback={null}>
                    <div className="relative w-full h-full overflow-hidden">
                        <Spline
                            scene={scene}
                            onLoad={() => {
                                // Short delay before fading in to ensure geometry is actually ready
                                setTimeout(() => setIsLoaded(true), 200);
                            }}
                            className="w-full h-full spline-watermark-hider"
                            style={{
                                opacity: isLoaded ? 1 : 0,
                                transition: 'opacity 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
                                position: 'relative',
                                zIndex: 1,
                                transform: isLoaded ? 'scale(1)' : 'scale(1.05)', // Subtle zoom-in effect on load
                            }}
                        />

                        {/* HIGH-PRECISION WATERMARK HIDER */}
                        {isLoaded && (
                            <div className="absolute bottom-4 right-4 w-[140px] h-[35px] z-50 rounded-lg pointer-events-none backdrop-blur-3xl bg-zinc-900/40" />
                        )}
                    </div>
                </Suspense>
            )}
        </div>
    );
}
