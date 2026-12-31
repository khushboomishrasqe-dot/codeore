'use client';

import { useState } from 'react';
import { Kicker } from './ui';

const route = [0, 1, 4, 7, 8];

export function GameCheck() {
  const [position, setPosition] = useState(0);
  const [misses, setMisses] = useState(0);
  const [finished, setFinished] = useState(false);

  function play(index: number) {
    if (finished) return;
    if (index !== route[position]) { setMisses(current => current + 1); return; }
    if (position === route.length - 1) { setFinished(true); return; }
    setPosition(current => current + 1);
  }

  return <div className="game-check">
    <div><Kicker>Game testing example</Kicker><h2>Check every input.</h2><p>Select each highlighted tile to complete the route. The input log includes any taps outside the route.</p></div>
    <div className="game-console">
      <div className="mock-top"><span>Input test</span><span>{finished ? 'Complete' : 'Step ' + (position + 1) + ' / ' + route.length}</span></div>
      <div className="game-board">
        {Array.from({ length: 9 }, (_, index) => <button type="button" key={index} aria-label={'Tile ' + (index + 1) + (index === route[position] && !finished ? ', next' : '')} onClick={() => play(index)} disabled={finished}
          className={index === route[position] && !finished ? 'next' : route.slice(0, position + (finished ? 1 : 0)).includes(index) ? 'visited' : ''}>{index + 1}</button>)}
      </div>
      <p role="status">{finished ? 'Route complete. ' : ''}Accepted inputs {position + (finished ? 1 : 0)} · Other inputs {misses}</p>
      <button type="button" className="plain-link" onClick={() => { setPosition(0); setMisses(0); setFinished(false); }}>Reset input test</button>
    </div>
  </div>;
}
