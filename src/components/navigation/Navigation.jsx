import { useState } from 'react';
import styles from './Navigation.module.css';
import { Logo } from '../logo/Logo.jsx';

const sections = [
  { id: 'settings', label: 'Settings' },
  { id: 'address-book', label: 'Address Book' },
  { id: 'transfers', label: 'Transfers' },
  { id: 'payins', label: 'Payins' },
];

export const Navigation = ({ selectedSectionId, onSectionSelect }) => {
  const selectSection = (sectionId) => (e) => {
    e.preventDefault();

    onSectionSelect(sectionId);
  };

  return <>
    <nav className={styles.Container}>
      <ul>
        <li><Logo /></li>
      </ul>
      <ul>
        {sections.map(section =>
          <li key={`section-${section.id}`}>
            <a href={`#${section.id}`} className={selectedSectionId === section.id ? styles.Active : ''} onClick={selectSection(section.id)}>{section.label}</a>
          </li>)}
      </ul>
    </nav>
  </>;
};

export const WithNavigation = ({ children }) => {
  const [selectedSectionId, setSelectedSectionId] = useState(sections[0].id);

  return <>
    <Navigation selectedSectionId={selectedSectionId} onSectionSelect={setSelectedSectionId} />
    <main className={'container'}>
      {children({ sectionId: selectedSectionId })}
    </main>
  </>;
};
