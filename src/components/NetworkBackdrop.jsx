import DataFlowOverlay from './DataFlowOverlay.jsx';

export default function NetworkBackdrop({ theme, variant = 'home' }) {
  return (
    <div className={`network-bg network-bg--${variant}`} aria-hidden="true">
      <div className="network-bg__stage">
        <img
          className={`network-bg__img network-bg__img--light ${theme === 'light' ? 'is-active' : ''}`}
          src={`${import.meta.env.BASE_URL}assets/tech-light.jpg`}
          alt=""
          width="1024"
          height="281"
          decoding="async"
        />
        <img
          className={`network-bg__img network-bg__img--dark ${theme === 'dark' ? 'is-active' : ''}`}
          src={`${import.meta.env.BASE_URL}assets/tech-dark.jpg`}
          alt=""
          width="1024"
          height="284"
          decoding="async"
        />
        <DataFlowOverlay theme={theme} />
      </div>
    </div>
  );
}
