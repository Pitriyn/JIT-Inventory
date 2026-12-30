// ============================================
// PMC - ROLE & PERMISSION CONFIGURATION
// ============================================

export const ROLE_PERMISSIONS = {

  ADMIN: {
    label: 'Administrator',

    routes: [
      '/dashboard',
      '/schedule',
      '/pmc',
      '/warehouse',
      '/warehouse/stock',
      '/warehouse/outbound',
      '/transit',
      '/transit/inbound',
      '/transit/opname',
      '/display/tv-dashboard',
      '/production',
      '/production/inbound',
      '/production/stock',
      '/production/reject',
      '/production/opname',
      '/production/bpp',
      '/reports',
      '/audit',
      '/master',
      '/master/sku',
      '/master/bom',
      '/master/supplier',
      '/master/layout',
      '/settings'
    ]
  },

  PPIC: {
    label: 'PPIC',

    routes: [
      '/dashboard',
      '/schedule',
      '/pmc',
      '/reports'
    ]
  },

  WAREHOUSE: {
    label: 'Warehouse',

    routes: [
      '/dashboard',
      '/warehouse',
      '/warehouse/stock',
      '/warehouse/outbound'
    ]
  },

  TRANSIT: {
    label: 'Transit',

    routes: [
      '/dashboard',
      '/transit',
      '/transit/inbound',
      '/transit/opname',
      '/display/tv-dashboard'
    ]
  },

  PRODUKSI: {
    label: 'Produksi',

    routes: [
      '/dashboard',
      '/production',
      '/production/inbound',
      '/production/stock',
      '/production/reject',
      '/production/opname',
      '/production/bpp'
    ]
  },

  MANAGEMENT: {
    label: 'Management',

    routes: [
      '/dashboard',
      '/reports',
      '/audit',
      '/display/tv-dashboard'
    ]
  }

};


// ============================================
// NORMALISASI ROLE
// ============================================

export function normalizeRole(role) {

  if (!role) {
    return '';
  }

  return String(role)
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '_');

}


// ============================================
// CEK IZIN ROUTE
// ============================================

export function canAccessRoute(role, route) {

  const normalizedRole = normalizeRole(role);

  const permissions =
    ROLE_PERMISSIONS[normalizedRole];

  if (!permissions) {
    return false;
  }

  // ADMIN boleh semuanya
  if (normalizedRole === 'ADMIN') {
    return true;
  }

  const normalizedRoute =
    route.toLowerCase().replace(/\/$/, '');

  return permissions.routes.some(allowedRoute => {

    const routeName =
      allowedRoute.toLowerCase().replace(/\/$/, '');

    return (
      normalizedRoute === routeName ||
      normalizedRoute.startsWith(routeName + '/')
    );

  });

}


// ============================================
// DEFAULT PAGE SETIAP ROLE
// ============================================

export function getDefaultRouteByRole(role) {

  const normalizedRole = normalizeRole(role);

  switch (normalizedRole) {

    case 'ADMIN':
      return '/dashboard';

    case 'PPIC':
      return '/dashboard';

    case 'WAREHOUSE':
      return '/warehouse/stock';

    case 'TRANSIT':
      return '/transit/inbound';

    case 'PRODUKSI':
      return '/production/inbound';

    case 'MANAGEMENT':
      return '/dashboard';

    default:
      return '/dashboard';

  }

}