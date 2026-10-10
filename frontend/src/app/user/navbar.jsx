import SiteNavbar from '../components/SiteNavbar';

const UserNavbar = () => (
  <SiteNavbar
    items={[
      { label: 'Profile', href: '/user/profile' },
      { label: 'Find jobs', href: '/vacancy' },
      { label: 'Feedback', href: '/user/feedback' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Logout', href: '/login' },
    ]}
    cta="Browse jobs"
    ctaHref="/vacancy"
  />
);

export default UserNavbar;
