'use client';

import type { Category } from '@/db/schema';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const categories: { key: Category; label: string }[] = [
  // ... (rest of the component is unchanged)
  { key: 'phrase', label: 'Phrases' },
  { key: 'quote', label: 'Quotes' },
  { key: 'tweet', label: 'Tweets' },
  { key: 'paragraph', label: 'Paragraph' },
  { key: 'monologue', label: 'Monologues' },
  { key: 'speech', label: 'Speeches' },
];

export function CategoryTabs() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeCategory = (searchParams.get('category') as Category) || 'phrase';

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [hoverStyle, setHoverStyle] = useState({});
  const [activeStyle, setActiveStyle] = useState({ left: '0px', width: '0px' });
  const tabRefs = useRef<(HTMLDivElement | null)[]>([]);

  const activeIndex = categories.findIndex((cat) => cat.key === activeCategory);

  useEffect(() => {
    if (hoveredIndex !== null) {
      const hoveredElement = tabRefs.current[hoveredIndex];
      if (hoveredElement) {
        const { offsetLeft, offsetWidth } = hoveredElement;
        setHoverStyle({
          left: `${offsetLeft}px`,
          width: `${offsetWidth}px`,
        });
      }
    }
  }, [hoveredIndex]);

  useEffect(() => {
    const activeElement = tabRefs.current[activeIndex];
    if (activeElement) {
      const { offsetLeft, offsetWidth } = activeElement;
      setActiveStyle({
        left: `${offsetLeft}px`,
        width: `${offsetWidth}px`,
      });
    }
  }, [activeIndex]);

  useEffect(() => {
    requestAnimationFrame(() => {
      const activeElement = tabRefs.current[activeIndex];
      if (activeElement) {
        const { offsetLeft, offsetWidth } = activeElement;
        setActiveStyle({
          left: `${offsetLeft}px`,
          width: `${offsetWidth}px`,
        });
      }
    });
  }, [activeIndex]);

  const handleTabClick = (category: Category) => {
    const params = new URLSearchParams(searchParams);
    params.set('category', category);
    router.push(`/?${params.toString()}`);
  };

  return (
    <div className="flex justify-center w-full">
      <div className="relative">
        <div
          className="absolute h-[30px] transition-all duration-300 ease-out bg-white/10 rounded-[6px] flex items-center"
          style={{
            ...hoverStyle,
            opacity: hoveredIndex !== null ? 1 : 0,
          }}
        />
        <div
          className="absolute bottom-[-6px] h-[2px] bg-white transition-all duration-300 ease-out"
          style={activeStyle}
        />
        <div className="relative flex space-x-[6px] items-center">
          {categories.map(({ key, label }, index) => (
            <div
              key={key}
              ref={(el) => (tabRefs.current[index] = el)}
              className={`px-3 py-2 cursor-pointer transition-colors duration-300 h-[30px] ${
                activeCategory === key ? 'text-white' : 'text-gray-400'
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoverStyle({})}
              onClick={() => handleTabClick(key)}
            >
              <div className="text-sm font-medium leading-5 whitespace-nowrap flex items-center justify-center h-full">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
