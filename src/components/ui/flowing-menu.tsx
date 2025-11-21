"use client";

import React from 'react';
import { gsap } from 'gsap';

interface MenuItemProps {
  link: string;
  text: string;
  image: string;
}

interface FlowingMenuProps {
  items?: MenuItemProps[];
}

const FlowingMenu: React.FC<FlowingMenuProps> = ({ items = [] }) => {
  return (
    <div className="w-full h-full overflow-hidden">
      <nav className="flex flex-col h-full m-0 p-0">
        {items.map((item, idx) => (
          <MenuItem key={idx} {...item} />
        ))}
      </nav>
    </div>
  );
};

const MenuItem: React.FC<MenuItemProps> = ({ link, text, image }) => {
  const itemRef = React.useRef<HTMLDivElement>(null);
  const marqueeRef = React.useRef<HTMLDivElement>(null);
  const marqueeInnerRef = React.useRef<HTMLDivElement>(null);
  const marqueeAnimationRef = React.useRef<gsap.core.Tween | null>(null);

  const animationDefaults = { duration: 0.6, ease: 'expo' };

  const handleClick = (ev: React.MouseEvent<HTMLButtonElement>) => {
    ev.preventDefault();

    // Check if it's an internal link (starts with #)
    if (link.startsWith('#')) {
      const targetId = link.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        // Smooth scroll to the target element
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    } else {
      // For external links or different pages, use normal navigation
      window.location.href = link;
    }
  };

  const findClosestEdge = (mouseX: number, mouseY: number, width: number, height: number): 'top' | 'bottom' => {
    const topEdgeDist = Math.pow(mouseX - width / 2, 2) + Math.pow(mouseY, 2);
    const bottomEdgeDist = Math.pow(mouseX - width / 2, 2) + Math.pow(mouseY - height, 2);
    return topEdgeDist < bottomEdgeDist ? 'top' : 'bottom';
  };

  const startMarqueeAnimation = () => {
    // Use a small timeout to ensure DOM is ready
    setTimeout(() => {
      const marqueeContent = marqueeInnerRef.current?.querySelector('.marquee-content') as HTMLElement;
      if (!marqueeContent || !marqueeRef.current) {
        // Retry if element not found
        setTimeout(() => startMarqueeAnimation(), 50);
        return;
      }

      // Kill existing animation
      if (marqueeAnimationRef.current) {
        marqueeAnimationRef.current.kill();
      }

      // Get container width to calculate correct starting position
      const containerWidth = marqueeRef.current.offsetWidth;
      const contentWidth = marqueeContent.offsetWidth;
      
      // Start from right edge: position content so its left edge is at container's right edge
      // Since content is 400% of container (200% * 200%), we need to position it at 100% of container width
      // In terms of content's own width: (containerWidth / contentWidth) * 100 = 25%
      // But we want it slightly off-screen, so we use the container width directly
      const startX = containerWidth;
      
      // End position: move left by 50% of content width to create seamless loop
      const endX = -(contentWidth / 2);

      gsap.set(marqueeContent, { x: startX, clearProps: 'transform' });
      marqueeAnimationRef.current = gsap.to(marqueeContent, {
        x: endX,
        duration: 15,
        ease: 'none',
        repeat: -1,
      });
    }, 10);
  };

  const stopMarqueeAnimation = () => {
    if (marqueeAnimationRef.current) {
      marqueeAnimationRef.current.kill();
      marqueeAnimationRef.current = null;
    }
  };

  const handleMouseEnter = (ev: React.MouseEvent<HTMLElement>) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const edge = findClosestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);
    
    // Start marquee animation immediately
    startMarqueeAnimation();
    
    const tl = gsap.timeline({ defaults: animationDefaults });
    tl.set(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' })
      .set(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' })
      .to([marqueeRef.current, marqueeInnerRef.current], { y: '0%' });
  };

  const handleMouseLeave = (ev: React.MouseEvent<HTMLElement>) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    
    // Check if mouse is still within the item bounds
    const rect = itemRef.current.getBoundingClientRect();
    const mouseX = ev.clientX;
    const mouseY = ev.clientY;
    
    // If mouse is still within bounds, don't hide marquee
    if (
      mouseX >= rect.left &&
      mouseX <= rect.right &&
      mouseY >= rect.top &&
      mouseY <= rect.bottom
    ) {
      return;
    }
    
    const edge = findClosestEdge(mouseX - rect.left, mouseY - rect.top, rect.width, rect.height);

    stopMarqueeAnimation();

    const tl = gsap.timeline({ defaults: animationDefaults });
    tl.to(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' }).to(marqueeInnerRef.current, {
      y: edge === 'top' ? '101%' : '-101%'
    });
  };

  React.useEffect(() => {
    return () => {
      stopMarqueeAnimation();
    };
  }, []);

  const repeatedMarqueeContent = React.useMemo(() => {
    return Array.from({ length: 6 }).map((_, idx) => (
      <React.Fragment key={idx}>
        <span className="text-foreground uppercase font-normal text-xl md:text-2xl leading-tight px-4">
          {text}
        </span>
        <div
          className="w-24 h-16 md:w-32 md:h-20 mx-4 rounded-lg bg-cover bg-center shrink-0"
          style={{ backgroundImage: `url(${image})` }}
        />
      </React.Fragment>
    ));
  }, [text, image]);

  const [isHovered, setIsHovered] = React.useState(false);

  const handleMouseEnterWrapper = (ev: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(true);
    handleMouseEnter(ev);
  };

  const handleMouseLeaveWrapper = (ev: React.MouseEvent<HTMLDivElement>) => {
    handleMouseLeave(ev);
    // Only set hovered to false after a small delay to prevent flickering
    setTimeout(() => {
      if (!itemRef.current) return;
      const rect = itemRef.current.getBoundingClientRect();
      const mouseX = ev.clientX;
      const mouseY = ev.clientY;
      
      if (
        mouseX < rect.left ||
        mouseX > rect.right ||
        mouseY < rect.top ||
        mouseY > rect.bottom
      ) {
        setIsHovered(false);
      }
    }, 100);
  };

  return (
    <div 
      className={`flex-1 relative overflow-hidden text-center border-b border-border transition-colors ${
        isHovered ? 'bg-muted/30 dark:bg-muted/20' : 'bg-transparent'
      }`}
      ref={itemRef}
      onMouseEnter={handleMouseEnterWrapper}
      onMouseLeave={handleMouseLeaveWrapper}
    >
      <button
        className="flex items-center mx-auto justify-center h-full relative cursor-pointer uppercase no-underline font-semibold text-foreground text-xl md:text-2xl hover:text-primary transition-colors focus:text-primary focus-visible:text-primary pointer-events-auto bg-transparent border-none outline-none"
        onClick={handleClick}
        aria-label={`Navigate to ${text}`}
        type="button"
      >
        {text}
      </button>
      <div
        className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none bg-background translate-y-[101%]"
        ref={marqueeRef}
      >
        <div className="h-full w-[200%] flex" ref={marqueeInnerRef}>
          <div className="marquee-content flex items-center relative h-full w-[200%] will-change-transform">
            {repeatedMarqueeContent}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlowingMenu;
