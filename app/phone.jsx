// Glowstone App — mobile shell + simple device frames
(function () {
const {
  SplashScreen, RoleScreen, FormScreen, LoginScreen,
} = window.GS_SCREENS_1;
const {
  HomeScreen, BrowseScreen, DetailScreen, VisualizerScreen,
  DealersScreen, CareScreen, CatalogsScreen, QuoteScreen,
  ProfileScreen, TabBar,
} = window.GS_SCREENS_2;

// Simple iPhone bezel — 390x844 content area
function Phone({ children, w = 390, h = 844, style }) {
  return (
    <div style={{
      width: w, height: h,
      background: '#0a0a0a',
      borderRadius: 54,
      padding: 12,
      boxShadow: '0 40px 120px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)',
      position: 'relative',
      ...style,
    }}>
      <div style={{
        width: '100%', height: '100%',
        borderRadius: 44,
        overflow: 'hidden',
        background: '#000',
        position: 'relative',
      }}>
        {/* status bar */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 54,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '16px 30px 0', zIndex: 20,
          pointerEvents: 'none',
          fontFamily: '-apple-system, SF Pro, system-ui',
          fontSize: 15, fontWeight: 600, color: 'var(--app-ink)',
          mixBlendMode: 'difference',
        }}>
          <span>9:41</span>
          <span style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
            <svg width="18" height="11" viewBox="0 0 18 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="0.6"/><rect x="4.5" y="5" width="3" height="6" rx="0.6"/><rect x="9" y="2.5" width="3" height="8.5" rx="0.6"/><rect x="13.5" y="0" width="3" height="11" rx="0.6"/></svg>
            <svg width="24" height="12" viewBox="0 0 24 12" fill="none"><rect x="0.5" y="0.5" width="21" height="11" rx="3" stroke="currentColor" strokeOpacity="0.4"/><rect x="2" y="2" width="18" height="8" rx="1.5" fill="currentColor"/><rect x="22" y="4" width="1.5" height="4" rx="0.5" fill="currentColor" fillOpacity="0.4"/></svg>
          </span>
        </div>
        {/* dynamic island */}
        <div style={{ position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)', width: 120, height: 34, background: '#000', borderRadius: 20, zIndex: 25 }} />
        {children}
        {/* home indicator */}
        <div style={{ position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)', width: 134, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.35)', zIndex: 30, pointerEvents: 'none' }} />
      </div>
    </div>
  );
}

// ─── MOBILE APP (routes through screens) ───
function MobileApp({ dir, startRoute = 'splash' }) {
  // If startRoute is a post-login screen, auto-seed logged-in state.
  const postLogin = ['home', 'browse', 'detail', 'visualizer', 'dealers', 'care', 'catalogs', 'quote', 'profile'];
  const isPost = postLogin.includes(startRoute);
  const [state, setState] = React.useState({
    role: isPost ? 'enduser' : null,
    form: {},
    profileName: isPost ? 'Priya Sharma' : '',
    loggedIn: isPost,
    slabId: 'luminous-gold',
  });
  const [route, setRoute] = React.useState(startRoute);
  const nav = (r) => { setRoute(r); };
  const setSlab = (id) => setState(s => ({ ...s, slabId: id }));
  const enriched = { ...state, setSlab };

  const showTabBar = state.loggedIn && ['home', 'browse', 'visualizer', 'dealers', 'profile', 'detail', 'care', 'catalogs'].includes(route);

  return (
    <div className={'gs-app dir-' + dir}
      style={{
        position: 'absolute', inset: 0,
        background: 'var(--app-bg)',
        color: 'var(--app-ink)',
        overflow: 'hidden',
      }}>
      {route === 'splash'     && <SplashScreen nav={nav} />}
      {route === 'role'       && <RoleScreen state={state} setState={setState} nav={nav} />}
      {route === 'form'       && <FormScreen state={state} setState={setState} nav={nav} />}
      {route === 'login'      && <LoginScreen state={state} setState={setState} nav={nav} />}
      {route === 'home'       && <HomeScreen state={enriched} nav={nav} />}
      {route === 'browse'     && <BrowseScreen state={enriched} nav={nav} />}
      {route === 'detail'     && <DetailScreen state={enriched} nav={nav} />}
      {route === 'visualizer' && <VisualizerScreen state={enriched} nav={nav} />}
      {route === 'dealers'    && <DealersScreen state={enriched} nav={nav} />}
      {route === 'care'       && <CareScreen state={enriched} nav={nav} />}
      {route === 'catalogs'   && <CatalogsScreen state={enriched} nav={nav} />}
      {route === 'quote'      && <QuoteScreen state={enriched} nav={nav} />}
      {route === 'profile'    && <ProfileScreen state={state} setState={setState} nav={nav} />}
      {showTabBar && <TabBar current={route} nav={nav} />}
    </div>
  );
}

window.GS_PHONE = { Phone, MobileApp };
})();
