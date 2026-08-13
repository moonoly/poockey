interface GeneratedMetadataInput {
  description: string;
  image?: string;
  title: string;
}

export function generatedMetadata({
  title,
  description,
  image,
}: GeneratedMetadataInput):
  | (
      | React.DetailedHTMLProps<
          React.MetaHTMLAttributes<HTMLMetaElement>,
          HTMLMetaElement
        >
      | undefined
    )[]
  | undefined {
  return [
    { title },
    {
      content: description,
      name: "description",
    },
    {
      content:
        "Personal Finances Tools, Expenses Tracker, Incomes Tracker, Subscription Tracker, AI, Money Tracker",
      name: "keywords",
    },
    { content: "nyomansunima", name: "creator" },
    { content: "nyomansunima", name: "publisher" },
    { content: "Nyoman Sunima", name: "application-name" },
    {
      content: "SQvd-mmeO1RUbsqC1I3poFzt9dGmjtrkDHQkzOkk2ns",
      name: "google-site-verification",
    },
    { content: "Websites", name: "category" },
    { content: "Tanstack Start", name: "generator" },
    { content: "true", name: "pinterest-rich-pin" },
    {
      content: title,
      name: "og:title",
    },
    {
      content: description,
      name: "og:description",
    },
    {
      content:
        image ??
        "https://cdn.hashnode.com/res/hashnode/image/upload/v1764905166082/f13aa8de-a203-4770-ad43-a379259a121c.png",
      name: "og:image",
    },
    { content: "en_US", name: "og:locale" },
    { content: "website", name: "og:type" },

    {
      content: title,
      name: "twitter:title",
    },
    {
      content: description,
      name: "twitter:description",
    },
    { content: "summary_large_image", name: "twitter:card" },
    { content: "nyomansunima", name: "twitter:site" },
    { content: "@nyomansunima", name: "twitter:creator" },
    {
      content:
        image ??
        "https://cdn.hashnode.com/res/hashnode/image/upload/v1764905166082/f13aa8de-a203-4770-ad43-a379259a121c.png",
      name: "twitter:image",
    },
  ];
}
