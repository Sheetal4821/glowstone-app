// Glowstone App — main app screens (post-login)
(function () {
const { SLABS, COLLECTIONS, DEALERS, CARE_TIPS, CATALOGS } = window.GS_DATA;
const { Eyebrow, Wordmark, BackBtn, IconBtn } = window.GS_SCREENS_1;

// ─── HOME ──────────────────────────────────────────────────
function HomeScreen({ state, nav }) {
  const featured = SLABS.slice(0, 4);
  return (
    <div style={{ height: '100%', overflowY: 'auto', paddingBottom: 90 }}>
      {/* greeting header */}
      <div style={{ padding: '20px 20px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--app-ink-3)' }}>Namaste</div>
          <div style={{ fontSize: 18, color: 'var(--app-ink)', marginTop: 4, fontWeight: 500 }}>{state.profileName?.split(' ')[0] || 'Priya'}</div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <IconBtn onClick={() => nav('search')}><SearchIcon /></IconBtn>
          <IconBtn onClick={() => nav('profile')}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--app-accent-2)', color: '#0f0f0f',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600 }}>PS</div>
          </IconBtn>
        </div>
      </div>

      {/* hero */}
      <div style={{ margin: '0 20px 22px', position: 'relative', height: 320, borderRadius: 'var(--app-radius-lg)', overflow: 'hidden' }}>
        <img src="assets/imagery/app-countertop.jpg" className="gs-cover" />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.7) 100%)' }} />
        <div style={{ position: 'absolute', left: 18, right: 18, bottom: 18, color: '#f5f0ea' }}>
          <div style={{ fontSize: 9, letterSpacing: '0.28em', textTransform: 'uppercase', color: '#c9a962', marginBottom: 8 }}>Signature · 2026</div>
          <div style={{ fontSize: 28, fontWeight: 300, lineHeight: 1.1, marginBottom: 10 }}>
            Light, held in <em style={{ fontStyle: 'italic', color: '#d4b872' }}>stone</em>
          </div>
          <button onClick={() => nav('browse')} style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#e8e0d4', borderBottom: '1px solid rgba(232,224,212,0.5)', paddingBottom: 2 }}>
            View the collection →
          </button>
        </div>
      </div>

      {/* quick actions */}
      <div style={{ padding: '0 20px 24px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {[
          { k: 'browse',    label: 'Browse',    icon: ActionBrowse },
          { k: 'visualizer',label: 'Visualize', icon: ActionVisualize },
          { k: 'dealers',   label: 'Dealers',   icon: ActionDealers },
          { k: 'catalogs',  label: 'Catalogs',  icon: ActionCatalog },
        ].map(a => (
          <button key={a.k} onClick={() => nav(a.k)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
            padding: '14px 6px', background: 'var(--app-surface)',
            borderRadius: 'var(--app-radius-md)', border: '1px solid var(--app-line-2)',
            color: 'var(--app-ink)',
          }}>
            <div style={{ color: 'var(--app-accent-2)' }}><a.icon /></div>
            <div style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase' }}>{a.label}</div>
          </button>
        ))}
      </div>

      {/* featured slabs */}
      <div style={{ padding: '0 20px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Eyebrow>Featured</Eyebrow>
        <button onClick={() => nav('browse')} style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--app-ink-3)' }}>All →</button>
      </div>
      <div className="gs-rail" style={{ padding: '0 20px 24px', gap: 14 }}>
        {featured.map(s => (
          <button key={s.id} onClick={() => { state.setSlab && state.setSlab(s.id); nav('detail'); }}
            style={{ width: 160, textAlign: 'left' }}>
            <div style={{ width: 160, height: 200, borderRadius: 'var(--app-radius-md)', overflow: 'hidden', marginBottom: 10, background: 'var(--app-surface-2)' }}>
              <img src={s.slab} className="gs-cover" />
            </div>
            <div style={{ fontSize: 13, color: 'var(--app-ink)', fontWeight: 500, marginBottom: 2 }}>{s.name}</div>
            <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--app-ink-3)' }}>{s.collection}</div>
          </button>
        ))}
      </div>

      {/* collections row */}
      <div style={{ padding: '0 20px 14px' }}><Eyebrow>Collections</Eyebrow></div>
      <div className="gs-rail" style={{ padding: '0 20px 26px', gap: 10 }}>
        {COLLECTIONS.map(c => (
          <button key={c.id} onClick={() => nav('browse')} style={{
            padding: '10px 16px', background: 'var(--app-surface)', border: '1px solid var(--app-line)',
            borderRadius: 'var(--app-btn-radius)', fontSize: 12, letterSpacing: '0.08em', color: 'var(--app-ink-2)',
            whiteSpace: 'nowrap',
          }}>
            {c.label} <span style={{ color: 'var(--app-ink-4)', marginLeft: 6 }}>{c.count}</span>
          </button>
        ))}
      </div>

      {/* inspiration banner */}
      <div style={{ margin: '0 20px 28px', padding: 20, background: 'var(--app-surface)', border: '1px solid var(--app-line-2)',
        borderRadius: 'var(--app-radius-md)', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 64, height: 64, borderRadius: 'var(--app-radius)', overflow: 'hidden', flex: '0 0 64px' }}>
          <img src="assets/imagery/app-vanity.jpg" className="gs-cover" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--app-ink)', marginBottom: 4 }}>Visualize in your room</div>
          <div style={{ fontSize: 11, color: 'var(--app-ink-3)', lineHeight: 1.5 }}>Upload a photo and place any slab on your surfaces.</div>
        </div>
        <button onClick={() => nav('visualizer')} style={{ fontSize: 18, color: 'var(--app-accent-2)' }}>→</button>
      </div>
    </div>
  );
}

