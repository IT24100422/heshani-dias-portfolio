import { useState } from 'react';
import { certifications } from '../data/content.js';
import Section from '../components/Section.jsx';
import Icon from '../components/Icon.jsx';
import Modal from '../components/Modal.jsx';

const marks = {
  'University of Moratuwa': 'UoM',
  SLIIT: 'SLIIT',
  'Cisco Networking Academy': 'Cisco',
  'Microsoft Learn': 'MS',
  'Amazon Web Services': 'AWS',
  DTechBiz2026: 'DTB',
  'DTechBiz 2026': 'DTB',
};

export default function Certifications() {
  const [selected, setSelected] = useState(null);
  const [imageIndex, setImageIndex] = useState(0);
  const isAward = selected?.kind === 'award';
  const images = selected?.images ?? [];
  const activeImage = images[imageIndex] ?? images[0];

  const openCertificate = (cert) => {
    setImageIndex(0);
    setSelected(cert);
  };

  return (
    <Section id="certifications" label="Certifications">
      <div className="certifications__grid">
        <div className="certifications__copy reveal">
          <h2 id="certifications-title" className="display">
            My{' '}
            <br />
            Certifications.
          </h2>
          <p className="lede">Building expertise, one step at a time.</p>
          <p className="certifications__meta">
            <span>{String(certifications.length).padStart(2, '0')}</span> credentials
          </p>
        </div>

        <div className="certifications__panel reveal">
          <div className="cert-grid">
            {certifications.map((cert) => (
              <button
                type="button"
                key={cert.id}
                className={`cert-card ${cert.kind === 'award' ? 'cert-card--award' : ''}`}
                onClick={() => openCertificate(cert)}
                aria-haspopup="dialog"
                aria-label={`Open ${cert.name}`}
              >
                <span className="cert-card__badge">
                  {cert.kind === 'award' ? (
                    <Icon name="trophy" size={24} />
                  ) : (
                    <span className="cert-card__mark">{marks[cert.issuer] || 'HD'}</span>
                  )}
                </span>
                <span className="cert-card__body">
                  <span className="cert-card__name">{cert.name}</span>
                  <span className="cert-card__issuer">{cert.issuer}</span>
                </span>
                <span className={`cert-card__status ${cert.status === 'In Progress' ? 'is-progress' : ''}`}>
                  {cert.status}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        labelledBy="cert-modal-title"
        dialogClassName="modal--cert"
      >
        {selected && (
          <div className="cert-modal">
            <div className={`cert-modal__media ${isAward ? 'is-award' : ''}`}>
              <div className="cert-modal__frame">
                {activeImage ? (
                  <img src={activeImage.src} alt={activeImage.alt || selected.name} />
                ) : (
                  <>
                    <Icon name={isAward ? 'trophy' : 'certificate'} size={34} />
                    <span className="cert-modal__placeholder">
                      {isAward ? 'Award image reserved' : 'Certificate image reserved'}
                    </span>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="cert-modal__thumbs" role="tablist" aria-label="Certificate stages">
                  {images.map((image, index) => (
                    <button
                      type="button"
                      role="tab"
                      key={image.src}
                      aria-selected={index === imageIndex}
                      className={index === imageIndex ? 'is-active' : ''}
                      onClick={() => setImageIndex(index)}
                    >
                      {image.label}
                    </button>
                  ))}
                </div>
              )}

              {activeImage && (
                <a className="cert-modal__full" href={activeImage.src} target="_blank" rel="noreferrer">
                  Open full size
                  <Icon name="arrowUpRight" size={13} />
                </a>
              )}
            </div>
            <div className="cert-modal__body">
              <p className="eyebrow">{isAward ? 'Recognition' : 'Certification'}</p>
              <h3 id="cert-modal-title">{selected.name}</h3>
              <p className="cert-modal__issuer">{selected.issuer}</p>
              <p className={`cert-modal__status ${selected.status === 'In Progress' ? 'is-progress' : ''}`}>
                <span className="cert-modal__dot" />
                {selected.status}
              </p>
              {!activeImage && (
                <p className="cert-modal__note">
                  {isAward
                    ? 'The award image will be added to this frame once supplied.'
                    : 'The certificate image will be added to this frame once supplied.'}
                </p>
              )}
            </div>
          </div>
        )}
      </Modal>
    </Section>
  );
}