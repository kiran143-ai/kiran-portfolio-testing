import Layout from "@/components/layout/Layout";
import CaseStudyNav from "@/components/case-study/CaseStudyNav";
import SectionHeading from "@/components/case-study/SectionHeading";
import CheckItem from "@/components/case-study/CheckItem";
import { getAdjacentStudies } from "@/lib/caseStudyData";

import PwProblemStatement from "@/assets/1.Pwebiste_ProblemStatement.png";
import PwSolution from "@/assets/2.Pwebiste_Solution.png";
import PwCompetitorAnalysis from "@/assets/3.Pwebiste_Competitor_Analysis.png";
import PwPageTemplates from "@/assets/4. Pwebiste_PageTemplates.png";
import PwVisualDesigns from "@/assets/5. Pwebiste_VisualDesigns.png";
import PwBefore from "@/assets/6.Pwebiste_Before.png";
import PwAfter from "@/assets/7.Pwebiste_After.png";
import PwDesignSystem from "@/assets/8.Pwebiste_Designsystem.png";
import PwGenericTemplates from "@/assets/9.Pwebiste_Generic_Templates.png";

const PriorityWasteWebsite = () => {
  const { prev, next } = getAdjacentStudies("priority-waste-website");

  return (
    <Layout>
      {/* ================= HERO ================= */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12">
          <div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Priority Waste
              <br />
              Website
            </h1>

            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mb-6">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-muted-foreground inline-block" />
                Research
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-muted-foreground inline-block" />
                UX
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-muted-foreground inline-block" />
                UI
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-muted-foreground inline-block" />
                Branding
              </span>
            </div>
          </div>

          <div className="text-muted-foreground leading-relaxed">
            <p>
              Priority Waste needed a website that actually worked for their customers. People were coming to the site trying to figure out which dumpster to rent, how much it would cost, and how to place an order. The experience was letting them down. We came in to fix that.
            </p>
          </div>
        </div>
      </section>

      {/* ================= PROBLEM STATEMENT ================= */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <img src={PwProblemStatement} alt="Priority Waste - Existing Website" className="rounded-xl shadow-lg w-full" />

          <div>
            <SectionHeading>Problem Statement</SectionHeading>
            <div className="space-y-4">
              <CheckItem>Customers couldn't easily figure out what type of dumpster rental they actually needed</CheckItem>
              <CheckItem>Picking the right size was a guessing game with nothing to help them decide</CheckItem>
              <CheckItem>The booking process had too many steps and not enough clarity, so people gave up halfway through</CheckItem>
              <CheckItem>There was no simple way to check if the service even came to their area</CheckItem>
              <CheckItem>Contractors checking the site on their phones had a rough experience since the layout wasn't built for mobile</CheckItem>
              <CheckItem>Finding a phone number or contact form took more effort than it should</CheckItem>
              <CheckItem>First-time visitors had no reason to trust the company since there were no reviews or proof of past work</CheckItem>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PROJECT SOLUTION ================= */}
      <section className="py-16">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading>Project Solution</SectionHeading>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              We redesigned the website from the ground up so customers could land on the page, find what they needed quickly, and complete a booking without second-guessing anything.
            </p>
            <div className="space-y-4">
              <CheckItem>Services laid out clearly with photos, plain descriptions, and examples of when to use each one</CheckItem>
              <CheckItem>A proper size guide with visuals so customers could confidently pick the right dumpster</CheckItem>
              <CheckItem>A booking flow that walks users through step by step and confirms their order right away</CheckItem>
              <CheckItem>A fully responsive design that works just as well on a phone as it does on a desktop</CheckItem>
              <CheckItem>Contact options front and center so no one has to go hunting for help</CheckItem>
              <CheckItem>Real customer reviews and project photos to help new visitors feel comfortable booking</CheckItem>
            </div>
          </div>

          <img src={PwSolution} alt="Priority Waste - Redesigned Website" className="rounded-xl shadow-lg w-full" />
        </div>
      </section>

      {/* ================= KEY FEATURES ================= */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <SectionHeading>Key Features Designed After Research</SectionHeading>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-2 mt-6">
            <CheckItem>Dumpster size guide with visuals and real examples of what fits in each size</CheckItem>
            <CheckItem>Zip code checker so customers know right away if service is available near them</CheckItem>
            <CheckItem>Online booking that walks users through the process one step at a time</CheckItem>
            <CheckItem>Honest pricing with no surprises hidden at checkout</CheckItem>
            <CheckItem>Mobile-first layout built for homeowners and contractors checking the site on the go</CheckItem>
            <CheckItem>A tips and blog section to help customers make smarter decisions before they book</CheckItem>
            <CheckItem>Customer reviews integrated throughout to back up every claim on the page</CheckItem>
            <CheckItem>Live chat and inquiry forms so customers can reach someone without picking up the phone</CheckItem>
          </div>
        </div>
      </section>

      {/* ================= COMPETITOR ANALYSIS ================= */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <SectionHeading>Competitor Analysis</SectionHeading>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Before touching any designs, we took a close look at how other waste management and dumpster rental companies were presenting themselves online. We wanted to understand what they were doing well and where Priority Waste had a real chance to stand out.
          </p>
          <img src={PwCompetitorAnalysis} alt="Competitor Analysis" className="rounded-xl shadow-lg w-full" />
        </div>
      </section>

      {/* ================= PAGE TABLES ================= */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <SectionHeading>Page Tables</SectionHeading>
          <p className="text-muted-foreground leading-relaxed mb-8">
            We mapped out every page before writing a single line of design. Each page got a clear purpose, a content plan, and a defined audience so the whole team was on the same page from day one. This saved us a lot of back and forth later in the project.
          </p>
          <img src={PwPageTemplates} alt="Page Tables" className="rounded-xl shadow-lg w-full" />
        </div>
      </section>

      {/* ================= VISUAL DESIGNS ================= */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <SectionHeading>Visual Designs</SectionHeading>
          <p className="text-muted-foreground leading-relaxed mb-8">
            The visual direction was built around making people feel like they were in good hands. Strong photography, a clean layout, and consistent use of color gave the site a professional look that matched the quality of the actual service.
          </p>
          <img src={PwVisualDesigns} alt="Visual Designs" className="rounded-xl shadow-lg w-full" />
        </div>
      </section>

      {/* ================= VISUAL DESIGN BEFORE / AFTER ================= */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <SectionHeading>Visual Design</SectionHeading>

          <div className="grid lg:grid-cols-2 gap-12 mt-8 items-start">
            <div>
              <h3 className="font-semibold text-xl mb-4 text-foreground">Before</h3>
              <img src={PwBefore} alt="Before Redesign" className="rounded-xl shadow-lg w-full" />
            </div>
            <div>
              <h3 className="font-semibold text-xl mb-4 text-foreground">After</h3>
              <img src={PwAfter} alt="After Redesign" className="rounded-xl shadow-lg w-full" />
            </div>
          </div>

          <div className="mt-12">
            <h3 className="font-semibold text-xl mb-4 text-foreground">Updates</h3>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-2">
              <CheckItem>Hero banner now leads with real job site photos so visitors instantly understand what the service does</CheckItem>
              <CheckItem>The "Get a Rental Quote" button sits right at the top so users can act without scrolling</CheckItem>
              <CheckItem>Each service now has its own card with a photo, a short description, and a clear link to learn more</CheckItem>
              <CheckItem>The size guide makes it easy to pick the right dumpster by showing capacity visually</CheckItem>
              <CheckItem>Booking now takes a few steps instead of feeling like filling out a form for a bank loan</CheckItem>
              <CheckItem>The site scales cleanly from a 27-inch monitor down to a 5-inch phone screen</CheckItem>
              <CheckItem>Phone numbers and chat options are visible without needing to scroll to the footer</CheckItem>
              <CheckItem>Customer reviews are placed next to service descriptions where they actually influence decisions</CheckItem>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DESIGN SYSTEM ================= */}
      <section className="py-16">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading>Design System</SectionHeading>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              As the website grew in scope, keeping everything consistent became a real concern. So we built a shared design system that the whole team could reference and reuse instead of reinventing things page by page.
            </p>
            <p className="text-muted-foreground mb-4 leading-relaxed">The system brought together:</p>
            <div className="space-y-4">
              <CheckItem>A full UI kit covering typography, color, spacing, buttons, icons, and the logo</CheckItem>
              <CheckItem>Ready-to-use components like cards, banners, testimonials, FAQs, modals, and contact forms</CheckItem>
              <CheckItem>Mobile and tablet versions of every major component</CheckItem>
              <CheckItem>Page layout examples for each of the main content types across the site</CheckItem>
            </div>
          </div>

          <img src={PwDesignSystem} alt="Design System" className="rounded-xl shadow-lg w-full" />
        </div>
      </section>

      {/* ================= GENERIC TEMPLATES ================= */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <SectionHeading>Generic Templates</SectionHeading>
          <p className="text-muted-foreground leading-relaxed mb-8">
            One thing we heard early on was that the team wanted to be able to add new pages without having to call a designer every time. So we built a set of flexible page templates that could handle different types of content while keeping the look and feel consistent across the site.
          </p>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-2 mb-8">
            <CheckItem>New pages could be built in hours instead of days</CheckItem>
            <CheckItem>Every page felt like part of the same site regardless of who built it</CheckItem>
            <CheckItem>The marketing team could update and publish content on their own</CheckItem>
            <CheckItem>All templates were tested across screen sizes before handoff</CheckItem>
          </div>
          <img src={PwGenericTemplates} alt="Generic Templates" className="rounded-xl shadow-lg w-full" />
        </div>
      </section>

      {/* ================= BUSINESS IMPACT ================= */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <SectionHeading>Business Impact</SectionHeading>
          <p className="text-muted-foreground leading-relaxed mb-8">
            After the new site launched, the numbers moved in the right direction across the board.
          </p>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
            <CheckItem>Conversion rates went up as more visitors completed bookings instead of leaving the site</CheckItem>
            <CheckItem>Bounce rates on key service pages dropped once the content became easier to scan and act on</CheckItem>
            <CheckItem>Support call volume came down because customers could find answers and check availability on their own</CheckItem>
            <CheckItem>The reusable templates cut the time it took to launch new landing pages significantly</CheckItem>
            <CheckItem>The design system gave the internal team a foundation they could build on without starting from scratch</CheckItem>
            <CheckItem>A sharper, more credible online presence helped the brand stand out in a market full of outdated competitor sites</CheckItem>
          </div>
        </div>
      </section>

      {/* ================= USER IMPACT ================= */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <SectionHeading>User Impact</SectionHeading>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Real people using the site had a noticeably better experience from the moment they landed on the page.
          </p>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
            <CheckItem>Customers could figure out which dumpster they needed without calling anyone for help</CheckItem>
            <CheckItem>The size guide made a decision that used to feel complicated feel straightforward</CheckItem>
            <CheckItem>Contractors checking the site from a job site on their phones could browse and book without frustration</CheckItem>
            <CheckItem>The zip code checker saved people from going through the whole booking process only to find out service wasn't available</CheckItem>
            <CheckItem>Seeing real reviews from past customers made first-time visitors feel comfortable enough to book</CheckItem>
            <CheckItem>Contact options being visible upfront meant people got help faster when they needed it</CheckItem>
          </div>
        </div>
      </section>

      <CaseStudyNav
        prevStudy={prev ? { slug: prev.slug, title: prev.shortTitle } : undefined}
        nextStudy={next ? { slug: next.slug, title: next.shortTitle } : undefined}
      />
    </Layout>
  );
};

export default PriorityWasteWebsite;
