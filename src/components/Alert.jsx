export default function Alert({ title, message, buttonLabel, onClose }) {
  return (
    <div className="alert-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="alert-dialog" role="alertdialog" aria-modal="true" aria-labelledby="game-alert-title" aria-describedby="game-alert-message" onMouseDown={(event) => event.stopPropagation()}>
        <div className="alert-icon" aria-hidden="true">!</div>
        <h2 id="game-alert-title">{title}</h2>
        <p id="game-alert-message">{message}</p>
        <button className="primary-button" onClick={onClose}>{buttonLabel}</button>
      </section>
    </div>
  );
}
