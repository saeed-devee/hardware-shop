import Lenis from "lenis";
import "lenis/dist/lenis.css";

import { useEffect } from "react";

const SmoothScroll = () => {
    useEffect(() => {
        const lenisScroll = new Lenis({
            easing: (t) => 1 - Math.pow(1 - t, 4)
        });

        let rafId: number;

        function raf(time: number) {
            lenisScroll.raf(time);
            rafId = requestAnimationFrame(raf)
        }

        rafId = requestAnimationFrame(raf)

        return () => {
            cancelAnimationFrame(rafId);
            lenisScroll.destroy()
        }
    }, []);

    return null
}

export default SmoothScroll;