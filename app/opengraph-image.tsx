import { ImageResponse } from 'next/og';

export const alt = 'Green Ship Technologies – Your Partner in Maritime Innovation';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #0a1e3c 0%, #0f3a5f 60%, #0d9488 100%)',
          color: 'white',
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, textTransform: 'uppercase', color: '#5eead4', display: 'flex' }}>
          Since 2009 · Navi Mumbai, India
        </div>
        <div style={{ fontSize: 80, fontWeight: 700, marginTop: 24, lineHeight: 1.1, display: 'flex' }}>
          Green Ship Technologies
        </div>
        <div style={{ fontSize: 36, marginTop: 28, color: '#e2e8f0', display: 'flex' }}>
          Marine software · Ship design · Surveys · Flag registration · Offshore engineering
        </div>
      </div>
    ),
    size,
  );
}
