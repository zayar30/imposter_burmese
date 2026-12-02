import Icon from "./Icon";
import Alert from "./Alert";

export default function SetupScreen({ t, language, players, imposterCountMode, customImposterCount, showSettings, setShowSettings, alert, clearAlert, setImposterCountMode, setCustomImposterCount, changeLanguage, updatePlayer, removePlayer, addPlayer, startRound, onMultiplayer }) {
  return (
    <main className="app-shell setup-layout">
      <header className="brand">
        <div className="brand-mark"><Icon name="eye" size={26} /></div>
        <div><h1>IMPOSTER</h1><p>PARTY GAME</p></div>
        <button className="settings-button" onClick={() => setShowSettings(true)} aria-label={t.settings}><Icon name="settings" size={22} /></button>
      </header>
      <section className="card setup-card">
        <div className="section-title"><h2>{t.players}</h2><span>{players.length} {t.playersCount}</span></div>
        <div className="player-list">
          {players.map((name, index) => (
            <div className="player-row" key={index}>
              <div className="avatar">{index + 1}</div>
              <input aria-label={`ကစားသမား ${index + 1}`} value={name} onChange={(event) => updatePlayer(index, event.target.value)} />
              {players.length > 3 && <button className="icon-button" onClick={() => removePlayer(index)} aria-label={t.remove}>×</button>}
            </div>
          ))}
        </div>
        <button className="add-button" onClick={addPlayer}>{t.addPlayer}</button>
      </section>
      <section className="card setup-card">
        <h2>{t.imposterCount}</h2>
        <div className="option-grid count-options-main">
          {["1", "2", "3", "custom"].map((count) => (
            <button key={count} className={imposterCountMode === count ? "option active" : "option"} onClick={() => setImposterCountMode(count)}>
              {count === "custom" ? t.more : count}
            </button>
          ))}
        </div>
        {imposterCountMode === "custom" && <div className="custom-count"><label htmlFor="custom-imposter-count">{t.customCount}</label><div className="number-input-control">
          <input id="custom-imposter-count" type="number" min="1" step="1" value={customImposterCount} onChange={(event) => setCustomImposterCount(event.target.value)} />
          <div className="number-stepper">
            <button type="button" aria-label={t.increaseCount} onClick={() => setCustomImposterCount((value) => (Number(value) || 1) + 1)}>↑</button>
            <button type="button" aria-label={t.decreaseCount} onClick={() => setCustomImposterCount((value) => Math.max(1, (Number(value) || 1) - 1))}>↓</button>
          </div>
        </div></div>}
      </section>
      <button className="primary-button" onClick={startRound}>{t.start}</button>
      <button className="secondary-button multiplayer-entry" onClick={onMultiplayer}>
        {language === "my" ? "သူငယ်ချင်းများနှင့် ကစားမည်" : "Play with friends"}
      </button>
      {showSettings && (
        <div className="settings-backdrop" role="presentation" onMouseDown={() => setShowSettings(false)}>
          <section className="settings-sheet" role="dialog" aria-modal="true" aria-label={t.settings} onMouseDown={(event) => event.stopPropagation()}>
            <header className="settings-header"><h2>{t.settings}</h2><button onClick={() => setShowSettings(false)} aria-label={t.close}>×</button></header>
            <div className="setting-group"><h3>{t.language}</h3><div className="option-grid language-options">
              <button className={language === "my" ? "option active" : "option"} onClick={() => changeLanguage("my")}>မြန်မာ</button>
              <button className={language === "en" ? "option active" : "option"} onClick={() => changeLanguage("en")}>English</button>
            </div></div>
            <button className="primary-button" onClick={() => setShowSettings(false)}>{t.close}</button>
          </section>
        </div>
      )}
      {alert && <Alert title={alert.title} message={alert.message} buttonLabel={t.close} onClose={clearAlert} />}
    </main>
  );
}
