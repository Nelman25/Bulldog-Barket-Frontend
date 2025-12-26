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

  auth: {
    login: {
      getHref: () => "/auth/login",
    },
    signup: {
      getHref: () => "/auth/signup",
    },
  },
};