// ─── BROWSE (grid) ─────────────────────────────────────────
function BrowseScreen({ state, nav }) {
  const [filter, setFilter] = React.useState('All');
  const filters = ['All', ...COLLECTIONS.map(c => c.label)];
  const filtered = filter === 'All' ? SLABS : SLABS.filter(s => s.collection === filter);
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', paddingBottom: 80 }}>
      <div style={{ padding: '20px 20px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <Eyebrow>Collections</Eyebrow>
          <h2 style={{ fontSize: 24, fontWeight: 300, color: 'var(--app-ink)', marginTop: 6 }}>All surfaces</h2>
        </div>
        <IconBtn><FilterIcon /></IconBtn>
      </div>
      <div className="gs-rail" style={{ padding: '6px 20px 16px', gap: 8 }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} className={'gs-pill' + (f === filter ? ' is-active' : '')}>{f}</button>
        ))}
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '6px 20px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {filtered.map((s, i) => (
            <button key={s.id} onClick={() => { state.setSlab(s.id); nav('detail'); }}
              className="gs-fade" style={{ animationDelay: `${i * 0.03}s`, textAlign: 'left' }}>
              <div style={{ aspectRatio: '4/5', borderRadius: 'var(--app-radius-md)', overflow: 'hidden', marginBottom: 8, background: 'var(--app-surface-2)' }}>
                <img src={s.slab} className="gs-cover" />
              </div>
              <div style={{ fontSize: 13, color: 'var(--app-ink)', fontWeight: 500, marginBottom: 2 }}>{s.name}</div>
              <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--app-ink-3)' }}>{s.collection} · {s.series}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── SLAB DETAIL ───────────────────────────────────────────
