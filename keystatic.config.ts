import { collection, config, fields } from "@keystatic/core";

/**
 * Налаштування адмінки Keystatic (відкривається на /keystatic).
 * Поки що локальний режим: кейси пишуться файлами в src/content/work, картинки в public/images/work.
 * Підключення до GitHub додамо пізніше (змінити `storage` на `{ kind: "github", repo: … }`).
 */
export default config({
  storage: { kind: "local" },
  ui: {
    brand: { name: "Portfolio" },
  },
  collections: {
    work: collection({
      label: "Work",
      path: "src/content/work/*/",
      // Назва файлу й теки з картинками береться з поля slug, яке заповнює сама власниця.
      slugField: "slug",
      format: { contentField: "content" },
      // Документ по центру, решта полів збоку.
      entryLayout: "content",
      columns: ["order", "draft"],
      schema: {
        name: fields.text({
          label: "Case title",
          description: 'The title shown on the site, for example "RentFlow"',
          validation: { isRequired: true },
        }),
        subtitle: fields.text({
          label: "Second line of the title",
          description: "Short phrase in italics under the project name, e.g. Website redesign",
        }),
        slug: fields.text({
          label: "URL slug",
          description:
            "Latin lowercase letters, digits and hyphens only, for example romolini-redesign",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9-]+$/,
              message: "Use only Latin lowercase letters, digits and hyphens (no spaces)",
            },
          },
        }),
        role: fields.text({
          label: "My role",
          description: "For example: UX/UI Design",
        }),
        year: fields.integer({
          label: "Year",
          description: "The year of the project",
        }),
        order: fields.integer({
          label: "Order in the list",
          description: "1 is shown first. Do not repeat numbers",
          validation: { isRequired: true },
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description: "Short words, for example: Web app",
          itemLabel: (props) => props.value,
          validation: { length: { min: 1, max: 3 } },
        }),
        shortDescription: fields.text({
          label: "Short description",
          description: "One or two short sentences for the card in the list",
          multiline: true,
        }),
        cover: fields.image({
          label: "Cover",
          description: "The main image of the case (WebP)",
          // Keystatic сам додає теку зі slug кейсу, тож {slug} тут не пишемо.
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
        coverAlt: fields.text({
          label: "Cover description",
          description: "What is shown on the cover, for screen readers",
        }),
        content: fields.markdoc({
          label: "Case text",
          description: "Paragraphs, headings and images. Fill in Alt text for every image",
          options: {
            image: {
              directory: "public/images/work",
              publicPath: "/images/work/",
            },
          },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "If it is on, the case is hidden on the site",
          defaultValue: false,
        }),
        shareImage: fields.image({
          label: "Share image",
          description: "JPG or PNG, shown when someone shares the link",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
      },
    }),
  },
});
