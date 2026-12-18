import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  image?: string;
}

const SITE_URL = "https://portfolio-five-beta-bzxmzx2hfl.vercel.app";

const SEO = ({
  title = "MD Gul Moajjam Faizy | React.js & Full Stack Developer",
  description = "MD Gul Moajjam Faizy is a Full Stack Developer with 2+ years of experience in React.js, Next.js, TypeScript, Node.js, and MERN stack development. Open to opportunities in Noida, Delhi NCR, Gurgaon, and Remote.",
  canonical = `${SITE_URL}/`,
  image = `${SITE_URL}/og-image.png`,
}: SEOProps) => {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "MD Gul Moajjam Faizy",
    url: `${SITE_URL}/`,
    email: "mailto:mdgmfaizy@gmail.com",
    jobTitle: "Frontend & Full Stack Developer",
    description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressRegion: "Delhi NCR",
      addressCountry: "IN",
    },
    sameAs: [
      "https://github.com/mdfaizy",
      "https://linkedin.com/in/mdgmfaizy",
    ],
    knowsAbout: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "TypeORM",
      "MongoDB",
      "MySQL",
      "Redux Toolkit",
      "Tailwind CSS",
      "REST APIs",
      "AWS S3",
      "Vercel",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "MD Gul Moajjam Faizy — Portfolio",
    url: `${SITE_URL}/`,
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="keywords"
        content="MD Gul Moajjam Faizy, Frontend Developer, Full Stack Developer, React.js Developer, Next.js Developer, MERN Stack Developer, TypeScript, Node.js, Noida, Delhi NCR, Gurgaon, Remote"
      />
      <meta name="author" content="MD Gul Moajjam Faizy" />
      <meta name="robots" content="index, follow" />
      <meta name="theme-color" content="#080B14" />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content="MD Gul Moajjam Faizy" />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="MD Gul Moajjam Faizy — Frontend & Full Stack Developer" />
      <meta property="og:locale" content="en_US" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      <script type="application/ld+json">{JSON.stringify(personJsonLd)}</script>
      <script type="application/ld+json">{JSON.stringify(websiteJsonLd)}</script>
    </Helmet>
  );
};

export default SEO;
