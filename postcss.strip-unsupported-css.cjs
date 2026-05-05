module.exports = () => ({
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

module.exports.postcss = true;
