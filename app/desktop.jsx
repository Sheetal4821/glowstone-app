// Glowstone App — desktop variant (simpler, wider, marketing-app hybrid)
(function () {
const { SLABS: DSLABS, COLLECTIONS: DCOLS, DEALERS: DDEALERS, CARE_TIPS: DCARE, CATALOGS: DCATS } = window.GS_DATA;
const { Eyebrow: DEye, Wordmark: DWord } = window.GS_SCREENS_1;

function DesktopApp({ state, setState, dir }) {
  const [route, setRoute] = React.useState('home');
  const [slabId, setSlabIdLocal] = React.useState('luminous-gold');
  const nav = (r) => setRoute(r);
  const slab = DSLABS.find(s => s.id === slabId) || DSLABS[0];

  return (
    <div className={'gs-app dir-' + dir} style={{
      width: '100%', height: '100%',
      background: 'var(--app-bg)', color: 'var(--app-ink)',
      display: 'flex', flexDirection: 'column', overflow: 'hidden',
    }}>
      {/* top nav */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '18px 40px', borderBottom: '1px solid var(--app-line-2)',
        background: 'var(--app-bg)', position: 'relative', zIndex: 5,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
          <DWord size={14} />
          <nav style={{ display: 'flex', gap: 26 }}>
            {[
              { k: 'home', label: 'Home' },
              { k: 'browse', label: 'Collections' },
              { k: 'visualizer', label: 'Visualizer' },
              { k: 'dealers', label: 'Dealers' },
              { k: 'catalogs', label: 'Catalogs' },
              { k: 'care', label: 'Care' },
            ].map(l => (
              <button key={l.k} onClick={() => nav(l.k)} style={{
                fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
                color: route === l.k ? 'var(--app-accent-2)' : 'var(--app-ink-2)',
                paddingBottom: 4,
                borderBottom: route === l.k ? '1px solid var(--app-accent-2)' : '1px solid transparent',
              }}>{l.label}</button>
            ))}
          </nav>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <input placeholder="Search surfaces…" className="gs-input" style={{
            borderBottom: '1px solid var(--app-line)', fontSize: 12, width: 180, padding: '6px 0',
          }} />
          <button className="gs-btn" style={{ padding: '10px 18px', fontSize: 11 }} onClick={() => nav('quote')}>Request sample</button>
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--app-accent-2)', color: '#0f0f0f',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600 }}>PS</div>
        </div>
      </div>

      {/* body */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {route === 'home' && <DtHome nav={nav} setSlabIdLocal={setSlabIdLocal} />}
        {route === 'browse' && <DtBrowse nav={nav} setSlabIdLocal={setSlabIdLocal} />}
        {route === 'detail' && <DtDetail slab={slab} nav={nav} />}
        {route === 'visualizer' && <DtVisualizer slab={slab} setSlabIdLocal={setSlabIdLocal} />}
        {route === 'dealers' && <DtDealers />}
        {route === 'catalogs' && <DtCatalogs />}
        {route === 'care' && <DtCare />}
        {route === 'quote' && <DtQuote slab={slab} nav={nav} />}
      </div>
    </div>
  );
}

function DtHome({ nav, setSlabIdLocal }) {
  return (
    <div>
      {/* hero */}
      <div style={{ position: 'relative', height: 520, overflow: 'hidden' }}>
        <img src="assets/imagery/app-countertop.jpg" className="gs-cover" />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(0,0,0,0.55) 0%, transparent 60%)' }} />
        <div style={{ position: 'absolute', left: 60, top: '50%', transform: 'translateY(-50%)', maxWidth: 520, color: '#f5f0ea' }}>
          <div style={{ fontSize: 11, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#c9a962', marginBottom: 14 }}>Signature · 2026</div>
          <h1 style={{ fontSize: 58, fontWeight: 300, lineHeight: 1.05, marginBottom: 22 }}>
            Light, held<br/>in <em style={{ fontStyle: 'italic', color: '#d4b872' }}>stone</em>
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.8, color: 'rgba(245,240,234,0.85)', marginBottom: 28, maxWidth: 400 }}>
            Eight new engineered-quartz surfaces, quarried in Rajasthan and finished in our Gujarat atelier.
          </p>
          <div style={{ display: 'flex', gap: 14 }}>
            <button className="gs-btn" onClick={() => nav('browse')} style={{ background: '#f5f0ea', color: '#0f0f0f' }}>Explore collection</button>
            <button className="gs-btn is-ghost" style={{ borderColor: 'rgba(245,240,234,0.3)', color: '#f5f0ea' }} onClick={() => nav('visualizer')}>Open visualizer</button>
          </div>
        </div>
      </div>

      {/* featured grid */}
      <div style={{ padding: '72px 60px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div>
          <DEye>Featured surfaces</DEye>
          <h2 style={{ fontSize: 36, fontWeight: 300, marginTop: 10, color: 'var(--app-ink)' }}>The 2026 edit</h2>
        </div>
        <button onClick={() => nav('browse')} style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--app-ink-2)' }}>View all →</button>
      </div>
      <div style={{ padding: '0 60px 72px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        {DSLABS.slice(0, 4).map(s => (
          <button key={s.id} onClick={() => { setSlabIdLocal(s.id); nav('detail'); }} style={{ textAlign: 'left' }}>
            <div style={{ aspectRatio: '4/5', borderRadius: 'var(--app-radius-md)', overflow: 'hidden', marginBottom: 14, background: 'var(--app-surface-2)' }}>
              <img src={s.slab} className="gs-cover" />
            </div>
            <div style={{ fontSize: 16, color: 'var(--app-ink)', fontWeight: 500, marginBottom: 4 }}>{s.name}</div>
            <div style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--app-ink-3)' }}>{s.collection} · {s.series}</div>
          </button>
        ))}
      </div>

      {/* split feature */}
      <div style={{ padding: '0 60px 72px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
        <div>
          <DEye>Room visualizer</DEye>
          <h2 style={{ fontSize: 40, fontWeight: 300, marginTop: 12, marginBottom: 18, color: 'var(--app-ink)', lineHeight: 1.1 }}>
            See any slab<br/>in your <em style={{ color: 'var(--app-accent-2)', fontStyle: 'italic', fontWeight: 400 }}>own space</em>
          </h2>
          <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--app-ink-2)', marginBottom: 24, maxWidth: 420 }}>
            Upload a photo of your kitchen, bathroom or commercial interior, and place any of our 46 surfaces onto countertops, vanities or walls.
          </p>
          <button className="gs-btn" onClick={() => nav('visualizer')}>Open the visualizer</button>
        </div>
        <div style={{ aspectRatio: '4/3', borderRadius: 'var(--app-radius-lg)', overflow: 'hidden', background: 'var(--app-surface-2)' }}>
          <img src="assets/imagery/app-vanity.jpg" className="gs-cover" />
        </div>
      </div>

      {/* collections rail */}
      <div style={{ padding: '0 60px 32px' }}><DEye>Browse by collection</DEye></div>
      <div style={{ padding: '0 60px 72px', display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 14 }}>
        {DCOLS.map(c => (
          <button key={c.id} onClick={() => nav('browse')} style={{
            padding: '24px 14px', background: 'var(--app-surface)', border: '1px solid var(--app-line-2)',
            borderRadius: 'var(--app-radius-md)', textAlign: 'left',
          }}>
            <div style={{ fontSize: 14, color: 'var(--app-ink)', fontWeight: 500, marginBottom: 4 }}>{c.label}</div>
            <div style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--app-ink-3)' }}>{c.count} surfaces</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function DtBrowse({ nav, setSlabIdLocal }) {
  const [filter, setFilter] = React.useState('All');
  const filters = ['All', ...DCOLS.map(c => c.label)];
  const filtered = filter === 'All' ? DSLABS : DSLABS.filter(s => s.collection === filter);
  return (
    <div style={{ padding: '48px 60px 80px' }}>
      <DEye>All surfaces</DEye>
      <h1 style={{ fontSize: 44, fontWeight: 300, color: 'var(--app-ink)', marginTop: 12, marginBottom: 28 }}>The complete collection</h1>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} className={'gs-pill' + (f === filter ? ' is-active' : '')}>{f}</button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
        {filtered.map(s => (
          <button key={s.id} onClick={() => { setSlabIdLocal(s.id); nav('detail'); }} style={{ textAlign: 'left' }}>
            <div style={{ aspectRatio: '4/5', borderRadius: 'var(--app-radius-md)', overflow: 'hidden', marginBottom: 14, background: 'var(--app-surface-2)' }}>
              <img src={s.slab} className="gs-cover" />
            </div>
            <div style={{ fontSize: 16, color: 'var(--app-ink)', fontWeight: 500, marginBottom: 4 }}>{s.name}</div>
            <div style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--app-ink-3)' }}>{s.collection}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function DtDetail({ slab, nav }) {
  const slides = [
    { src: slab.slab, label: 'Slab' },
    ...(slab.render ? [{ src: slab.render, label: 'In Room' }] : []),
    { src: 'assets/imagery/app-countertop.jpg', label: 'Kitchen' },
    { src: 'assets/imagery/app-vanity.jpg', label: 'Vanity' },
    { src: 'assets/imagery/app-backsplash.jpg', label: 'Backsplash' },
    { src: slab.slab, label: 'Bookmatch' },
  ];
  const [idx, setIdx] = React.useState(0);
  const go = (d) => setIdx(i => (i + d + slides.length) % slides.length);
  const cur = slides[idx];
  return (
    <div style={{ padding: '32px 60px 80px' }}>
      <button onClick={() => nav('browse')} style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--app-ink-2)', marginBottom: 24 }}>← Collection</button>
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 50 }}>
        <div>
          {/* main carousel */}
          <div style={{ position: 'relative', aspectRatio: '4/5', borderRadius: 'var(--app-radius-lg)', overflow: 'hidden', background: 'var(--app-surface-2)', marginBottom: 14 }}>
            {slides.map((s, i) => (
              <img key={i} src={s.src} className="gs-cover" style={{
                position: 'absolute', inset: 0,
                opacity: i === idx ? 1 : 0,
                transform: i === idx ? 'scale(1)' : 'scale(1.02)',
                transition: 'opacity 0.5s var(--ease-smooth), transform 0.6s var(--ease-smooth)',
              }} />
            ))}
            <button onClick={() => go(-1)} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)',
              width: 46, height: 46, borderRadius: 999, background: 'rgba(15,15,15,0.5)', backdropFilter: 'blur(16px)',
              color: '#f5f0ea', fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>‹</button>
            <button onClick={() => go(1)} style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)',
              width: 46, height: 46, borderRadius: 999, background: 'rgba(15,15,15,0.5)', backdropFilter: 'blur(16px)',
              color: '#f5f0ea', fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>›</button>
            <div style={{ position: 'absolute', top: 18, left: 18, padding: '7px 14px',
              background: 'rgba(15,15,15,0.5)', backdropFilter: 'blur(16px)', borderRadius: 999,
              color: '#f5f0ea', fontSize: 10, letterSpacing: '0.24em', textTransform: 'uppercase' }}>
              {String(idx + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')} · {cur.label}
            </div>
            <div style={{ position: 'absolute', bottom: 18, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 6 }}>
              {slides.map((_, i) => (
                <button key={i} onClick={() => setIdx(i)} style={{
                  width: i === idx ? 24 : 7, height: 7, borderRadius: 4,
                  background: i === idx ? '#f5f0ea' : 'rgba(245,240,234,0.5)',
                  transition: 'width 0.3s',
                }} />
              ))}
            </div>
          </div>
          {/* thumb rail */}
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${slides.length}, 1fr)`, gap: 8 }}>
            {slides.map((s, i) => (
              <button key={i} onClick={() => setIdx(i)} style={{
                aspectRatio: '1', borderRadius: 'var(--app-radius)', overflow: 'hidden',
                border: i === idx ? '2px solid var(--app-accent-2)' : '1px solid var(--app-line)',
                padding: 0,
              }}>
                <img src={s.src} className="gs-cover" />
              </button>
            ))}
          </div>
        </div>
        <div style={{ paddingTop: 20 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 14 }}>
            <span style={{ width: 22, height: 22, borderRadius: '50%', background: slab.swatch, border: '1px solid var(--app-line)' }} />
            <div style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--app-ink-3)' }}>{slab.collection} · {slab.series}</div>
          </div>
          <h1 style={{ fontSize: 52, fontWeight: 300, lineHeight: 1, marginBottom: 16, color: 'var(--app-ink)' }}>{slab.name}</h1>
          <p style={{ fontSize: 16, color: 'var(--app-ink-2)', lineHeight: 1.8, marginBottom: 32 }}>{slab.tagline}. {slab.story}</p>
          <div style={{ padding: '24px 0', borderTop: '1px solid var(--app-line)', borderBottom: '1px solid var(--app-line)', marginBottom: 32 }}>
            {[['Finish', slab.finish], ['Thickness', slab.thickness], ['Slab size', slab.size], ['Origin', slab.origin]].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', fontSize: 13 }}>
                <span style={{ letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--app-ink-3)' }}>{k}</span>
                <span style={{ color: 'var(--app-ink)' }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="gs-btn" onClick={() => nav('quote')} style={{ flex: 1 }}>Request sample</button>
            <button className="gs-btn is-ghost" onClick={() => nav('visualizer')} style={{ flex: 1 }}>Visualize</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DtVisualizer({ slab, setSlabIdLocal }) {
  const [sceneIdx, setScene] = React.useState(0);
  const scenes = [
    { label: 'Kitchen', img: 'assets/imagery/app-countertop.jpg' },
    { label: 'Vanity',  img: 'assets/imagery/app-vanity.jpg' },
    { label: 'Backsplash', img: 'assets/imagery/app-backsplash.jpg' },
    { label: 'Feature wall', img: 'assets/imagery/app-wall.jpg' },
  ];
  return (
    <div style={{ padding: '32px 60px 40px' }}>
      <DEye>Room visualizer</DEye>
      <h1 style={{ fontSize: 34, fontWeight: 300, color: 'var(--app-ink)', marginTop: 10, marginBottom: 22 }}>Place <em style={{ color: 'var(--app-accent-2)', fontStyle: 'italic', fontWeight: 400 }}>{slab.name}</em> in your space</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 24 }}>
        <div style={{ aspectRatio: '16/10', borderRadius: 'var(--app-radius-lg)', overflow: 'hidden', background: 'var(--app-surface-2)', position: 'relative' }}>
          <img src={scenes[sceneIdx].img} className="gs-cover" />
          <div style={{ position: 'absolute', bottom: 16, left: 16, display: 'flex', gap: 6, background: 'rgba(15,15,15,0.6)', backdropFilter: 'blur(16px)', padding: 4, borderRadius: 999 }}>
            {scenes.map((s, i) => (
              <button key={i} onClick={() => setScene(i)} style={{
                padding: '8px 16px', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase',
                color: i === sceneIdx ? '#0f0f0f' : '#f5f0ea', background: i === sceneIdx ? '#f5f0ea' : 'transparent',
                borderRadius: 999, fontWeight: 500,
              }}>{s.label}</button>
            ))}
          </div>
        </div>
        <div style={{ background: 'var(--app-surface)', border: '1px solid var(--app-line-2)', borderRadius: 'var(--app-radius-md)', padding: 22, height: 'fit-content' }}>
          <DEye>Current</DEye>
          <div style={{ aspectRatio: '1', borderRadius: 'var(--app-radius)', overflow: 'hidden', marginTop: 12, marginBottom: 14 }}>
            <img src={slab.slab} className="gs-cover" />
          </div>
          <div style={{ fontSize: 16, color: 'var(--app-ink)', fontWeight: 500 }}>{slab.name}</div>
          <div style={{ fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--app-ink-3)', marginTop: 4, marginBottom: 16 }}>{slab.collection}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
            {DSLABS.slice(0, 8).map(s => (
              <button key={s.id} onClick={() => setSlabIdLocal(s.id)} style={{
                aspectRatio: '1', borderRadius: '50%', overflow: 'hidden',
                border: slab.id === s.id ? '2px solid var(--app-accent-2)' : '1px solid var(--app-line)',
              }}><img src={s.slab} className="gs-cover" /></button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DtDealers() {
  const [sel, setSel] = React.useState(DDEALERS[0].id);
  return (
    <div style={{ padding: '32px 60px 60px' }}>
      <DEye>Dealer network</DEye>
      <h1 style={{ fontSize: 34, fontWeight: 300, color: 'var(--app-ink)', marginTop: 10, marginBottom: 28 }}>Find a dealer near you</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: 24, height: 520 }}>
        <div style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {DDEALERS.map(d => (
            <button key={d.id} onClick={() => setSel(d.id)} style={{
              textAlign: 'left', padding: 16,
              background: d.id === sel ? 'var(--app-surface)' : 'transparent',
              border: '1px solid ' + (d.id === sel ? 'var(--app-accent-2)' : 'var(--app-line-2)'),
              borderRadius: 'var(--app-radius-md)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 15, color: 'var(--app-ink)', fontWeight: 500 }}>{d.name}</span>
                <span style={{ fontSize: 11, letterSpacing: '0.14em', color: 'var(--app-accent-2)' }}>{d.distance}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--app-ink-3)', marginBottom: 6 }}>{d.address}, {d.city}</div>
              <div style={{ display: 'flex', gap: 12, fontSize: 11, color: 'var(--app-ink-2)' }}>
                <span>★ {d.stars}</span><span>·</span><span>{d.phone}</span>
              </div>
            </button>
          ))}
        </div>
        <div style={{ borderRadius: 'var(--app-radius-lg)', overflow: 'hidden', position: 'relative',
          background: 'linear-gradient(135deg, var(--app-surface-2), var(--app-surface))' }}>
          <svg width="100%" height="100%" viewBox="0 0 800 520" preserveAspectRatio="none">
            <defs>
              <pattern id="dtmap" width="36" height="36" patternUnits="userSpaceOnUse">
                <path d="M36 0H0V36" fill="none" stroke="var(--app-line-2)" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="800" height="520" fill="url(#dtmap)"/>
            <path d="M 0 280 Q 200 180 400 300 T 800 240" stroke="var(--app-line)" strokeWidth="2" fill="none"/>
            <path d="M 150 0 Q 220 180 180 360 T 260 520" stroke="var(--app-line)" strokeWidth="2" fill="none"/>
            <path d="M 560 0 Q 520 200 600 340 T 680 520" stroke="var(--app-line)" strokeWidth="2" fill="none"/>
          </svg>
          {[[30, 35, true], [62, 22], [75, 60], [18, 72], [48, 80]].map(([x, y, hot], i) => (
            <div key={i} style={{
              position: 'absolute', left: `${x}%`, top: `${y}%`,
              width: hot ? 36 : 22, height: hot ? 36 : 22, borderRadius: '50%',
              background: hot ? 'var(--app-accent-2)' : 'var(--app-accent)',
              border: '3px solid var(--app-bg)',
              transform: 'translate(-50%, -50%)',
              boxShadow: hot ? '0 0 0 10px rgba(201,169,98,0.25)' : 'none',
            }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function DtCatalogs() {
  return (
    <div style={{ padding: '32px 60px 60px' }}>
      <DEye>Library</DEye>
      <h1 style={{ fontSize: 34, fontWeight: 300, color: 'var(--app-ink)', marginTop: 10, marginBottom: 28 }}>Brochures & guides</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        {DCATS.map(c => (
          <div key={c.id} style={{ background: 'var(--app-surface)', border: '1px solid var(--app-line-2)', borderRadius: 'var(--app-radius-md)', overflow: 'hidden' }}>
            <div style={{ aspectRatio: '3/4', position: 'relative', background: 'var(--app-surface-2)' }}>
              <img src={c.cover} className="gs-cover" />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.7))' }} />
              <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16, color: '#f5f0ea' }}>
                <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 4 }}>{c.title}</div>
                <div style={{ fontSize: 11, letterSpacing: '0.16em', color: 'rgba(245,240,234,0.7)' }}>{c.pages} pp · {c.size}</div>
              </div>
            </div>
            <button style={{ width: '100%', padding: '14px 0', fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase',
              color: 'var(--app-accent-2)', borderTop: '1px solid var(--app-line-2)' }}>
              Download PDF ↓
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function DtCare() {
  return (
    <div style={{ padding: '32px 60px 80px' }}>
      <DEye>Care & maintenance</DEye>
      <h1 style={{ fontSize: 34, fontWeight: 300, color: 'var(--app-ink)', marginTop: 10, marginBottom: 32 }}>
        Engineered to last a <em style={{ color: 'var(--app-accent-2)', fontStyle: 'italic', fontWeight: 400 }}>lifetime</em>
      </h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
        {DCARE.map(t => (
          <div key={t.id} style={{ background: 'var(--app-surface)', border: '1px solid var(--app-line-2)', borderRadius: 'var(--app-radius-md)', padding: 22 }}>
            <span style={{ width: 38, height: 38, borderRadius: 6, background: 'var(--app-surface-2)', color: 'var(--app-accent-2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, marginBottom: 14 }}>{t.icon}</span>
            <div style={{ fontSize: 16, color: 'var(--app-ink)', fontWeight: 500, marginBottom: 8 }}>{t.title}</div>
            <p style={{ fontSize: 13, color: 'var(--app-ink-2)', lineHeight: 1.7 }}>{t.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DtQuote({ slab, nav }) {
  const [done, setDone] = React.useState(false);
  if (done) return (
    <div style={{ padding: '120px 60px', textAlign: 'center' }}>
      <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--app-accent-2)', color: '#0f0f0f',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, margin: '0 auto 20px' }}>✓</div>
      <DEye>Request received</DEye>
      <h2 style={{ fontSize: 32, fontWeight: 300, color: 'var(--app-ink)', marginTop: 10 }}>Thank you</h2>
      <p style={{ fontSize: 14, color: 'var(--app-ink-3)', marginTop: 10, maxWidth: 400, margin: '10px auto 0' }}>We'll be in touch within 24 hours.</p>
      <button className="gs-btn" style={{ marginTop: 28 }} onClick={() => nav('home')}>Back to home</button>
    </div>
  );
  return (
    <div style={{ padding: '32px 60px 60px', maxWidth: 860 }}>
      <DEye>Request sample</DEye>
      <h1 style={{ fontSize: 34, fontWeight: 300, color: 'var(--app-ink)', marginTop: 10, marginBottom: 28 }}>Get a physical sample</h1>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', padding: 16, background: 'var(--app-surface)',
        border: '1px solid var(--app-line-2)', borderRadius: 'var(--app-radius-md)', marginBottom: 28 }}>
        <div style={{ width: 56, height: 56, borderRadius: 4, overflow: 'hidden' }}>
          <img src={slab.slab} className="gs-cover" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, color: 'var(--app-ink)', fontWeight: 500 }}>{slab.name}</div>
          <div style={{ fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--app-ink-3)' }}>{slab.collection}</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="gs-field"><label>Full name</label><input className="gs-input" defaultValue="Priya Sharma" /></div>
        <div className="gs-field"><label>Phone</label><input className="gs-input" defaultValue="+91 98100 12345" /></div>
        <div className="gs-field"><label>Email</label><input className="gs-input" defaultValue="priya@example.com" /></div>
        <div className="gs-field"><label>Sample size</label>
          <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
            {['100×100', '150×150', '300×300'].map((s, i) => (
              <button key={s} className={'gs-pill' + (i === 1 ? ' is-active' : '')}>{s}mm</button>
            ))}
          </div>
        </div>
        <div className="gs-field" style={{ gridColumn: 'span 2' }}><label>Shipping address</label><textarea rows="3" className="gs-textarea" placeholder="Street, city, pincode" style={{ resize: 'none', borderBottom: '1px solid var(--app-line)' }} /></div>
      </div>
      <button className="gs-btn" style={{ marginTop: 28 }} onClick={() => setDone(true)}>Submit request</button>
    </div>
  );
}

window.GS_DESKTOP = { DesktopApp };
})();
