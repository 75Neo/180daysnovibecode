export default defineAppConfig({
  ui: {
    colors: {
      primary: "sky",
      secondary: "rose",
      neutral: "zinc",
    },
    pageCard: {
      slots: {
        title: "text-base text-pretty font-semibold text-highlighted font-editorial",
      },
    },
    pageSection: {
      slots: {
        title: "text-3xl sm:text-4xl lg:text-5xl text-pretty tracking-tight font-bold text-highlighted font-editorial",
      },
    },
    pageCta: {
      slots: {
        title: "text-3xl sm:text-4xl text-pretty tracking-tight font-bold text-highlighted font-editorial",
      },
    },
    pageHeader: {
      slots: {
        title: "text-3xl sm:text-4xl text-pretty font-bold text-highlighted font-editorial",
      },
    },
    prose: {
      h2: { slots: { base: "font-display font-semibold tracking-tight first:mt-0 mt-10" } },
      h3: { slots: { base: "font-display tracking-tight" } },
      strong: { base: "text-highlighted" },
    },
  },
});
