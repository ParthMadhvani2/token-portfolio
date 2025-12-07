import React from "react";

interface LoadingProps {
  variant?: "spinner" | "skeleton";
  count?: number;
}

export const Loading: React.FC<LoadingProps> = ({
  variant = "spinner",
  count = 5,
}) => {
  if (variant === "skeleton") {
    return (
      <div className="space-y-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="h-12 bg-slate-800 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-4 border-slate-800"></div>
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-lime-500 animate-spin"></div>
      </div>
    </div>
  );
};

export default Loading;
