export const paths = {
  home: {
    getHref: () => "/",
  },

  features: {
    getHref: () => "/features",
  },
  categories: {
    getHref: () => "/categories",
  },
  safety: {
    getHref: () => "/safety",
  },

  termsOfService: {
    getHref: () => "/terms-of-service",
  },

  auth: {
    login: {
      getHref: () => "/login",
    },
    signup: {
      getHref: () => "/signup",
    },
    forgotPassword: {
      getHref: () => "/forgot-password",
    },
  },

  marketfeed: {
    getHref: () => "/marketfeed",
  },
};
