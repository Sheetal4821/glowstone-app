// Glowstone App — screens
// All screens receive { state, nav, t } and use window.GS_DATA for content.

(function () {
const { SLABS, COLLECTIONS, DEALERS, CARE_TIPS, CATALOGS } = window.GS_DATA;

// ─── shared atoms ──────────────────────────────────────────
function Eyebrow({ children, style }) {
  return <div className="gs-eyebrow" style={style}>{children}</div>;
}
function Wordmark({ size = 14, style }) {
  return (
    <div className="gs-wordmark" style={{ fontSize: size, ...style }}>
      GLOW<em>·</em>STONE
    </div>
  );
}
function BackBtn({ onClick, label = '' }) {
  return (
    <button onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--app-ink-2)', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
      <span style={{ fontSize: 18, lineHeight: 1 }}>←</span>{label}
    </button>
  );
}
function IconBtn({ children, onClick, style }) {
  return (
    <button onClick={onClick} style={{
      width: 40, height: 40, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center',
      border: '1px solid var(--app-line)', background: 'var(--app-chip)', color: 'var(--app-ink)',
      ...style,
    }}>{children}</button>
  );
}

// ─── SPLASH ────────────────────────────────────────────────
function SplashScreen({ nav, tick }) {
  // animate a subtle logo-in then auto-advance
  React.useEffect(() => {
    const t = setTimeout(() => nav('role'), 2400);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: 'var(--app-bg)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      gap: 20,
    }}>
      <div className="gs-fade" style={{ width: 56, height: 56, borderRadius: '50%',
        background: 'radial-gradient(circle at 30% 30%, var(--app-accent-2), transparent 70%), var(--app-accent)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.15), inset 0 0 20px rgba(201,169,98,0.3)',
      }} />
      <Wordmark size={16} style={{ opacity: 0, animation: 'gs-fade-up 0.9s 0.2s var(--ease-smooth) forwards' }} />
      <div className="gs-eyebrow gs-fade-slow" style={{ fontSize: 9, animationDelay: '0.5s' }}>Recreating dreams that last</div>
      <div style={{ position: 'absolute', bottom: 40, width: 32, height: 1, background: 'var(--app-accent-2)',
        animation: 'splashBar 2s var(--ease-smooth) infinite' }} />
      <style>{`@keyframes splashBar { 0%,100% { transform: scaleX(0.2); opacity: 0.3 } 50% { transform: scaleX(1); opacity: 1 } }`}</style>
    </div>
  );
}

