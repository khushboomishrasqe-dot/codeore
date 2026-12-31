import { ImageResponse } from 'next/og';

export const alt = 'CodeOren. You imagine it. We build it.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: '#101014', color: '#F4F1EA', padding: '80px', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 62, left: 80, fontSize: 38, fontWeight: 700 }}>CodeOren</div>
      <div style={{ position: 'absolute', right: 76, width: 405, height: 405, border: '42px solid #FF541F', borderRightColor: '#101014', borderRadius: 250, transform: 'rotate(-22deg)' }}/>
      <div style={{ display: 'flex', flexDirection: 'column', fontSize: 87, lineHeight: 1.05, letterSpacing: -4, fontWeight: 700 }}><span>You imagine it.</span><span style={{ color: '#FF541F' }}>We build it.</span></div>
      <div style={{ position: 'absolute', bottom: 62, left: 80, fontSize: 24 }}>Creative technology studio · Hyderabad, India</div>
    </div>, size
  );
}
