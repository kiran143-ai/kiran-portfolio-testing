export const caseStudyList = [
  {
    slug: "insurance-company",
    number: "01",
    title: "Leading Insurance Company",
    shortTitle: "Leading Insurance Company",
  },
  {
    slug: "kid-acts",
    number: "02",
    title: "Kid Acts",
    shortTitle: "KidActs",
  },
  {
    slug: "priority-waste-website",
    number: "03",
    title: "Priority Waste Website",
    shortTitle: "Priority Waste Website",
  },
  {
    slug: "saas-ux-solutions",
    number: "04",
    title: "SaaS UX Solutions",
    shortTitle: "SaaS UX Solutions",
  },
  {
    slug: "dumpster-driver-tablet",
    number: "05",
    title: "Dumpster Driver Tablet Application",
    shortTitle: "Driver Tablet App",
  },
  // {
  //   slug: "healthcare-reports",
  //   number: "04",
  //   title: "Leading Health care Reports",
  //   shortTitle: "Leading Healthcare Reports",
  // },
  {
    slug: "employee-self-service",
    number: "06",
    title: "Employee Self Services",
    shortTitle: "Employee Self Services",
  },
];

export const getAdjacentStudies = (currentSlug: string) => {
  const currentIndex = caseStudyList.findIndex((s) => s.slug === currentSlug);
  return {
    prev: currentIndex > 0 ? caseStudyList[currentIndex - 1] : undefined,
    next: currentIndex < caseStudyList.length - 1 ? caseStudyList[currentIndex + 1] : undefined,
  };
};
