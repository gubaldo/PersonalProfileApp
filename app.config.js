const SLUG = "PersonalProfileApp";
const BASE_ID = "org.name.PersonalProfileApp";
const APP_NAME = "PersonalProfileApp";

const VARIANTS = {
  development: {
    name: `${APP_NAME} (Dev)`,
    bundleId: `${BASE_ID}.dev`,
    icon: "./assets/icons/icon-dev.png",
    scheme: `${SLUG}-dev`,
  },
  preview: {
    name: `${APP_NAME} (Staging)`,
    bundleId: `${BASE_ID}.staging`,
    icon: "./assets/icons/icon-staging.png",
    scheme: `${SLUG}-staging`,
  },
  production: {
    name: APP_NAME,
    bundleId: BASE_ID,
    icon: "./assets/icons/icon-prod.png",
    scheme: SLUG,
  },
};

module.exports = ({ config }) => {
  const variant = VARIANTS[process.env.APP_VARIANT || "production"];
  return {
    ...config,
    name: variant.name,
    slug: SLUG,
    version: "1.0.0",
    scheme: variant.scheme,
    ios: {
      ...config.ios,
      bundleIdentifier: variant.bundleId,
      buildNumber: "1",
      icon: variant.icon,
    },
    android: {
      ...config.android,
      package: variant.bundleId,
      versionCode: 1,
      icon: variant.icon,
      adaptiveIcon: {
        ...(config.android?.adaptiveIcon ?? {}),
        foregroundImage: variant.icon,
      },
    },
  };
};