function DetailScreen({ state, nav }) {
  const slab = SLABS.find(s => s.id === state.slabId) || SLABS[0];
  const [zoomed, setZoomed] = React.useState(false);
  // Build carousel: slab + render (if any) + in-room scenes
  const slides = [
    { kind: 'slab', src: slab.slab, label: 'Slab' },
    ...(slab.render ? [{ kind: 'render', src: slab.render, label: 'In Room' }] : []),
    { kind: 'scene', src: 'assets/imagery/app-countertop.jpg', label: 'Kitchen' },
    { kind: 'scene', src: 'assets/imagery/app-vanity.jpg', label: 'Vanity' },
    { kind: 'scene', src: 'assets/imagery/app-backsplash.jpg', label: 'Backsplash' },
  ];
  const [idx, setIdx] = React.useState(0);
  const go = (d) => setIdx(i => (i + d + slides.length) % slides.length);
  const cur = slides[idx];
  return (
    <div style={{ height: '100%', overflowY: 'auto', paddingBottom: 110 }}>
      {/* floating header */}
      <div style={{ position: 'sticky', top: 0, zIndex: 3, display: 'flex', justifyContent: 'space-between', padding: '16px 18px',
        background: 'linear-gradient(180deg, var(--app-bg) 60%, transparent 100%)' }}>
        <IconBtn onClick={() => nav('browse')}><span style={{ fontSize: 18 }}>←</span></IconBtn>
        <div style={{ display: 'flex', gap: 8 }}>
          <IconBtn><ShareIcon /></IconBtn>
          <IconBtn><HeartIcon /></IconBtn>
        </div>
      </div>

      {/* carousel */}
      <div style={{ margin: '0 20px 12px', position: 'relative', aspectRatio: '3/4', borderRadius: 'var(--app-radius-lg)', overflow: 'hidden', background: 'var(--app-surface-2)' }}>
        {slides.map((s, i) => (
          <img key={i} src={s.src} className="gs-cover"
            style={{
              position: 'absolute', inset: 0,
              opacity: i === idx ? 1 : 0,
              transform: i === idx ? (zoomed ? 'scale(1.4)' : 'scale(1)') : 'scale(1.02)',
              transition: 'opacity 0.5s var(--ease-smooth), transform 0.6s var(--ease-smooth)',
            }}
            onClick={() => setZoomed(z => !z)} />
        ))}
        {/* arrows */}
        <button onClick={() => go(-1)} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)',
          width: 38, height: 38, borderRadius: 999, background: 'rgba(15,15,15,0.5)', backdropFilter: 'blur(16px)',
          color: '#f5f0ea', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>‹</button>
        <button onClick={() => go(1)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
          width: 38, height: 38, borderRadius: 999, background: 'rgba(15,15,15,0.5)', backdropFilter: 'blur(16px)',
          color: '#f5f0ea', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>›</button>
        {/* counter + label */}
        <div style={{ position: 'absolute', top: 14, left: 14, padding: '6px 12px',
          background: 'rgba(15,15,15,0.5)', backdropFilter: 'blur(16px)', borderRadius: 999,
          color: '#f5f0ea', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          {String(idx + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')} · {cur.label}
        </div>
        <button onClick={() => setZoomed(z => !z)} style={{
          position: 'absolute', top: 14, right: 14, width: 38, height: 38, borderRadius: 999,
          background: 'rgba(15,15,15,0.5)', backdropFilter: 'blur(16px)', color: '#f5f0ea',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
        }}>{zoomed ? '⊖' : '⊕'}</button>
        {/* dots */}
        <div style={{ position: 'absolute', bottom: 14, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 6 }}>
          {slides.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} style={{
              width: i === idx ? 20 : 6, height: 6, borderRadius: 3,
              background: i === idx ? '#f5f0ea' : 'rgba(245,240,234,0.45)',
              transition: 'width 0.3s',
            }} />
          ))}
        </div>
      </div>

      {/* thumbnail rail */}
      <div className="gs-rail" style={{ padding: '0 20px 18px', gap: 8 }}>
        {slides.map((s, i) => (
          <button key={i} onClick={() => setIdx(i)} style={{
            width: 60, height: 60, borderRadius: 'var(--app-radius)', overflow: 'hidden',
            border: i === idx ? '2px solid var(--app-accent-2)' : '1px solid var(--app-line)',
            padding: 0,
          }}>
            <img src={s.src} className="gs-cover" />
          </button>
        ))}
      </div>

      {/* intro */}
      <div style={{ padding: '0 22px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <span style={{ width: 18, height: 18, borderRadius: '50%', background: slab.swatch, border: '1px solid var(--app-line)' }} />
          <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--app-ink-3)' }}>{slab.collection} · {slab.series}</div>
        </div>
        <h1 style={{ fontSize: 32, fontWeight: 300, color: 'var(--app-ink)', lineHeight: 1.05, marginBottom: 10 }}>{slab.name}</h1>
        <p style={{ fontSize: 14, color: 'var(--app-ink-2)', lineHeight: 1.7 }}>{slab.tagline}.</p>
      </div>

      {/* specs table */}
      <div style={{ margin: '0 22px 22px', padding: '20px 0', borderTop: '1px solid var(--app-line)', borderBottom: '1px solid var(--app-line)' }}>
        {[
          ['Finish', slab.finish],
          ['Thickness', slab.thickness],
          ['Slab size', slab.size],
          ['Origin', slab.origin],
        ].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', fontSize: 12 }}>
            <span style={{ letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--app-ink-3)' }}>{k}</span>
            <span style={{ color: 'var(--app-ink)' }}>{v}</span>
          </div>
        ))}
      </div>

      {/* story */}
      <div style={{ padding: '0 22px 22px' }}>
        <Eyebrow style={{ marginBottom: 10 }}>Story</Eyebrow>
        <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--app-ink-2)' }}>{slab.story}</p>
      </div>

      {/* CTAs */}
      <div style={{ padding: '0 22px', display: 'grid', gap: 10 }}>
        <button className="gs-btn" onClick={() => nav('quote')}>Request a sample</button>
        <button className="gs-btn is-ghost" onClick={() => nav('visualizer')}>Visualize in room</button>
      </div>

      {/* related */}
      <div style={{ padding: '28px 20px 8px' }}><Eyebrow>You may also like</Eyebrow></div>
      <div className="gs-rail" style={{ padding: '12px 20px', gap: 12 }}>
        {SLABS.filter(x => x.id !== slab.id).slice(0, 4).map(s => (
          <button key={s.id} onClick={() => { state.setSlab(s.id); }} style={{ width: 120, textAlign: 'left' }}>
            <div style={{ width: 120, height: 150, borderRadius: 'var(--app-radius-md)', overflow: 'hidden', marginBottom: 8, background: 'var(--app-surface-2)' }}>
              <img src={s.slab} className="gs-cover" />
            </div>
            <div style={{ fontSize: 12, color: 'var(--app-ink)', fontWeight: 500 }}>{s.name}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── VISUALIZER ────────────────────────────────────────────
const VIS_SCENES = [
  { id: 'kitchen', label: 'Kitchen',   img: 'assets/imagery/app-countertop.jpg' },
  { id: 'vanity',  label: 'Vanity',    img: 'assets/imagery/app-vanity.jpg' },
  { id: 'splash',  label: 'Backsplash', img: 'assets/imagery/app-backsplash.jpg' },
  { id: 'wall',    label: 'Feature wall', img: 'assets/imagery/app-wall.jpg' },
];
function VisualizerScreen({ state, nav }) {
  const [sceneId, setScene] = React.useState('kitchen');
  const [slabId, setSlabId] = React.useState(state.slabId || SLABS[0].id);
  const scene = VIS_SCENES.find(s => s.id === sceneId);
  const slab = SLABS.find(s => s.id === slabId);
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', paddingBottom: 80 }}>
      <div style={{ padding: '16px 18px', display: 'flex', justifyContent: 'space-between' }}>
        <IconBtn onClick={() => nav('home')}><span style={{ fontSize: 18 }}>←</span></IconBtn>
        <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--app-ink-2)' }}>Room Visualizer</div>
        <IconBtn><ShareIcon /></IconBtn>
      </div>
      {/* preview area */}
      <div style={{ margin: '0 18px 14px', borderRadius: 'var(--app-radius-lg)', overflow: 'hidden', aspectRatio: '4/5', position: 'relative', background: 'var(--app-surface-2)' }}>
        <img src={scene.img} className="gs-cover" />
        {/* swatch overlay corner */}
        <div style={{ position: 'absolute', left: 14, bottom: 14, right: 14, display: 'flex', alignItems: 'center', gap: 10,
          background: 'rgba(15,15,15,0.6)', backdropFilter: 'blur(16px)', padding: '10px 12px', borderRadius: 8 }}>
          <div style={{ width: 44, height: 44, borderRadius: 4, overflow: 'hidden', flex: '0 0 44px' }}>
            <img src={slab.slab} className="gs-cover" />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, color: '#f5f0ea', fontWeight: 500 }}>{slab.name}</div>
            <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(245,240,234,0.6)' }}>{slab.collection}</div>
          </div>
          <button style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#c9a962' }}>Apply</button>
        </div>
      </div>
      {/* scene tabs */}
      <div className="gs-rail" style={{ padding: '0 18px 12px', gap: 8 }}>
        {VIS_SCENES.map(s => (
          <button key={s.id} onClick={() => setScene(s.id)} className={'gs-pill' + (s.id === sceneId ? ' is-active' : '')}>{s.label}</button>
        ))}
      </div>
      {/* slab picker */}
      <div style={{ padding: '6px 18px 4px' }}><Eyebrow>Surfaces</Eyebrow></div>
      <div className="gs-rail" style={{ padding: '10px 18px 18px', gap: 10 }}>
        {SLABS.map(s => (
          <button key={s.id} onClick={() => setSlabId(s.id)} style={{
            width: 68, textAlign: 'center',
          }}>
            <div style={{ width: 68, height: 68, borderRadius: '50%', overflow: 'hidden',
              border: s.id === slabId ? '2px solid var(--app-accent-2)' : '2px solid var(--app-line)',
              padding: 2, marginBottom: 6 }}>
              <img src={s.slab} className="gs-cover" style={{ borderRadius: '50%' }} />
            </div>
            <div style={{ fontSize: 9, letterSpacing: '0.08em', color: 'var(--app-ink-2)' }}>{s.name}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── DEALERS ───────────────────────────────────────────────
function DealersScreen({ state, nav }) {
  const [sel, setSel] = React.useState(DEALERS[0].id);
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', paddingBottom: 80 }}>
      <div style={{ padding: '16px 18px', display: 'flex', justifyContent: 'space-between' }}>
        <IconBtn onClick={() => nav('home')}><span style={{ fontSize: 18 }}>←</span></IconBtn>
        <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--app-ink-2)' }}>Find a dealer</div>
        <IconBtn><SearchIcon /></IconBtn>
      </div>
      {/* fake map */}
      <div style={{ margin: '0 18px 14px', height: 200, borderRadius: 'var(--app-radius-lg)', overflow: 'hidden', position: 'relative',
        background: 'linear-gradient(135deg, var(--app-surface-2), var(--app-surface))' }}>
        <MapSvg />
        {/* pins */}
        {[{ x: 32, y: 40, hot: true }, { x: 58, y: 30 }, { x: 72, y: 62 }, { x: 20, y: 70 }, { x: 48, y: 76 }].map((p, i) => (
          <div key={i} style={{
            position: 'absolute', left: `${p.x}%`, top: `${p.y}%`,
            width: p.hot ? 28 : 18, height: p.hot ? 28 : 18, borderRadius: '50%',
            background: p.hot ? 'var(--app-accent-2)' : 'var(--app-accent)',
            border: '2px solid var(--app-bg)',
            transform: 'translate(-50%, -50%)',
            boxShadow: p.hot ? '0 0 0 8px rgba(201,169,98,0.3)' : 'none',
          }} />
        ))}
        <div style={{ position: 'absolute', top: 10, left: 10, background: 'var(--app-chip)', border: '1px solid var(--app-line)',
          padding: '6px 10px', borderRadius: 999, fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--app-ink-2)' }}>
          📍 New Delhi
        </div>
      </div>
      <div style={{ padding: '0 18px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Eyebrow>{DEALERS.length} nearby</Eyebrow>
        <button style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--app-ink-3)' }}>Sort: Distance</button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 18px' }}>
        {DEALERS.map(d => (
          <button key={d.id} onClick={() => setSel(d.id)} style={{
            display: 'block', width: '100%', textAlign: 'left',
            padding: '14px 14px', marginBottom: 8,
            background: d.id === sel ? 'var(--app-surface)' : 'transparent',
            border: '1px solid ' + (d.id === sel ? 'var(--app-accent-2)' : 'var(--app-line-2)'),
            borderRadius: 'var(--app-radius-md)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: 14, color: 'var(--app-ink)', fontWeight: 500 }}>{d.name}</span>
              <span style={{ fontSize: 10, letterSpacing: '0.12em', color: 'var(--app-accent-2)' }}>{d.distance}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--app-ink-3)', marginBottom: 6 }}>{d.address}, {d.city}</div>
            <div style={{ display: 'flex', gap: 12, fontSize: 11, color: 'var(--app-ink-2)', letterSpacing: '0.04em' }}>
              <span>★ {d.stars}</span>
              <span>·</span>
              <span>{d.phone}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── CARE ──────────────────────────────────────────────────
function CareScreen({ state, nav }) {
  const [open, setOpen] = React.useState('daily');
  return (
    <div style={{ height: '100%', overflowY: 'auto', paddingBottom: 90 }}>
      <div style={{ padding: '16px 18px', display: 'flex', justifyContent: 'space-between' }}>
        <IconBtn onClick={() => nav('home')}><span style={{ fontSize: 18 }}>←</span></IconBtn>
        <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--app-ink-2)' }}>Care & Maintenance</div>
        <div style={{ width: 40 }} />
      </div>
      <div style={{ padding: '10px 22px 20px' }}>
        <Eyebrow>Look after your Glowstone</Eyebrow>
        <h2 style={{ fontSize: 26, fontWeight: 300, color: 'var(--app-ink)', lineHeight: 1.15, marginTop: 8 }}>
          Engineered to last a<br/><em style={{ color: 'var(--app-accent-2)', fontStyle: 'italic', fontWeight: 400 }}>lifetime</em>
        </h2>
      </div>
      <div style={{ padding: '0 18px' }}>
        {CARE_TIPS.map(t => (
          <button key={t.id} onClick={() => setOpen(t.id)} style={{
            display: 'block', width: '100%', textAlign: 'left',
            padding: '16px 16px', marginBottom: 8,
            background: 'var(--app-surface)', border: '1px solid var(--app-line-2)',
            borderRadius: 'var(--app-radius-md)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: open === t.id ? 10 : 0 }}>
              <span style={{ width: 28, height: 28, borderRadius: 4, background: 'var(--app-surface-2)', color: 'var(--app-accent-2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>{t.icon}</span>
              <span style={{ flex: 1, fontSize: 14, color: 'var(--app-ink)', fontWeight: 500 }}>{t.title}</span>
              <span style={{ color: 'var(--app-ink-3)', transform: open === t.id ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}>▾</span>
            </div>
            {open === t.id && (
              <div className="gs-fade" style={{ fontSize: 13, color: 'var(--app-ink-2)', lineHeight: 1.7, paddingLeft: 40 }}>{t.body}</div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── CATALOGS ──────────────────────────────────────────────
function CatalogsScreen({ state, nav }) {
  return (
    <div style={{ height: '100%', overflowY: 'auto', paddingBottom: 90 }}>
      <div style={{ padding: '16px 18px', display: 'flex', justifyContent: 'space-between' }}>
        <IconBtn onClick={() => nav('home')}><span style={{ fontSize: 18 }}>←</span></IconBtn>
        <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--app-ink-2)' }}>Catalogs</div>
        <div style={{ width: 40 }} />
      </div>
      <div style={{ padding: '10px 22px 22px' }}>
        <Eyebrow>Library</Eyebrow>
        <h2 style={{ fontSize: 26, fontWeight: 300, color: 'var(--app-ink)', lineHeight: 1.15, marginTop: 8 }}>Brochures & guides</h2>
      </div>
      <div style={{ padding: '0 18px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {CATALOGS.map(c => (
          <div key={c.id} style={{ background: 'var(--app-surface)', border: '1px solid var(--app-line-2)', borderRadius: 'var(--app-radius-md)', overflow: 'hidden' }}>
            <div style={{ aspectRatio: '3/4', background: 'var(--app-surface-2)', position: 'relative' }}>
              <img src={c.cover} className="gs-cover" />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.65))' }} />
              <div style={{ position: 'absolute', bottom: 10, left: 10, right: 10, color: '#f5f0ea' }}>
                <div style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.2, marginBottom: 4 }}>{c.title}</div>
                <div style={{ fontSize: 10, letterSpacing: '0.14em', color: 'rgba(245,240,234,0.7)' }}>{c.pages} pp · {c.size}</div>
              </div>
            </div>
            <button style={{ width: '100%', padding: '12px 0', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'var(--app-accent-2)', borderTop: '1px solid var(--app-line-2)' }}>
              Download PDF ↓
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── QUOTE / SAMPLE REQUEST ────────────────────────────────
function QuoteScreen({ state, nav }) {
  const [submitted, setSubmitted] = React.useState(false);
  const slab = SLABS.find(s => s.id === state.slabId) || SLABS[0];
  if (submitted) {
    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40, textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--app-accent-2)', color: '#0f0f0f',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, marginBottom: 20 }}>✓</div>
        <Eyebrow>Request received</Eyebrow>
        <h2 style={{ fontSize: 24, fontWeight: 300, color: 'var(--app-ink)', marginTop: 10, marginBottom: 10 }}>Thank you, Priya</h2>
        <p style={{ fontSize: 13, color: 'var(--app-ink-3)', lineHeight: 1.7, maxWidth: 260 }}>
          We'll be in touch within 24 hours with sample availability and next steps.
        </p>
        <button className="gs-btn" onClick={() => nav('home')} style={{ marginTop: 24 }}>Back to home</button>
      </div>
    );
  }
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px 18px', display: 'flex', justifyContent: 'space-between' }}>
        <IconBtn onClick={() => nav('detail')}><span style={{ fontSize: 18 }}>←</span></IconBtn>
        <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--app-ink-2)' }}>Request sample</div>
        <div style={{ width: 40 }} />
      </div>
      <div style={{ padding: '0 22px 16px' }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', padding: 12, background: 'var(--app-surface)',
          border: '1px solid var(--app-line-2)', borderRadius: 'var(--app-radius-md)' }}>
          <div style={{ width: 48, height: 48, borderRadius: 4, overflow: 'hidden' }}>
            <img src={slab.slab} className="gs-cover" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, color: 'var(--app-ink)', fontWeight: 500 }}>{slab.name}</div>
            <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--app-ink-3)' }}>{slab.collection}</div>
          </div>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '10px 22px 20px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="gs-field"><label>Sample size</label>
          <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
            {['100×100mm', '150×150mm', '300×300mm'].map((s, i) => (
              <button key={s} className={'gs-pill' + (i === 1 ? ' is-active' : '')}>{s}</button>
            ))}
          </div>
        </div>
        <div className="gs-field"><label>Shipping address</label>
          <textarea rows="3" className="gs-textarea" placeholder="Street, city, pincode"
            style={{ resize: 'none', borderBottom: '1px solid var(--app-line)' }} /></div>
        <div className="gs-field"><label>Notes for our team</label>
          <textarea rows="2" className="gs-textarea" placeholder="Anything we should know?"
            style={{ resize: 'none', borderBottom: '1px solid var(--app-line)' }} /></div>
      </div>
      <div style={{ padding: '0 22px 20px' }}>
        <button className="gs-btn" style={{ width: '100%' }} onClick={() => setSubmitted(true)}>Submit request</button>
      </div>
    </div>
  );
}

// ─── BOTTOM TAB BAR ────────────────────────────────────────
function TabBar({ current, nav }) {
  const tabs = [
    { k: 'home',    label: 'Home',   Icon: TabHome },
    { k: 'browse',  label: 'Browse', Icon: TabBrowse },
    { k: 'visualizer', label: 'Room', Icon: TabRoom },
    { k: 'dealers', label: 'Dealers', Icon: TabMap },
    { k: 'profile', label: 'Profile', Icon: TabUser },
  ];
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      padding: '10px 14px 24px',
      background: 'linear-gradient(180deg, transparent, var(--app-bg) 30%)',
      borderTop: '1px solid var(--app-line-2)',
      display: 'flex', justifyContent: 'space-around',
      zIndex: 10,
    }}>
      {tabs.map(t => {
        const active = current === t.k || (current === 'detail' && t.k === 'browse') || (current === 'catalogs' && t.k === 'home') || (current === 'care' && t.k === 'home');
        return (
          <button key={t.k} onClick={() => nav(t.k)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            color: active ? 'var(--app-accent-2)' : 'var(--app-ink-3)',
            padding: '4px 8px',
          }}>
            <t.Icon active={active} />
            <span style={{ fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── PROFILE (quick) ───────────────────────────────────────
function ProfileScreen({ state, setState, nav }) {
  return (
    <div style={{ height: '100%', overflowY: 'auto', paddingBottom: 90 }}>
      <div style={{ padding: '16px 18px', display: 'flex', justifyContent: 'space-between' }}>
        <IconBtn onClick={() => nav('home')}><span style={{ fontSize: 18 }}>←</span></IconBtn>
        <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--app-ink-2)' }}>Account</div>
        <div style={{ width: 40 }} />
      </div>
      <div style={{ padding: '12px 22px 24px', textAlign: 'center' }}>
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--app-accent-2)', color: '#0f0f0f',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 600, margin: '0 auto 12px' }}>PS</div>
        <div style={{ fontSize: 18, color: 'var(--app-ink)', fontWeight: 500 }}>{state.profileName || 'Priya Sharma'}</div>
        <div style={{ fontSize: 11, color: 'var(--app-ink-3)', letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: 4 }}>{state.role || 'Homeowner'}</div>
      </div>
      <div style={{ padding: '0 18px' }}>
        {[
          { k: 'saved', label: 'Saved surfaces', count: 3 },
          { k: 'quotes', label: 'My requests', count: 1 },
          { k: 'catalogs', label: 'Downloaded catalogs', count: 2 },
          { k: 'care', label: 'Care & maintenance' },
          { k: 'language', label: 'Language · English' },
          { k: 'logout', label: 'Sign out' },
        ].map((r, i) => (
          <button key={r.k}
            onClick={() => { if (r.k === 'logout') { setState({ profileName: '', loggedIn: false, form: {}, role: null }); nav('role'); } else if (r.k === 'catalogs' || r.k === 'care') nav(r.k); }}
            style={{ display: 'flex', width: '100%', padding: '16px 4px',
              justifyContent: 'space-between', alignItems: 'center',
              borderBottom: '1px solid var(--app-line-2)', color: 'var(--app-ink)' }}>
            <span style={{ fontSize: 14 }}>{r.label}</span>
            <span style={{ fontSize: 11, color: 'var(--app-ink-3)' }}>{r.count != null ? r.count : '→'}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── ICONS ─────────────────────────────────────────────────
function SearchIcon() { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>); }
function FilterIcon() { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 6h16M7 12h10M10 18h4"/></svg>); }
function ShareIcon() { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8 10 8-4M8 14l8 4"/></svg>); }
function HeartIcon() { return (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z"/></svg>); }
function ActionBrowse() { return (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>); }
function ActionVisualize() { return (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M4 4h16v16H4z"/><path d="m4 16 5-5 6 6M15 11l5-5"/></svg>); }
function ActionDealers() { return (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M12 21s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12Z"/><circle cx="12" cy="9" r="2.5"/></svg>); }
function ActionCatalog() { return (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M4 4h10a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M18 8V4M8 9h6M8 13h6"/></svg>); }
function TabHome({ active }) { return (<svg width="20" height="20" viewBox="0 0 24 24" fill={active?'currentColor':'none'} stroke="currentColor" strokeWidth="1.4"><path d="M3 11 12 3l9 8v10h-6v-7H9v7H3z"/></svg>); }
function TabBrowse({ active }) { return (<svg width="20" height="20" viewBox="0 0 24 24" fill={active?'currentColor':'none'} stroke="currentColor" strokeWidth="1.4"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>); }
function TabRoom({ active }) { return (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 7l9-4 9 4v11l-9 3-9-3z"/><path d="M3 7l9 4 9-4M12 11v10"/></svg>); }
function TabMap({ active }) { return (<svg width="20" height="20" viewBox="0 0 24 24" fill={active?'currentColor':'none'} stroke="currentColor" strokeWidth="1.4"><path d="M12 21s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12Z"/><circle cx="12" cy="9" r="2.5" fill={active?'var(--app-bg)':'none'}/></svg>); }
function TabUser({ active }) { return (<svg width="20" height="20" viewBox="0 0 24 24" fill={active?'currentColor':'none'} stroke="currentColor" strokeWidth="1.4"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>); }
function MapSvg() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 400 200" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <pattern id="gsgrid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="var(--app-line-2)" strokeWidth="1"/>
        </pattern>
      </defs>
      <rect width="400" height="200" fill="url(#gsgrid)" />
      <path d="M 0 110 Q 90 80 180 120 T 400 100" stroke="var(--app-line)" strokeWidth="2" fill="none"/>
      <path d="M 60 0 Q 100 60 90 140 T 130 200" stroke="var(--app-line)" strokeWidth="2" fill="none"/>
      <path d="M 280 0 Q 260 70 310 130 T 340 200" stroke="var(--app-line)" strokeWidth="2" fill="none"/>
    </svg>
  );
}

window.GS_SCREENS_2 = {
  HomeScreen, BrowseScreen, DetailScreen, VisualizerScreen,
  DealersScreen, CareScreen, CatalogsScreen, QuoteScreen,
  ProfileScreen, TabBar,
};
})();
