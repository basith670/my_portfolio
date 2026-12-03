// Single source of truth for contact links used across the portfolio.
// NOTE: confirm EMAIL — your LinkedIn profile lists basithkdrmf87@gmail.com,
// while this site has always used basithkdrbk@gmail.com.
export const SITE = {
  name: "Muhammad Basith K",
  email: "basithkdrbk@gmail.com",
  phone: "+91 90488 84058",
  phoneHref: "tel:+919048884058",
  github: "https://github.com/basith670",
  linkedin: "https://www.linkedin.com/in/muhammadbasithk",
  hackerrank: "https://www.hackerrank.com/mk0227",
  zerowait: "https://zerowaitsolutions.com",
};

export const mailto = (subject) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;
