const isStatic = process.env.NEXT_PUBLIC_STATIC_SITE === '1';
export default {
  output: isStatic ? 'export' : undefined,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  trailingSlash: isStatic,
  poweredByHeader: false
};
