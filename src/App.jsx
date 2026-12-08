import { useState } from 'react';
import { sites, districts } from './data/sites';
import './App.css';

function App() {
  const [selectedSite, setSelectedSite] = useState(null);
  const [waypoint, setWaypoint] = useState(null);
  const [muted, setMuted] = useState(true);
  const [view, setView] = useState('map');
  const [player, setPlayer] = useState({ health: 100, kills: 0, weapon: 2, ammo: 12 });

  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const handleSiteClick = (site) => {
    setSelectedSite(site);
  };

  const setWaypointHandler = () => {
    if (selectedSite) setWaypoint(selectedSite);
  };

  const enterStreet = () => {
    setView('street');
  };

  if (view === 'street') {
    return (
      <div className="street-view">
        <div className="hud">
          <div className="hud-top">
            <span>RACCOON CITY · ASHLEY AVE</span>
            <span>NIGHT PATROL</span>
          </div>
          <div className="hud-stats">
            <div>R.P.D. · 310 M</div>
            <div>KILLS · {player.kills}</div>
            <div>CONDITION · {player.health}%</div>
          </div>
          <div className="weapons">
            <div className={player.weapon === 1 ? 'active' : ''}>1 KNIFE</div>
            <div className={player.weapon === 2 ? 'active' : ''}>2 PISTOL</div>
            <div className="ammo">SIDEARM · {player.ammo} / 60</div>
          </div>
          <div className="weather">ARKLAY COUNTY · {currentTime} · HEAVY RAIN</div>
          <div className="controls">
            <p>MOVE: W A S D | LOOK: Mouse | RUN: Shift | EQUIP: 1/2 | USE: LMB | AIM: RMB | RELOAD: R | JEEP: E</p>
            <button onClick={() => setView('map')}>CITY MAP</button>
          </div>
        </div>
        <div className="street-scene">
          <h2>ASHLEY AVENUE</h2>
          <p>The avenue runs south to the R.P.D. A jeep waits at the curb — take it, or go on foot.</p>
          <button className="enter-btn" onClick={() => alert('Street combat prototype — expand with canvas for full movement')}>ENTER THE STREET</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <div className="logo">RPD</div>
        <div>
          <h1>RACCOON CITY</h1>
          <p>ARKLAY COUNTY · CITY MAP</p>
        </div>
        <div className="status">
          <span>LOCAL</span>
          <span>{currentTime}</span>
          <span>HEAVY RAIN · 12°C</span>
          <span className="outbreak">OUTBREAK · L4</span>
          <button onClick={() => setMuted(!muted)}>{muted ? 'MUTED' : 'SOUND'}</button>
          <button onClick={enterStreet}>STREET LEVEL</button>
        </div>
      </header>

      <div className="main">
        <aside className="sidebar">
          <h3>DISTRICTS</h3>
          <div className="sites-count">19 SITES</div>
          {districts.map(d => (
            <button key={d} className="district-btn">{d}</button>
          ))}
        </aside>

        <div className="map-container">
          <div className="map">
            <svg viewBox="0 0 100 100" className="city-svg">
              <rect width="100" height="100" fill="#1a1a2e" />
              <rect x="5" y="5" width="25" height="25" fill="#0d2818" opacity="0.6" />
              <text x="17" y="18" fill="#4ade80" fontSize="2">ARKLAY FOREST</text>
              <rect x="55" y="10" width="30" height="25" fill="#1e3a5f" opacity="0.5" />
              <text x="70" y="22" fill="#60a5fa" fontSize="2">UNIVERSITY</text>
              <rect x="50" y="30" width="30" height="25" fill="#3b1e1e" opacity="0.5" />
              <text x="65" y="42" fill="#f87171" fontSize="2">DOWNTOWN</text>
              <rect x="25" y="50" width="30" height="30" fill="#2d1b0e" opacity="0.5" />
              <text x="40" y="65" fill="#fbbf24" fontSize="2">SOUTHWEST</text>
              {sites.map(site => (
                <g key={site.id} onClick={() => handleSiteClick(site)} style={{ cursor: 'pointer' }}>
                  <circle cx={site.x} cy={site.y} r="1.5" fill={site.threat > 3 ? '#ef4444' : '#f59e0b'} />
                  <text x={site.x + 2} y={site.y} fill="#fff" fontSize="1.5">{site.name.split(' ')[0]}</text>
                </g>
              ))}
              <circle cx="42" cy="65" r="1.2" fill="#22c55e" />
              <text x="44" y="65" fill="#22c55e" fontSize="1.5">YOU</text>
              <text x="50" y="55" fill="#64748b" fontSize="1.2">ASHLEY AVE</text>
              <text x="70" y="50" fill="#64748b" fontSize="1.2">MAIN ST</text>
            </svg>
            <div className="map-controls">
              <button>Zoom in</button>
              <button>Zoom out</button>
              <button>Whole city</button>
            </div>
            <div className="map-hint">DRAG TO PAN · SCROLL TO ZOOM · CLICK TO SET WAYPOINT</div>
            <div className="waypoint-status">{waypoint ? `WAYPOINT: ${waypoint.name}` : 'NO WAYPOINT'}</div>
          </div>
        </div>

        {selectedSite && (
          <div className="site-panel">
            <button className="close" onClick={() => setSelectedSite(null)}>×</button>
            <div className="district-tag">{selectedSite.district}</div>
            <h2>{selectedSite.name}</h2>
            <div className="tags">
              <span className="type">{selectedSite.type}</span>
              <span className={`status ${selectedSite.status.toLowerCase()}`}>{selectedSite.status}</span>
            </div>
            <div className="threat">THREAT {selectedSite.threat} / 5</div>
            <p className="description">{selectedSite.description}</p>
            <div className="meta">
              <div>DISTANCE <strong>{selectedSite.distance}</strong></div>
              <div>GRID <strong>{selectedSite.grid}</strong></div>
            </div>
            <button className="waypoint-btn" onClick={setWaypointHandler}>SET WAYPOINT</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
