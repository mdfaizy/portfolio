// import { Helmet } from "react-helmet-async";

// interface SEOProps {
//   title?: string;
//   description?: string;
//   canonical?: string;
// }

// const SEO = ({
//   title = "MD Gul Moajjam Faizy — Full Stack MERN Developer",
//   description = "Portfolio of MD Gul Moajjam Faizy, a Full Stack MERN developer specializing in scalable React, Next.js & Node.js applications.",
//   canonical = "/",
// }: SEOProps) => {
//   const jsonLd = {
//     "@context": "https://schema.org",
//     "@type": "Person",
//     name: "MD Gul Moajjam Faizy",
//     jobTitle: "Full Stack MERN Developer",
//     url: typeof window !== "undefined" ? window.location.origin : "",
//     sameAs: [
//       "https://github.com/",
//       "https://www.linkedin.com/",
//     ],
//     knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "MongoDB"],
//   };

//   return (
//     <Helmet>
//       <title>{title}</title>
//       <meta name="description" content={description} />
//       <link rel="canonical" href={canonical} />
//       <meta property="og:title" content={title} />
//       <meta property="og:description" content={description} />
//       <meta property="og:type" content="website" />
//       <meta name="twitter:card" content="summary_large_image" />
//       <meta name="twitter:title" content={title} />
//       <meta name="twitter:description" content={description} />
//       <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
//     </Helmet>
//   );
// };

// export default SEO;


// import { Helmet } from "react-helmet-async";

// interface SEOProps {
//   title?: string;
//   description?: string;
//   canonical?: string;
//   image?: string;
// }

// const SITE_URL = "https://portfolio-five-beta-bzxmzx2hfl.vercel.app";

// const SEO = ({
//   title = "MD Gul Moajjam Faizy | Frontend & Full Stack MERN Developer",
//   description = "Frontend & Full Stack MERN Developer with 1.8+ years of experience building scalable web applications using React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB and MySQL.",
//   canonical = SITE_URL,
//   image = `${SITE_URL}/portfolio-preview.png`,
// }: SEOProps) => {
//   const jsonLd = {
//     "@context": "https://schema.org",
//     "@type": "Person",

//     name: "MD Gul Moajjam Faizy",

//     url: SITE_URL,

//     image: `${SITE_URL}/profile.jpg`,

//     jobTitle: "Frontend & Full Stack MERN Developer",

//     description:
//       "Frontend & Full Stack MERN Developer specializing in React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB and MySQL.",

//     email: "mailto:mdgmfaizy@gmail.com",

//     telephone: "+917254065338",

//     sameAs: [
//       "https://github.com/mdfaizy",
//       "https://www.linkedin.com/in/mdgmfaizy2002",
//     ],

//     knowsAbout: [
//       "React.js",
//       "Next.js",
//       "TypeScript",
//       "JavaScript",
//       "Node.js",
//       "Express.js",
//       "MongoDB",
//       "MySQL",
//       "Redux Toolkit",
//       "Tailwind CSS",
//       "REST API",
//       "Git",
//       "GitHub",
//       "Vercel",
//     ],
//   };

//   return (
//     <Helmet>
//       {/* Primary SEO */}
//       <title>{title}</title>

//       <meta name="description" content={description} />

//       <meta
//         name="keywords"
//         content="MD Gul Moajjam Faizy, Md Faizy, Frontend Developer, Full Stack Developer, MERN Stack Developer, React Developer, Next.js Developer, TypeScript Developer, Node.js Developer, Express.js Developer, MongoDB Developer, JavaScript Developer, Portfolio"
//       />

//       <meta name="author" content="MD Gul Moajjam Faizy" />

//       <meta name="robots" content="index, follow" />

//       <meta name="theme-color" content="#2563eb" />

//       <link rel="canonical" href={canonical} />

//       {/* Open Graph */}

//       <meta property="og:type" content="website" />

//       <meta property="og:url" content={canonical} />

//       <meta property="og:title" content={title} />

//       <meta property="og:description" content={description} />

//       <meta property="og:site_name" content="MD Gul Moajjam Faizy Portfolio" />

//       <meta property="og:image" content={image} />

//       <meta property="og:image:width" content="1200" />

//       <meta property="og:image:height" content="630" />

//       <meta
//         property="og:image:alt"
//         content="MD Gul Moajjam Faizy Portfolio"
//       />

//       {/* Twitter */}

//       <meta name="twitter:card" content="summary_large_image" />

//       <meta name="twitter:title" content={title} />

//       <meta name="twitter:description" content={description} />

//       <meta name="twitter:image" content={image} />

//       {/* JSON-LD */}

//       <script type="application/ld+json">
//         {JSON.stringify(jsonLd)}
//       </script>
//     </Helmet>
//   );
// };

// export default SEO;


import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  image?: string;
}

const SITE_URL = "https://portfolio-five-beta-bzxmzx2hfl.vercel.app";

const SEO = ({
  title = "MD Gul Moajjam Faizy | Frontend & Full Stack MERN Developer",
  description = "Frontend & Full Stack MERN Developer with 1.8+ years of experience building scalable web applications using React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB and MySQL.",
  canonical = SITE_URL,
  image = `${SITE_URL}/portfolio-preview.png`,
}: SEOProps) => {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "MD Gul Moajjam Faizy",
    url: SITE_URL,
    image: `${SITE_URL}/profile.jpg`,
    jobTitle: "Frontend & Full Stack MERN Developer",
    description:
      "Frontend & Full Stack MERN Developer specializing in React.js, Next.js, TypeScript, Node.js, Express.js, MongoDB and MySQL.",
    sameAs: [
      "https://github.com/mdfaizy",
      "https://www.linkedin.com/in/mdgmfaizy2002",
    ],
    knowsAbout: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "Redux Toolkit",
      "Tailwind CSS",
      "REST API",
      "Git",
      "GitHub",
      "Vercel",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "MD Gul Moajjam Faizy Portfolio",
    url: SITE_URL,
  };

  return (
    <Helmet>
      {/* Primary SEO */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="keywords"
        content="MD Gul Moajjam Faizy, Md Faizy, Frontend Developer, Full Stack Developer, MERN Stack Developer, React Developer, Next.js Developer, TypeScript Developer, Node.js Developer, Express.js Developer, MongoDB Developer, JavaScript Developer, Portfolio"
      />
      <meta name="author" content="MD Gul Moajjam Faizy" />
      <meta name="robots" content="index, follow" />
      <meta name="theme-color" content="#2563eb" />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content="MD Gul Moajjam Faizy Portfolio" />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="MD Gul Moajjam Faizy Portfolio" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* JSON-LD */}
      <script type="application/ld+json">{JSON.stringify(personJsonLd)}</script>
      <script type="application/ld+json">{JSON.stringify(websiteJsonLd)}</script>
    </Helmet>
  );
};

export default SEO;