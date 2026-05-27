import { useEffect, useState } from 'react';
import styles from './Navigation.module.css';
import { Logo } from '../logo/Logo.jsx';
import { capitalise } from '../../util/utils.js';

const sections = [
  { id: 'settings', label: 'Settings', role: 'role-admin' },
  { id: 'address-book', label: 'Address Book', role: 'role-admin' },
  { id: 'send', label: 'Transactions', role: 'role-cust' },
  { id: 'receive', label: 'bank details', role: 'role-cust' },
];

const sectionsForRoleId = (currentRoleId) => {
  return sections.filter(s => !s.role || s.role === currentRoleId);
};

export const Navigation = ({ selectedSectionId, onSectionSelect, currentRoleId }) => {
  const selectSection = (sectionId) => (e) => {
    e.preventDefault();

    onSectionSelect(sectionId);
  };

  const _sections = sectionsForRoleId(currentRoleId);

  return <>
    <nav className={styles.Container}>
      <ul>
        <li><Logo /></li>
      </ul>
      <ul>
        {_sections.map(section =>
          <li key={`section-${section.id}`}>
            <a href={`#${section.id}`} className={selectedSectionId === section.id ? styles.Active : ''}
               onClick={selectSection(section.id)}>{capitalise(section.label)}</a>
          </li>)}
      </ul>
    </nav>
  </>;
};

export const WithNavigation = ({ children, currentRoleId }) => {
  const sectionsAvailable = sectionsForRoleId(currentRoleId);
  const [selectedSectionId, setSelectedSectionId] = useState(sectionsAvailable[0].id);

  useEffect(() => {
    setSelectedSectionId(sectionsAvailable[0].id);
  }, [currentRoleId]);

  return <>
    <Navigation selectedSectionId={selectedSectionId}
                onSectionSelect={setSelectedSectionId}
                currentRoleId={currentRoleId} />
    <main className={'container'}>
      {children({ sectionId: selectedSectionId })}
    </main>
  </>;
};
