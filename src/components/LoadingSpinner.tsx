import React from "react";

type SpinnerProps = {
  size?: number;
  color?: string;
  thickness?: number;
};

const LoadingSpinner: React.FC<SpinnerProps> = ({
  size = 40,
  color = "#3498db",
  thickness = 4
}) => {
  const style: React.CSSProperties = {
    width: size,
    height: size,
    border: `${thickness}px solid rgba(0,0,0,0.1)`,
    borderTop: `${thickness}px solid ${color}`,
    borderRadius: "50%",
    animation: "spin 1s linear infinite"
  };

  return (
    <div style={{display:'flex', gap:'20px', justifyContent: 'center', alignItems: 'center' }}>
      <div style={style} />
      <strong>Loading</strong>
      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default LoadingSpinner;