const stripUnsupportedCss = () => ({
  postcssPlugin: "strip-unsupported-css",
  AtRule: {
    property: (atRule) => {
      atRule.remove();
    },
  },
  Declaration: (decl) => {
    if (decl.prop === "margin-trim" || decl.prop === "contain-intrinsic-size") {
      decl.remove();
    }
  },
});

const config = {
  plugins: {
    "@tailwindcss/postcss": {},
    "strip-unsupported-css": stripUnsupportedCss,
  },
};

export default config;
