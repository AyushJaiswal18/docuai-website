export default function Logo({ className = "w-8 h-8 sm:w-10 sm:h-10" }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 200 200" 
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      {/* Document shape - adapted for dark theme */}
      <path 
        d="M50 20 L110 20 L150 60 L150 180 L50 180 Z" 
        fill="rgba(255, 255, 255, 0.1)" 
        stroke="rgba(255, 255, 255, 0.3)" 
        strokeWidth="4"
      />
      
      {/* Fold corner */}
      <path 
        d="M110 20 L110 60 L150 60" 
        fill="rgba(255, 255, 255, 0.05)" 
        stroke="rgba(255, 255, 255, 0.3)" 
        strokeWidth="4"
      />
      
      {/* Left arrow */}
      <path 
        d="M75 90 L65 100 L75 110" 
        fill="none" 
        stroke="#a855f7" 
        strokeWidth="5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      
      {/* Right arrow */}
      <path 
        d="M125 90 L135 100 L125 110" 
        fill="none" 
        stroke="#a855f7" 
        strokeWidth="5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      
      {/* Center circle */}
      <circle 
        cx="100" 
        cy="100" 
        r="8" 
        fill="#a855f7"
      />
      
      {/* Bottom lines */}
      <line 
        x1="70" 
        y1="140" 
        x2="130" 
        y2="140" 
        stroke="rgba(255, 255, 255, 0.4)" 
        strokeWidth="4" 
        strokeLinecap="round"
      />
      <line 
        x1="70" 
        y1="155" 
        x2="110" 
        y2="155" 
        stroke="rgba(255, 255, 255, 0.4)" 
        strokeWidth="4" 
        strokeLinecap="round"
      />
    </svg>
  )
}

