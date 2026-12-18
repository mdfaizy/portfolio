import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  image?: string;
}

const SITE_URL = "https://portfolio-five-beta-bzxmzx2hfl.vercel.app";

const SEO = ({
  title = "MD Gul Moajjam Faizy | Frontend & Full Stack Developer (React, Next.js, MERN)",
  description = "MD Gul Moajjam Faizy is a Frontend & Full Stack Developer with 2+ years of experience building scalable React.js, Next.js, TypeScript, Node.js, MySQL, and MongoDB applications. Open to roles in Noida, Delhi NCR, Gurgaon, and Remote.",
  canonical = `${SITE_URL}/`,
  image = `${SITE_URL}/og-image.png`,
}: SEOProps) => {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "MD Gul Moajjam Faizy",
    alternateName: "Faizy",
    url: `${SITE_URL}/`,
    image,
    email: "mailto:mdgmfaizy@gmail.com",
    telephone: "+91-7254065338",
    jobTitle: "Frontend & Full Stack Developer",
    description,
    worksFor: {
      "@type": "Organization",
      name: "Magarita Tech",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Kalyani",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressRegion: "Delhi NCR",
      addressCountry: "IN",
    },
    homeLocation: {
      "@type": "Place",
      name: "New Delhi, Delhi NCR, India",
    },
    hasOccupation: {
      "@type": "Occupation",
      name: "Full Stack Developer",
      occupationLocation: [
        { "@type": "City", name: "Noida" },
        { "@type": "City", name: "Gurgaon" },
        { "@type": "AdministrativeArea", name: "Delhi NCR" },
      ],
      skills:
        "React.js, Next.js, TypeScript, JavaScript, Node.js, Express.js, Prisma ORM, MySQL, MongoDB, Tailwind CSS, Redux Toolkit, AWS S3",
    },
    sameAs: [
      "https://github.com/mdfaizy",
      "https://www.linkedin.com/in/mdgmfaizy2002/",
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
      "Role-Based Access Control",
      "JWT Authentication",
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

  const profilePageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: title,
    url: `${SITE_URL}/`,
    mainEntity: {
      "@type": "Person",
      name: "MD Gul Moajjam Faizy",
      url: `${SITE_URL}/`,
    },
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="keywords"
        content="MD Gul Moajjam Faizy, Frontend Developer, Full Stack Developer, MERN Stack Developer, React.js Developer, Next.js Developer, TypeScript Developer, Node.js Developer, Noida, Delhi NCR, Gurgaon, Remote"
      />
      <meta name="author" content="MD Gul Moajjam Faizy" />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <meta name="theme-color" content="#080B14" />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content="MD Gul Moajjam Faizy — Portfolio" />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="MD Gul Moajjam Faizy — Frontend & Full Stack Developer"
      />
      <meta property="og:locale" content="en_US" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      <script type="application/ld+json">{JSON.stringify(personJsonLd)}</script>
      <script type="application/ld+json">{JSON.stringify(websiteJsonLd)}</script>
      <script type="application/ld+json">
        {JSON.stringify(profilePageJsonLd)}
      </script>
    </Helmet>
  );
};

export default SEO;
