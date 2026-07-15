import React from "react";

export const MagicBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 w-full h-full overflow-hidden bg-[#0a0c14] pointer-events-none select-none">
      {/* Orb 1: Pastel Purple / Violet */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] rounded-full bg-violet-600/15 mix-blend-screen filter blur-[80px] sm:blur-[120px] orb-magic-1"></div>
      
      {/* Orb 2: Pastel Amber / Gold */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] rounded-full bg-amber-600/10 mix-blend-screen filter blur-[80px] sm:blur-[120px] orb-magic-2"></div>

      {/* Subtle Grid overlay for texture */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
      ></div>
    </div>
  );
};

export default MagicBackground;