// ─── ROLE SELECTION ────────────────────────────────────────
const ROLES = [
  { id: 'enduser',    label: 'Homeowner',    sub: 'Exploring surfaces for your home',            icon: RoleIconHome },
  { id: 'dealer',     label: 'Dealer',       sub: 'Authorised partner & distributor',            icon: RoleIconDealer },
  { id: 'architect',  label: 'Architect',    sub: 'Specifying for projects & clients',           icon: RoleIconArch },
  { id: 'contractor', label: 'Contractor',   sub: 'Builders, fabricators & installers',          icon: RoleIconBuild },
];
function RoleIconHome() { return (<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M3 11 12 3l9 8v10h-6v-7H9v7H3z"/></svg>); }
function RoleIconDealer() { return (<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M3 7h18l-1 4H4z"/><path d="M5 11v9h14v-9"/><path d="M10 20v-5h4v5"/></svg>); }
function RoleIconArch() { return (<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M4 21V9l8-6 8 6v12"/><path d="M9 21v-6h6v6"/></svg>); }
function RoleIconBuild() { return (<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M6 10V4h12v6"/><path d="M3 20v-7h18v7"/><path d="M9 20v-4M15 20v-4"/></svg>); }

function RoleScreen({ state, setState, nav }) {
  return (
    <div style={{ padding: '20px 20px 28px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <Wordmark size={13} />
        <button onClick={() => nav('login')} style={{ fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--app-ink-2)' }}>Sign in →</button>
      </div>
      <Eyebrow>Welcome</Eyebrow>
      <h1 style={{ fontSize: 30, fontWeight: 300, lineHeight: 1.1, marginTop: 12, marginBottom: 12, color: 'var(--app-ink)' }}>
        Tell us who <em style={{ color: 'var(--app-accent-2)', fontStyle: 'italic', fontWeight: 400 }}>you are</em>
      </h1>
      <p style={{ fontSize: 13, color: 'var(--app-ink-3)', lineHeight: 1.6, marginBottom: 28, maxWidth: 280 }}>
        We tailor your catalogue, pricing and availability to what you need.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        {ROLES.map((r, i) => (
          <button key={r.id}
            onClick={() => { setState(s => ({ ...s, role: r.id })); nav('form'); }}
            className="gs-fade"
            style={{
              animationDelay: `${0.05 * i}s`,
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '18px 16px',
              background: 'var(--app-surface)',
              border: '1px solid var(--app-line-2)',
              borderRadius: 'var(--app-radius-md)',
              textAlign: 'left',
              transition: 'border-color 0.2s, transform 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--app-accent-2)'; e.currentTarget.style.transform = 'translateX(2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--app-line-2)'; e.currentTarget.style.transform = 'translateX(0)'; }}
          >
            <div style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--app-accent-2)', background: 'var(--app-surface-2)',
              borderRadius: 'var(--app-radius)' }}>
              <r.icon />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, color: 'var(--app-ink)', fontWeight: 500, marginBottom: 2 }}>{r.label}</div>
              <div style={{ fontSize: 11, color: 'var(--app-ink-3)', letterSpacing: '0.02em' }}>{r.sub}</div>
            </div>
            <span style={{ color: 'var(--app-ink-3)', fontSize: 18 }}>→</span>
          </button>
        ))}
      </div>
      <div style={{ textAlign: 'center', fontSize: 10, color: 'var(--app-ink-4)', letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: 20 }}>
        Available in EN · हिन्दी · ગુજરાતી
      </div>
    </div>
  );
}

// ─── FORM (role-specific) ──────────────────────────────────
const ENDUSER_FIELDS = [
  { k: 'name', label: 'Full name', placeholder: 'Priya Sharma' },
  { k: 'phone', label: 'Phone', placeholder: '+91 98xxxxxxx', type: 'tel' },
  { k: 'email', label: 'Email', placeholder: 'priya@example.com', type: 'email' },
  { k: 'city', label: 'City / Pincode', placeholder: 'New Delhi · 110019' },
];
const DEALER_FIELDS = [
  { k: 'contact', label: 'Contact person', placeholder: 'Full name' },
  { k: 'desig', label: 'Designation', placeholder: 'e.g. Proprietor' },
  { k: 'phone', label: 'Phone', placeholder: '+91 98xxxxxxx', type: 'tel' },
  { k: 'email', label: 'Email', placeholder: 'you@company.com', type: 'email' },
  { k: 'addr',  label: 'Business address', placeholder: 'Shop, street, city, pincode', tall: true },
  { k: 'brands', label: 'Brands you currently carry', placeholder: 'e.g. Kajaria, Somany, Asian Granito', tall: true },
];
const PROJECT_TYPES = ['Kitchen', 'Bathroom', 'Commercial', 'Flooring', 'Wall cladding', 'Other'];
const HEARD_FROM = ['Instagram', 'Architect', 'Dealer visit', 'Google', 'Friend', 'Trade show'];

function FormScreen({ state, setState, nav }) {
  const role = state.role || 'enduser';
  const fields = role === 'dealer' ? DEALER_FIELDS : ENDUSER_FIELDS;
  const [form, setForm] = React.useState(state.form || {});
  const [ptype, setPtype] = React.useState(state.form?.projectType || null);
  const [heard, setHeard] = React.useState(state.form?.heard || null);
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const submit = () => {
    setState(s => ({ ...s, form: { ...form, projectType: ptype, heard }, profileName: form.name || form.contact || 'Welcome', loggedIn: true }));
    nav('home');
  };
  return (
    <div style={{ padding: '20px 20px 24px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <BackBtn onClick={() => nav('role')} />
        <div style={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--app-ink-3)' }}>Step 2 / 3</div>
      </div>
      <Eyebrow>{role === 'dealer' ? 'Dealer onboarding' : 'Tell us about your project'}</Eyebrow>
      <h2 style={{ fontSize: 24, fontWeight: 300, lineHeight: 1.15, margin: '10px 0 18px', color: 'var(--app-ink)' }}>
        {role === 'dealer' ? 'Your business, briefly' : <>What are you <em style={{ color: 'var(--app-accent-2)', fontStyle: 'italic', fontWeight: 400 }}>creating</em>?</>}
      </h2>
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 2 }}>
        {fields.map((f, i) => (
          <div key={f.k} className="gs-field gs-fade" style={{ animationDelay: `${0.04 * i}s` }}>
            <label>{f.label}</label>
            {f.tall
              ? <textarea rows="2" className="gs-textarea" placeholder={f.placeholder}
                  value={form[f.k] || ''} onChange={e => update(f.k, e.target.value)}
                  style={{ resize: 'none', borderBottom: '1px solid var(--app-line)', paddingTop: 6 }} />
              : <input type={f.type || 'text'} className="gs-input" placeholder={f.placeholder}
                  value={form[f.k] || ''} onChange={e => update(f.k, e.target.value)} />}
          </div>
        ))}
        {role === 'enduser' && (
          <>
            <div>
              <div className="gs-field" style={{ marginBottom: 10 }}><label>Project type</label></div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {PROJECT_TYPES.map(p => (
                  <button key={p} onClick={() => setPtype(p)} className={'gs-pill' + (ptype === p ? ' is-active' : '')}>{p}</button>
                ))}
              </div>
            </div>
            <div>
              <div className="gs-field" style={{ marginBottom: 10 }}><label>How did you hear about us?</label></div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {HEARD_FROM.map(p => (
                  <button key={p} onClick={() => setHeard(p)} className={'gs-pill' + (heard === p ? ' is-active' : '')}>{p}</button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
      <div style={{ paddingTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="gs-btn" onClick={submit}>Create account</button>
        <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--app-ink-3)', letterSpacing: '0.08em' }}>
          Already registered? <button onClick={() => nav('login')} style={{ color: 'var(--app-accent-2)', textDecoration: 'underline' }}>Sign in</button>
        </div>
      </div>
    </div>
  );
}

// ─── LOGIN ─────────────────────────────────────────────────
function LoginScreen({ state, setState, nav }) {
  const [id, setId] = React.useState('priya@glowstone.co');
  const [pw, setPw] = React.useState('••••••••');
  const submit = () => {
    setState(s => ({ ...s, loggedIn: true, profileName: 'Priya Sharma' }));
    nav('home');
  };
  return (
    <div style={{ padding: '20px 20px 24px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <BackBtn onClick={() => nav('role')} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18, maxWidth: 300 }}>
        <Eyebrow>Welcome back</Eyebrow>
        <h2 style={{ fontSize: 30, fontWeight: 300, lineHeight: 1.1, color: 'var(--app-ink)' }}>
          Sign in to your<br/><em style={{ color: 'var(--app-accent-2)', fontStyle: 'italic', fontWeight: 400 }}>Glowstone</em> account
        </h2>
        <div className="gs-field"><label>Email or phone</label>
          <input className="gs-input" value={id} onChange={e => setId(e.target.value)} /></div>
        <div className="gs-field"><label>Password</label>
          <input type="password" className="gs-input" value={pw} onChange={e => setPw(e.target.value)} /></div>
        <button className="gs-btn" onClick={submit} style={{ marginTop: 8 }}>Sign in</button>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--app-ink-3)', letterSpacing: '0.1em' }}>
          <button onClick={() => nav('role')} style={{ color: 'var(--app-ink-2)' }}>Create account</button>
          <button style={{ color: 'var(--app-accent-2)' }}>Forgot password</button>
        </div>
      </div>
    </div>
  );
}

window.GS_SCREENS_1 = { SplashScreen, RoleScreen, FormScreen, LoginScreen, Eyebrow, Wordmark, BackBtn, IconBtn };
})();
