interface MetaTagsProps {
  title?: string;
  description?: string;
  keywords?: string;
}

export default function MetaTags({ title, description, keywords }: MetaTagsProps) {
  return (
    <>
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
    </>
  );
}
