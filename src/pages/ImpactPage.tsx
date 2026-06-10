import React from 'react';
import { Contribution, CaseStudies, PartnershipModels, WhyWeContribute, SupportiveOrganizations, InTheNews, SDGCommitment } from '../components/ActionSections';

const ImpactPage = () => {
  return (
    <div style={{ paddingTop: '80px' }}>
      <WhyWeContribute />
      <Contribution />
      <PartnershipModels />
      <CaseStudies />
      <SupportiveOrganizations />
      <InTheNews />
      <SDGCommitment />
    </div>
  );
};

export default ImpactPage;
