/**
 * Verified contact info from CV + configurable social handles.
 * Replace placeholder GitHub/LinkedIn URLs when ready.
 */
export const SOCIAL_LINKS = {
  email: {
    label: 'Email',
    address: 'vishnurajr555@gmail.com',
    href: 'mailto:vishnurajr555@gmail.com',
    isPlaceholder: false,
  },
  phone: {
    label: 'Phone',
    raw: '9567573782',
    display: '+91 95675 73782',
    href: 'tel:+919567573782',
    isPlaceholder: false,
  },
  location: {
    label: 'Location',
    value: 'Thiruvananthapuram, Kerala',
    fullValue: 'Thiruvananthapuram, Kerala, India',
    coordinates: { lat: 8.5241, lng: 76.9366, display: '8.52° N, 76.94° E' },
  },
  github: {
    label: 'GitHub',
    url: 'https://github.com/vishnu-raj-placeholder',
    handle: '@vishnu-raj-placeholder',
    isPlaceholder: true,
  },
  linkedin: {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/vishnu-raj-placeholder',
    handle: 'linkedin.com/in/vishnu-raj-placeholder',
    isPlaceholder: true,
  },
};
