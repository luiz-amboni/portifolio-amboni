import { useRef } from 'react';
import Cover from '../../identity/Cover';
import AboutSection from './components/AboutSection';
import SelectedWork from '../../identity/SelectedWork';
import CommerceShowcase from '../../identity/CommerceShowcase';
import SpecialtiesSection from './components/SpecialtiesSection';
import ContactSection from './components/ContactSection';

export default function HomePage() {
  const brief = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Cover onStartProject={() => brief.current?.showModal()} />
      <SelectedWork />
      <CommerceShowcase />
      <SpecialtiesSection />
      <AboutSection />
      <ContactSection dialog={brief} />
    </>
  );
}
