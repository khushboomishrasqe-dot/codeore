'use client';

import { useEffect, useRef, useState } from 'react';
import { Arrow, Mark } from './brand';
import { Kicker } from './ui';

const beats = [
  ['Form', 'Every product begins with an idea.'],
  ['Structure', 'Give the idea a shape.'],
  ['Website', 'Make the first visit count.'],
  ['Mobile', 'Take it into the real world.'],
  ['Quality', 'Test the moments people remember.'],
  ['Launch', 'Give the world a reason to look.'],
  ['CodeOren', 'Bring it all together.'],
];

export function ScrollStory() {
  const root = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const index = Math.min(beats.length - 1, Math.floor(progress * beats.length));
  useEffect(() => {
    const update = () => {
      const rect = root.current?.getBoundingClientRect();
      if (rect && innerWidth >= 900 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setProgress(Math.min(1, Math.max(0, -rect.top / (rect.height - innerHeight))));
      }
    };
    update();
    const resume = () => {
      if (innerWidth >= 900 && !matchMedia('(prefers-reduced-motion: reduce)').matches) setSelected(null);
      update();
    };
    addEventListener('scroll', resume, { passive: true });
    addEventListener('resize', update);
    return () => { removeEventListener('scroll', resume); removeEventListener('resize', update); };
  }, []);
  const phase = selected ?? index;
  return <section ref={root} className="story dark" data-tone="dark" aria-label="From idea to launch">
    <div className="story-sticky wrap">
      <div className="story-copy"><Kicker>From idea to launch</Kicker><h2>{beats[phase][1]}</h2>
        <div className="story-steps" aria-label="Story stages">
          {beats.map(([label], i) => <button type="button" aria-pressed={phase === i} key={label} onClick={() => setSelected(i)}>{label}</button>)}
        </div>
      </div>
      <div className={'story-art beat-' + phase}>
        <div className="blueprint" aria-hidden="true">{phase===0?"01 / Sketch":phase===1?"02 / Prototype":phase===6?"CodeOren":""}</div>
        {phase >= 2 && phase <= 5 && <div key={phase} className={'story-product product-' + phase}>
          <div className="mock-top"><Mark size={18}/>{beats[phase][0]}<span>•••</span></div>
          <div className="story-product-body">
            {phase === 2 && <><b>Your idea,<br/>on the web.</b><span className="mock-lozenge">Explore <Arrow diagonal/></span></>}
            {phase === 3 && <><b>Good to go.</b><div className="app-lines"><span>Today’s activity</span><span>Recent updates</span></div></>}
            {phase === 4 && <><b>Ready for launch.</b><div className="app-lines"><span>✓ Checkout recovery</span><span>✓ Mobile navigation</span><span>✓ Form validation</span></div></>}
            {phase === 5 && <><b>Meet your<br/>next big idea.</b><Mark size={55}/></>}
          </div>
        </div>}
      </div>
      <div className="story-meter" aria-hidden="true"><i style={{ width: ((phase + 1) / beats.length * 100) + '%' }}/></div>
    </div>
  </section>;
}




