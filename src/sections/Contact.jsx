import { profile } from '../data/content.js';
import Section from '../components/Section.jsx';
import Icon from '../components/Icon.jsx';
import Sparkle from '../components/Sparkle.jsx';
import NetworkBackdrop from '../components/NetworkBackdrop.jsx';

const links = [
  { id: 'email', label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: 'mail' },
  { id: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/2003-heshani-dias', href: profile.linkedin, icon: 'linkedin' },
  { id: 'github', label: 'GitHub', value: 'github.com/IT24100422', href: profile.github, icon: 'github' },
];

export default function Contact({ theme }) {
  return (
    <Section id="contact" label="Contact" backdrop={<NetworkBackdrop theme={theme} variant="contact" />}>
      <div className="contact__grid">
        <div className="contact__copy reveal">
          <h2 id="contact-title" className="display display--contact">
            Let&rsquo;s{' '}
            <br />
            Connect.
          </h2>
          <p className="lede">Have a project, opportunity, or just want to say hi?</p>
          <a
            className="btn btn--ghost"
            href="mailto:heshanidias2003@gmail.com?subject=Portfolio%20Contact%20%E2%80%93%20Heshani%20Dias"
          >
            Get in Touch
            <Icon name="arrowRight" size={18} />
          </a>
        </div>

        <div className="contact__panel reveal">
          <ul className="contact-list">
            {links.map((link) => (
              <li key={link.id}>
                <a href={link.href} target={link.id === 'email' ? undefined : '_blank'} rel="noreferrer">
                  <span className="contact-list__icon">
                    <Icon name={link.icon} size={18} />
                  </span>
                  <span className="contact-list__value">{link.value}</span>
                  <Icon name="arrowUpRight" size={14} className="contact-list__arrow" />
                </a>
              </li>
            ))}
          </ul>

          <Sparkle className="contact__sparkle" size={13} />
        </div>
      </div>
    </Section>
  );
}
