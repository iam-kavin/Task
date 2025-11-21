import Tooltip from '@mui/material/Tooltip';
import { PropsWithChildren, useEffect, useRef, useState } from 'react';

type Props = {
  title: string;
  className?: string;
};

export const OverflowTooltip = ({ title, className, children }: PropsWithChildren<Props>) => {
  const textRef = useRef<HTMLSpanElement | null>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    const element = textRef.current;
    if (!element) {
      return;
    }

    const checkOverflow = () => {
      setIsOverflowing(element.scrollWidth > element.clientWidth);
    };

    checkOverflow();

    const resizeObserver = new ResizeObserver(checkOverflow);
    resizeObserver.observe(element);

    return () => {
      resizeObserver.disconnect();
    };
  }, [title]);

  return (
    <Tooltip
      title={title}
      disableFocusListener={!isOverflowing}
      disableHoverListener={!isOverflowing}
      disableTouchListener={!isOverflowing}
    >
      <span ref={textRef} className={className}>
        {children}
      </span>
    </Tooltip>
  );
};

