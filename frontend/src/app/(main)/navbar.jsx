'use client';

import SiteNavbar from '../components/SiteNavbar';
import useCompanyContext from '../Context/CompanyContext';

const Navbar = () => {
  const { companyLoggedIn } = useCompanyContext();
  const items = [
    { label: 'About', href: '/about' },
    { label: 'Find jobs', href: '/vacancy' },
    { label: 'Contact', href: '/contact' },
    ...(companyLoggedIn ? [{ label: 'Company dashboard', href: '/company/information' }] : []),
  ];

  return (
    <SiteNavbar
      items={items}
      cta={companyLoggedIn ? 'Post a job' : 'For employers'}
      ctaHref={companyLoggedIn ? '/company/jobpost' : '/compSignup'}
    />
  );
};

export default Navbar;
