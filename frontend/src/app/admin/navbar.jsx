import SiteNavbar from '../components/SiteNavbar';

const AdminNavbar = () => (
  <SiteNavbar
    items={[
      { label: 'Dashboard', href: '/admin/dashboard' },
      { label: 'Manage users', href: '/admin/manageuser' },
      { label: 'Profile', href: '/admin/profile' },
    ]}
    cta="Public site"
    ctaHref="/"
  />
);

export default AdminNavbar;