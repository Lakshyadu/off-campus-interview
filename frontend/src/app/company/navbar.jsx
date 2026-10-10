'use client';

import SiteNavbar from '../components/SiteNavbar';
import useCompanyContext from '../Context/CompanyContext';

const CompanyNavbar = () => {
  const { companyLoggedIn, companyLogout } = useCompanyContext();

  return (
    <SiteNavbar
      items={[
        { label: 'Dashboard', href: '/company/information' },
        { label: 'Post a job', href: '/company/jobpost' },
        { label: 'Vacancies', href: '/vacancy' },
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
        ...(companyLoggedIn
          ? [{ label: 'Logout', onClick: companyLogout }]
          : [
              { label: 'Login', href: '/compLogin' },
              { label: 'Sign up', href: '/compSignup' },
            ]),
      ]}
      cta={companyLoggedIn ? 'Company profile' : 'Hire with us'}
      ctaHref={companyLoggedIn ? '/company/information' : '/compSignup'}
    />
  );
};

export default CompanyNavbar;
