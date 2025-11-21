import React from "react";
import { LoaderCircle } from "lucide-react";

interface LoaderProps {
  title?: string;
}

const LoaderComponent = ({ title }: LoaderProps) => {
  return (
    <div className="state-card-loading">
      <LoaderCircle className="spin" size={32} aria-hidden="true" />
      <p>{title}</p>
    </div>
  );
};

export default LoaderComponent;
