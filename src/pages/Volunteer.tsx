import React from 'react';
import { Volunteer as VolunteerSection, CSRPartnerships, ESGCollaborations } from '../components/ActionSections';

const Volunteer = () => {
  return (
    <div style={{ paddingTop: '80px' }}>
      <VolunteerSection />
      <CSRPartnerships />
      <ESGCollaborations />
    </div>
  );
};

export default Volunteer;
