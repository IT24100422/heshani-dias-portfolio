import { useState } from 'react';
import { certifications, research } from '../data/content.js';
import Section from '../components/Section.jsx';
import Icon from '../components/Icon.jsx';
import Modal from '../components/Modal.jsx';

const awardCert = certifications.find((cert) => cert.kind === 'award');
const awardImage = awardCert?.images?.[0] ?? null;

export default function Research() {
  const [openId, setOpenId] = useState(null);
  const [awardOpen, setAwardOpen] = useState(false);

  return (
    <Section id="research" label="Research">
      <div className="research__grid">
        <div className="research__copy reveal">
          <h2 id="research-title" className="display">
            Research &amp;{' '}
            <br />
            Recognition.
          </h2>
          <p className="lede">Contributing to knowledge, celebrating progress.</p>
        </div>

        <div className="research__panel reveal">
          {research.map((paper) => {
            const isOpen = openId === paper.id;
            return (
              <article className={`research-card ${isOpen ? 'is-open' : ''}`} key={paper.id}>
                <button
                  type="button"
                  className="research-card__trigger"
                  aria-expanded={isOpen}
                  aria-controls={`research-${paper.id}`}
                  onClick={() => setOpenId(isOpen ? null : paper.id)}
                >
                  <span className="research-card__icon">
                    <Icon name={paper.recognition ? 'trophy' : 'bookOpen'} size={21} />
                  </span>
                  <span className="research-card__summary">
                    <span className="research-card__title">{paper.short}</span>
                    <span className="research-card__meta">
                      {paper.role} · {paper.event}
                      {paper.recognition && <em className="research-card__award">{paper.recognition}</em>}
                    </span>
                    <span className="research-card__blurb">{paper.blurb}</span>
                  </span>
                  <Icon name="chevronDown" size={16} className="research-card__chevron" />
                </button>

                <div className="research-card__panel" id={`research-${paper.id}`}>
                  <div className="research-card__inner">
                    <p className="research-card__full">{paper.title}</p>
                    <dl className="research-card__facts">
                      <div>
                        <dt>Role</dt>
                        <dd>{paper.role}</dd>
                      </div>
                      <div>
                        <dt>Event</dt>
                        <dd>{paper.event}</dd>
                      </div>
                      <div>
                        <dt>Recognition</dt>
                        <dd>{paper.recognition || '—'}</dd>
                      </div>
                    </dl>
                    <p className="research-card__description">{paper.description}</p>
                    {paper.recognition === 'Best Paper Award' && awardImage && (
                      <figure className="research-card__cert">
                        <button
                          type="button"
                          className="research-card__cert-btn"
                          onClick={() => setAwardOpen(true)}
                          aria-haspopup="dialog"
                          aria-label="View the Best Paper Award certificate"
                        >
                          <img
                            src={awardImage.src}
                            alt={awardImage.alt}
                            width="800"
                            height="558"
                            loading="lazy"
                          />
                        </button>
                        <figcaption>Best Paper Award certificate · DTechBiz 2026</figcaption>
                      </figure>
                    )}
                    {paper.certificate && (
                      <figure className="research-card__cert">
                        <a
                          href={paper.certificate}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Open the presentation certificate in a new tab"
                        >
                          <img
                            src={paper.certificate}
                            alt={paper.certificateAlt}
                            width="800"
                            height="565"
                            loading="lazy"
                          />
                        </a>
                        <figcaption>Presentation certificate · DTechBiz 2026</figcaption>
                      </figure>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Modal
        open={awardOpen}
        onClose={() => setAwardOpen(false)}
        labelledBy="research-award-title"
        dialogClassName="modal--cert"
      >
        {awardOpen && awardCert && awardImage && (
          <div className="cert-modal">
            <div className="cert-modal__media is-award">
              <div className="cert-modal__frame">
                <img src={awardImage.src} alt={awardImage.alt} />
              </div>
              <a className="cert-modal__full" href={awardImage.src} target="_blank" rel="noopener noreferrer">
                Open full size
                <Icon name="arrowUpRight" size={13} />
              </a>
            </div>
            <div className="cert-modal__body">
              <p className="eyebrow">Recognition</p>
              <h3 id="research-award-title">{awardCert.name}</h3>
              <p className="cert-modal__issuer">{awardCert.issuer}</p>
              <p className="cert-modal__status">
                <span className="cert-modal__dot" />
                {awardCert.status}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </Section>
  );
}
