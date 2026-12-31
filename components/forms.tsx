'use client';

import { useRef, useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { brand, services as catalog } from '../lib/content';
import { budgetOptions, enquirySchema, featureOptions, goalOptions, styleOptions, timelineOptions } from '../lib/enquiry';
import { Arrow } from './brand';

type FieldState = {
  name: string; email: string; consent: boolean; companyWebsite: string; business: string; website: string;
  message: string; goal: string; services: string[]; style: string; features: string[]; budget: string; timeline: string;
};
type FormType = 'demo' | 'contact' | 'planner';
const empty: FieldState = { name: '', email: '', consent: false, companyWebsite: '', business: '', website: '', message: '', goal: '', services: [], style: '', features: [], budget: '', timeline: '' };
const steps = [
  'What are you looking to build?', 'Tell us about your business.', 'Select the services you need.',
  'Choose a visual direction.', 'What features do you need?', 'What budget are you working with?',
  'When would you like to launch?', 'How can we reach you?', 'Review your project brief.',
];

function summary(type: FormType, data: FieldState) {
  const top = [['Name', data.name], ['Email', data.email]];
  if (type === 'contact') return [...top, ['Message', data.message]];
  if (type === 'demo') return [...top, ['Business', data.business], ['Website', data.website], ['About your business', data.message]];
  return [
    ['Project', data.goal], ['Business', data.business], ['About your business', data.message], ['Services', data.services.join(', ')],
    ['Visual direction', data.style], ['Features', data.features.join(', ')], ['Budget', data.budget], ['Timeline', data.timeline], ...top,
  ];
}

function choices(d:FieldState){
 return [...featureOptions,...(d.goal==='Mobile app'||d.services.includes('Mobile apps')?['Push notifications','Offline support']:[]),...(d.goal==='Testing'||d.services.includes('Quality assurance')?['Regression checks','Localization coverage','Device and browser matrix']:[])]
}
export function EnquiryForm({ type, service, configured }: { type: FormType; service?: string; configured: boolean }) {
  const [data, setData] = useState<FieldState>(() => ({ ...empty, services: service ? [service] : [] }));
  const [step, setStep] = useState(0);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const planner = type === 'planner';
  const review = planner && step === 8;
  const fields = summary(type, data);
  const featureList=choices(data)
  const checkpoint=useRef<FieldState>(empty)
  useEffect(()=>{
    if(type!=='demo')return
    try{
      const business=sessionStorage.getItem('demo-brand')
      if(business){sessionStorage.removeItem('demo-brand');requestAnimationFrame(()=>setData(d=>d.business?d:{...d,business}))}
    }catch{}
  },[type])
  function set<K extends keyof FieldState>(key: K, value: FieldState[K]) {
    setData(current=>{
      const next={...current,[key]:value}
      if(key==='goal' && current.goal!==value && current.goal){
       const implied: Record<string,string>={'Mobile app':'Mobile apps','New website':'Web experiences',Testing:'Quality assurance','Custom software':'Custom software'}
       next.services=next.services.filter(s=>s!==implied[current.goal])
       if(implied[next.goal]&&!next.services.includes(implied[next.goal]))next.services=[...next.services,implied[next.goal]]
      }
      next.features=next.features.filter(f=>choices(next).includes(f))
      return next
    });
    setError('');
    setStatus('');
  }

  function move(next: number) {
    setStep(next); setError(''); setStatus('');
    requestAnimationFrame(() => heading.current?.focus());
  }

  function download() {
    const brief = [brand.name + ' / ' + (type === 'planner' ? 'Project brief' : 'Enquiry'), ...fields.filter(([, value]) => value).map(([label, value]) => label + ': ' + value)].join('\r\n\r\n');
    const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'codeoren-' + (type === 'planner' ? 'project-brief' : 'enquiry') + '.txt';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus('Your download was requested.');
  }

  function stepComplete() {
    if (step === 0) return !!data.goal;
    if (step === 1) return data.business.trim().length >= 2;
    if (step === 2) return !!data.services.length;
    if (step === 3) return !!data.style;
    if (step === 5) return !!data.budget;
    if (step === 6) return !!data.timeline;
    if (step === 7) return data.name.trim().length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()) && data.consent;
    return true;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (planner && !review) {
      if (!stepComplete()) { setError('Complete this step to continue.'); return; }
      move(editing ? 8 : step + 1);
      setEditing(false);
      return;
    }
    const parsed = enquirySchema.safeParse({ ...data, type });
    if (!parsed.success) { setError('Check the required fields and your email address.'); return; }
    if (!configured) { download(); return; }
    if (sending || sent) return;
    setSending(true);
    setError('');
    try {
      const response = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(parsed.data) });
      const result = await response.json() as { message: string };
      if (!response.ok) { setError(result.message); return; }
      setSent(true);
      setStatus(result.message);
    } catch { setError('Delivery couldn’t be confirmed. Download a copy or try again.'); }
    finally { setSending(false); }
  }

  const text = (key: 'name' | 'email' | 'business' | 'website', label: string, required = true) => <label key={key}>{label}
    <input type={key === 'email' ? 'email' : 'text'} autoComplete={{ name: 'name', email: 'email', business: 'organization', website: 'url' }[key]}
      value={data[key]} onChange={event => set(key, event.target.value)} maxLength={key === 'email' ? 254 : key === 'website' ? 200 : 120} required={required} minLength={required ? 2 : undefined}/>
  </label>;
  const message = (required = false) => <label>{required ? 'How can we help?' : 'Tell us a little about your business (optional)'}
    <textarea value={data.message} onChange={event => set('message', event.target.value)} rows={4} required={required} minLength={required ? 10 : undefined} maxLength={1200}/>
  </label>;
  const contacts = <div className="form-two">{text('name', 'Your name')}{text('email', 'Email address')}</div>;
  const consent = <label className="consent"><input type="checkbox" checked={data.consent} onChange={event => set('consent', event.target.checked)} required/>
    <span>I agree to the <a href="/privacy" target="_blank" rel="noreferrer">privacy policy</a> and to being contacted about this enquiry.</span>
  </label>;
  const select = (key: 'goal' | 'services' | 'style' | 'features' | 'budget' | 'timeline', options: string[]) => <div className="form-options" aria-label={steps[step]}>
    {options.map(option => {
      const values = data[key];
      const active = Array.isArray(values) ? values.includes(option) : values === option;
      return <button key={option} type="button" aria-pressed={active} onClick={() => {
        if (key === 'services' || key === 'features') set(key, active ? data[key].filter(value => value !== option) : [...data[key], option]);
        else set(key, option);
      }}>{option}{active ? <span aria-hidden="true">✓</span> : null}</button>;
    })}
  </div>;

  return <form className="enquiry-form" onSubmit={submit}>
    {planner && <div className="planner-progress"><span>Step {step + 1} of 9</span><progress value={step + 1} max={9} aria-label="Planner progress"/></div>}
    <h2 tabIndex={-1} ref={heading}>{planner ? steps[step] : type === 'demo' ? 'Request a homepage concept' : 'Send an enquiry'}</h2>
    {!configured && <p className="delivery-note">Online delivery is unavailable. Download your {planner ? 'brief' : 'enquiry'} when it’s ready.</p>}
    <fieldset disabled={sending || sent} className="form-fields">
      <legend className="screen-reader">{planner ? steps[step] : 'Enquiry details'}</legend>
      <div className="honeypot" aria-hidden="true"><label>Company website confirmation<input tabIndex={-1} autoComplete="off" value={data.companyWebsite} onChange={event => set('companyWebsite', event.target.value)}/></label></div>
      {!planner && <>{contacts}{type === 'demo' && <div className="form-two">{text('business', 'Business name')}{text('website', 'Current website (optional)', false)}</div>}{message(type === 'contact')}{consent}</>}
      {planner && step === 0 && select('goal', goalOptions)}
      {planner && step === 1 && <>{text('business', 'Business or idea name')}{message()}</>}
      {planner && step === 2 && select('services', catalog.map(entry => entry.name))}
      {planner && step === 3 && select('style', styleOptions)}
      {planner && step === 4 && select('features', featureList)}
      {planner && step === 5 && select('budget', budgetOptions)}
      {planner && step === 6 && select('timeline', timelineOptions)}
      {planner && step === 7 && <>{contacts}{consent}</>}
      {review && <dl className="review-list">{fields.map(([label, value], i) => <div key={label}><dt>{label}</dt><dd>{value || '—'}</dd><dd><button aria-label={'Edit ' + label} type="button" onClick={() => { checkpoint.current=data; setEditing(true); move([0, 1, 1, 2, 3, 4, 5, 6, 7, 7][i]); }}>Edit</button></dd></div>)}</dl>}
    </fieldset>
    {error && <p className="form-error" role="alert">{error}</p>}
    {status && <p className="form-status" role="status">{status}</p>}
    <div className="form-actions">
      {planner && step > 0 && !sent && <button className="button secondary" type="button" disabled={sending} onClick={() => { if(editing)setData(checkpoint.current); move(editing ? 8 : step - 1); setEditing(false); }}>Back</button>}
      {!sent && <button className="button primary" type="submit" disabled={sending}>{sending ? 'Sending…' : planner && !review ? (editing || step === 7 ? 'Review brief' : 'Continue') : configured ? (planner ? 'Send project brief' : 'Send enquiry') : (planner ? 'Download project brief' : 'Download enquiry')}<Arrow diagonal/></button>}
      {(review && configured || error && (!planner || review) || sent) && <button className="button secondary" type="button" onClick={download}>Download a copy ↓</button>}
    </div>
  </form>;
}
