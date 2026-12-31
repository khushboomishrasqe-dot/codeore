'use client';

import { useEffect, useRef, useState } from 'react';
import { Arrow } from './brand';
import { Kicker } from './ui';

const scenarios = [
  { label: 'Second tap', action: 'Place order', severity: 'High', issue: 'Duplicate order on repeated tap', steps: 'Select Place order twice.', expected: 'Only one order is recorded.', actual: 'The second tap adds another order.', resolution: 'Disable repeated submission after an order is accepted.' },
  { label: 'Form validation', action: 'Submit form', severity: 'High', issue: 'Invalid email accepted', steps: 'Enter an incomplete email and submit.', expected: 'The field explains what to fix.', actual: 'The form accepts the incomplete address.', resolution: 'Validate the address before accepting the form.' },
  { label: 'Text overflow', action: 'Switch to small screen', severity: 'Medium', issue: 'Text clipped on a narrow screen', steps: 'Switch to the small-screen preview.', expected: 'The full label wraps into view.', actual: 'Part of the action label is clipped.', resolution: 'Allow the label and its container to wrap.' },
  { label: 'Localization', action: 'Switch language', severity: 'Medium', issue: 'Mixed language after switching locale', steps: 'Change to Hindi.', expected: 'The status and action update together.', actual: 'The action stays in English.', resolution: 'Translate all strings from the selected locale.' },
  { label: 'Cart recovery', action: 'Simulate disconnect', severity: 'High', issue: 'Cart is lost after disconnect', steps: 'Simulate losing and regaining a connection.', expected: 'The shopper’s cart is still available.', actual: 'The cart comes back empty.', resolution: 'Restore the last saved cart on reconnect.' },
  { label: 'Loading & errors', action: 'Simulate failed load', severity: 'High', issue: 'Loading indicator stalls', steps: 'Simulate a failed request.', expected: 'The message explains the failure and offers retry.', actual: 'The loading state stays on screen.', resolution: 'Handle failures and offer a retry action.' },
  { label: 'Button states', action: 'Continue', severity: 'Medium', issue: 'Continue works before agreement', steps: 'Select Continue without checking the box.', expected: 'Continue is unavailable until the box is checked.', actual: 'The flow advances without agreement.', resolution: 'Tie the button’s disabled state to the checkbox.' },
];

export function QAPlayground() {
  const [index, setIndex] = useState(0);
  const [fixed, setFixed] = useState(false);
  const [count, setCount] = useState(0);
  const [email, setEmail] = useState('alex@');
  const [agreed, setAgreed] = useState(false);
  const [state, setState] = useState('');
  const timer = useRef<number | undefined>(undefined);
  const scenario = scenarios[index];
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function reset() {
    window.clearTimeout(timer.current);
    setCount(0); setEmail('alex@'); setAgreed(false); setState('');
  }

  function run() {
    if (index === 0) {
      setCount(current => current + 1);
      return;
    }
    if (index === 1) {
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      setState(fixed && !valid ? 'Enter an email address like name@example.com.' : 'Address accepted in the simulation.');
      return;
    }
    if (index === 5) {
      if (state === 'Couldn’t load. Try again.') { setState('Loaded on retry.'); return; }
      setState('Loading…');
      if (fixed) timer.current = window.setTimeout(() => setState('Couldn’t load. Try again.'), 450);
      return;
    }
    setState('complete');
  }

  return <div className="qa">
    <div className="section-head qa-head"><div><Kicker>Inside quality assurance</Kicker><h2>Good experiences.<br/><em>No surprises.</em></h2></div><p>Try a common software issue. Switch to After and run the same interaction again.</p></div>
    <div className="qa-choices" aria-label="Testing scenarios">{scenarios.map((item, i) => <button type="button" key={item.label} aria-pressed={index === i} onClick={() => { reset(); setIndex(i); }}>{item.label}</button>)}</div>
    <div className="qa-layout">
      <div className="qa-simulation">
        <div className="qa-top"><span>Interaction simulator</span><div className="mode-toggle" aria-label="Before and after">
          <button type="button" aria-pressed={!fixed} onClick={() => { reset(); setFixed(false); }}>Before</button>
          <button type="button" aria-pressed={fixed} onClick={() => { reset(); setFixed(true); }}>After</button>
        </div></div>
        <div className="qa-device">
          <span className="eyebrow"><span/> {scenario.label}</span>
          {index === 0 && <><h3>Your order</h3><p role="status">{count} {count === 1 ? 'order' : 'orders'} recorded</p></>}
          {index === 1 && <><label htmlFor="qa-email">Email address</label><input id="qa-email" value={email} onChange={event => setEmail(event.target.value)}/><p role="status">{state || 'Try the sample address.'}</p></>}
          {index === 2 && <><h3>Shipping details</h3><p className={state ? 'narrow-example ' + (fixed ? 'wraps' : 'clips') : ''}>Review shipping information</p></>}
          {index === 3 && <><h3 lang={state ? 'hi' : 'en'}>{state ? 'आपका ऑर्डर तैयार है' : 'Your order is ready'}</h3>{state && <p lang={fixed ? 'hi' : 'en'}>{fixed ? 'ऑर्डर देखें' : 'View order'}</p>}</>}
          {index === 4 && <><h3>Shopping bag</h3><p role="status">{state ? (fixed ? 'Connection restored. 2 items in your bag.' : 'Connection restored. Your bag is empty.') : '2 items in your bag'}</p></>}
          {index === 5 && <><h3>Activity feed</h3><p role="status">{state || 'Ready to load'}</p></>}
          {index === 6 && <><h3>Preferences</h3><label className="qa-check"><input type="checkbox" checked={agreed} onChange={event => setAgreed(event.target.checked)}/> Use these preferences</label><p role="status">{state ? 'Preferences saved.' : 'Confirm to continue.'}</p></>}
          <button className="button primary" type="button" disabled={(index === 0 && fixed && count > 0) || (index === 6 && fixed && !agreed) || (index === 5 && state === 'Loading…')} onClick={run}>
            {index === 5 && state === 'Couldn’t load. Try again.' ? 'Retry' : scenario.action} <Arrow/>
          </button>
          <button type="button" className="qa-reset plain-link" onClick={reset}>Reset</button>
        </div>
      </div>
      <div className="qa-report"><div className="qa-top"><span>Illustrative QA report</span><span>QA / 00{index + 1}</span></div>
        <dl>{[
          ['Issue', scenario.issue], ['Severity', scenario.severity], ['Reproduction', scenario.steps], ['Expected', scenario.expected],
          ['Actual', scenario.actual], ['Resolution', scenario.resolution], ['Retest status', fixed ? 'Corrected behavior available to test' : 'Issue reproduced in Before mode'],
        ].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>
    </div>
  </div>;
}

