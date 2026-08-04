import Layout from "@/components/layout/Layout";
import CaseStudyNav from "@/components/case-study/CaseStudyNav";
import SectionHeading from "@/components/case-study/SectionHeading";
import CheckItem from "@/components/case-study/CheckItem";
import PartnerModuleCarousel from "@/components/case-study/PartnerModuleCarousel";
import { getAdjacentStudies } from "@/lib/caseStudyData";
import { ArrowRight } from "lucide-react";
import KidActsSignup from "@/assets/KidActs_ Sgnup.png";
import KidActsCreateChores from "@/assets/KidActs_ Create Chores.png";
import KidActsReviewChores from "@/assets/KidActs_ Review Chores.png";
import KidActsRewards from "@/assets/KidActs_ Rewards.png";
import KidActsEcoSystemFlow from "@/assets/KidActs_EcoSystemFlow.png";
import KidActsCoinEconomy from "@/assets/KidActs_CoinEconomy.png";
import KidActsKidModule from "@/assets/KidActs_KidModule.png";
import PartnerDashboard from "@/assets/1. Partner_Module.png";
import PartnerRewards from "@/assets/2.Partner_Module.png";
import PartnerCreateReward from "@/assets/3. Partner_Module.png";
import PartnerRedemptionCenter from "@/assets/4. Partner_Module.png";
import PartnerAnalytics from "@/assets/5.Partner_Module.png";
import PartnerMarketplacePreview from "@/assets/6.Partner_Module.png";
import KidActsAudienceFavorite from "@/assets/Aud_fav_app.png";

const goals = [
  {
    title: "Gamified Chores",
    description: "Turn everyday household tasks into fun, mission-style chores kids actually want to complete.",
  },
  {
    title: "Habit Building",
    description: "Encourage consistency with daily missions, streaks, and reminders that build lasting responsibility.",
  },
  {
    title: "Parent Dashboard",
    description: "Give parents a single place to assign chores, track progress, and approve completions.",
  },
  {
    title: "Kids Missions",
    description: "Present chores as engaging missions with clear steps, rewards, and instant feedback.",
  },
  {
    title: "Rewards Marketplace",
    description: "Let kids redeem earned coins for family rewards and real-world experiences.",
  },
  {
    title: "Reward Partner Portal",
    description: "Connect local businesses to the ecosystem so partners can offer redeemable rewards.",
  },
];

const ecosystemFlow = [
  "Parent",
  "Assigns Chores",
  "Kid Completes Chores",
  "Parent Approves",
  "Coins Credited",
  "Kid Unlocks Rewards",
  "Parent Redeems",
  "Partner Gains Customer",
  "Everyone Benefits",
];

const coinEconomyRoles = [
  {
    step: "01",
    role: "KidActs Platform",
    description: "Defines the coin system, setting fair value guidelines for every chore category.",
  },
  {
    step: "02",
    role: "Parents",
    description: "Assign coin values to chores, within recommended ranges based on age and difficulty.",
  },
  {
    step: "03",
    role: "Kids",
    description: "Earn coins by completing chores and building daily habits.",
  },
  {
    step: "04",
    role: "Reward Partners",
    description: "Define how many coins are needed to redeem their rewards and offers.",
  },
  {
    step: "05",
    role: "Parents",
    description: "Redeem earned coins for rewards on behalf of their kids at partner stores.",
  },
];

const parentModule = [
  {
    title: "Signup",
    image: KidActsSignup,
    description:
      "Parents set up a family profile in three quick steps, then add each child with an avatar, age, and interests so chores and rewards feel personal from day one.",
  },
  {
    title: "Create Chores",
    image: KidActsCreateChores,
    description:
      "Assigning a chore takes seconds: pick a child, choose a category, and select a ready-made template or start from scratch. Parents set the coin value, difficulty, and due date, and decide if photo proof is required.",
  },
  {
    title: "Review Chores",
    image: KidActsReviewChores,
    description:
      "Every submission lands in one review queue with a proof photo and an AI confidence score to help parents judge quality at a glance. They can approve, add a bonus, request a retry, or send quick feedback in a tap.",
  },
  {
    title: "Rewards",
    image: KidActsRewards,
    description:
      "Parents manage family rewards and the partner marketplace together, approving redemption requests, generating redeemable codes, and tracking each child's progress toward their next reward.",
  },
];

const kidModuleFeatures = [
  { title: "Daily Missions", description: "Chores reframed as missions with clear steps, time estimates, and difficulty levels." },
  { title: "Coin Wallet", description: "A running balance of earned coins, with history for every mission completed." },
  { title: "Reward Progress", description: "Visual progress bars show exactly how many coins stand between a kid and their next reward." },
  { title: "Rewards", description: "A kid-friendly shop to browse and redeem rewards using earned coins." },
  { title: "Achievements", description: "Badges for milestones like early starts, streaks, and helping out consistently." },
  { title: "Avatar", description: "A personalized profile that makes the experience feel like it belongs to them." },
  { title: "Streaks", description: "Daily streak tracking that keeps kids coming back." },
];

const partnerModuleSlides = [
  {
    title: "Business Dashboard",
    description: "A real-time view of reward views, claims, redemptions, and revenue at a glance.",
    image: PartnerDashboard,
  },
  {
    title: "Reward Management",
    description: "Create, edit, and track every family-facing reward from one place.",
    image: PartnerRewards,
  },
  {
    title: "Create Reward Wizard",
    description: "A guided, step-by-step flow to publish a new reward in minutes.",
    image: PartnerCreateReward,
  },
  {
    title: "Redemption Center",
    description: "Approve or reject redemption requests with a QR code for in-store verification.",
    image: PartnerRedemptionCenter,
  },
  {
    title: "Campaign Analytics",
    description: "Performance trends, top rewards, and AI-backed insights to guide the next offer.",
    image: PartnerAnalytics,
  },
  {
    title: "Marketplace Preview",
    description: "See exactly how a reward appears to parents and kids before it goes live.",
    image: PartnerMarketplacePreview,
  },
];

const outcomes = [
  { title: "Better Habit Building", description: "Daily missions and streaks turned one-off chores into consistent, lasting routines." },
  { title: "Reduced Screen Time", description: "Kids traded passive screen time for active, real-world responsibilities to earn their rewards." },
  { title: "Increased Family Engagement", description: "Shared progress and approvals gave parents and kids a reason to connect every day." },
  { title: "Business Growth", description: "A steady stream of new, motivated customers walking into reward partner stores." },
  { title: "Sustainable Reward Economy", description: "A coin system balanced across parents, kids, and partners keeps the ecosystem self-sustaining." },
];

const reflectionTags = [
  "Systems Thinking",
  "Service Design",
  "Gamification",
  "Marketplace Design",
  "Cross-platform Experience",
  "Behavioral Design",
];

const KidActs = () => {
  const { prev, next } = getAdjacentStudies("kid-acts");

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-4">
                KidActs
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground font-medium mb-6">
                Building Better Habits Through Gamified Family Engagement
              </p>
              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                <span>3 months</span>
                <span>B2C</span>
                <span>US</span>
                <span>iOS, Android &amp; Desktop Web</span>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              KidActs is a family engagement platform that helps parents build positive habits through
              gamified chores, digital rewards, and a connected reward partner ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <SectionHeading>Parents Challenges</SectionHeading>
              <div className="space-y-4">
                <CheckItem>Excessive screen time</CheckItem>
                <CheckItem>Lack of daily responsibility</CheckItem>
                <CheckItem>Difficulty motivating children</CheckItem>
                <CheckItem>Traditional reward systems are ineffective</CheckItem>
              </div>
            </div>
            <div>
              <SectionHeading>Kids Challenges</SectionHeading>
              <div className="space-y-4">
                <CheckItem>Chores feel boring</CheckItem>
                <CheckItem>No motivation</CheckItem>
                <CheckItem>Lack of engagement</CheckItem>
                <CheckItem>Prefer games over responsibilities</CheckItem>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Goals */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <SectionHeading>Goals</SectionHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {goals.map((goal) => (
              <div key={goal.title} className="bg-card rounded-xl p-6">
                <h4 className="font-semibold text-foreground mb-2">{goal.title}</h4>
                <p className="text-sm text-muted-foreground">{goal.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* User Personas */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <SectionHeading>User Personas</SectionHeading>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-xl p-8">
              <p className="text-muted-foreground italic mb-6">
                "I need to teach my children how to be responsible in life. Sometimes assigning tasks are
                a big deal. Good to have a mobile app to assign and engage my kid."
              </p>
              <h4 className="font-semibold text-foreground text-lg mb-1">Naresh</h4>
              <p className="text-sm text-muted-foreground mb-6">
                39 &middot; IT Professional &middot; London, UK
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h5 className="text-sm font-semibold text-foreground mb-2">Goals</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>Engage kids with household work</li>
                    <li>Teach responsibility early in life</li>
                    <li>Keep his son more active</li>
                  </ul>
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-foreground mb-2">Frustrations</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>Choosing chores suited to his kid's age</li>
                    <li>Kids losing steam mid-task</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-8">
              <p className="text-muted-foreground italic mb-6">
                "I like doing household chores but it should not be like punishment. I will be happy if I
                get rewards and reorganization of work."
              </p>
              <h4 className="font-semibold text-foreground text-lg mb-1">Ayush</h4>
              <p className="text-sm text-muted-foreground mb-6">
                8 &middot; Student, Primary Four &middot; New Jersey, USA
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h5 className="text-sm font-semibold text-foreground mb-2">Goals</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>Feed and care for his pet</li>
                    <li>Feel motivated and self-reliant</li>
                    <li>Do household work with friends</li>
                  </ul>
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-foreground mb-2">Frustrations</h5>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>Chores feel like punishment</li>
                    <li>Little joy without company or supervision</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Ecosystem */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <SectionHeading>Complete Ecosystem</SectionHeading>
          <p className="text-muted-foreground mb-8 max-w-3xl">
            One sustainable loop connects three participants: parents get peace of mind, kids build good
            habits, and reward partners gain new customers.
          </p>
          <img src={KidActsEcoSystemFlow} alt="KidActs Complete Ecosystem Flow" className="rounded-xl shadow-lg mb-10" />
          <div className="flex flex-wrap items-center gap-3">
            {ecosystemFlow.map((step, index) => (
              <div key={step} className="flex items-center gap-3">
                <span className="bg-card rounded-full px-4 py-2 text-sm text-foreground">{step}</span>
                {index < ecosystemFlow.length - 1 && (
                  <ArrowRight size={16} className="text-primary flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coin Economy */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <SectionHeading>Coin Economy</SectionHeading>
          <p className="text-muted-foreground mb-8 max-w-3xl">
            One coin economy keeps every participant aligned. The platform sets the rules, parents and
            kids drive daily activity, and reward partners define what that activity is worth.
          </p>
          <img src={KidActsCoinEconomy} alt="KidActs Coin Economy" className="rounded-xl shadow-lg mb-10" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {coinEconomyRoles.map((item) => (
              <div key={item.step} className="bg-card rounded-xl p-6">
                <span className="text-primary font-semibold text-sm">{item.step}</span>
                <h4 className="font-semibold text-foreground mt-2 mb-2">{item.role}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parent Module */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <SectionHeading>Parent Module</SectionHeading>
          <div className="space-y-16 mt-4">
            {parentModule.map((item) => (
              <div key={item.title}>
                <h4 className="font-display text-xl md:text-2xl font-semibold text-foreground mb-4">
                  {item.title}
                </h4>
                <img
                  src={item.image}
                  alt={`KidActs Parent Module - ${item.title}`}
                  className="rounded-xl shadow-lg mb-6 w-full"
                />
                <p className="text-muted-foreground leading-relaxed max-w-3xl">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kid Module */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <SectionHeading>Kid Module</SectionHeading>
          <p className="text-muted-foreground mb-8 max-w-3xl">
            The kid-facing experience turns responsibility into a game, with missions, coins, and streaks
            that give children a reason to come back every day.
          </p>
          <img src={KidActsKidModule} alt="KidActs Kid Module Screens" className="rounded-xl shadow-lg mb-10" />
          <div className="flex flex-wrap justify-center gap-6">
            {kidModuleFeatures.map((feature) => (
              <div
                key={feature.title}
                className="bg-card rounded-xl p-6 w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
              >
                <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Module */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <SectionHeading>Partner Module</SectionHeading>
          <p className="text-muted-foreground mb-8 max-w-3xl">
            A dedicated web dashboard closes the loop for reward partners, giving local businesses the
            tools to publish rewards, track redemptions, and turn KidActs families into customers.
          </p>
          <PartnerModuleCarousel slides={partnerModuleSlides} />
        </div>
      </section>

      {/* Recognition */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <SectionHeading>Recognition</SectionHeading>
          <p className="text-muted-foreground mb-8 max-w-3xl">
            KidActs was voted Audience Favorite App in Dallas at the ITServe Alliance summit, an early
            signal that the ecosystem was resonating with real families and business partners.
          </p>
          <img
            src={KidActsAudienceFavorite}
            alt="KidActs voted Audience Favorite App in Dallas at ITServe Alliance"
            className="rounded-xl shadow-lg"
          />
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <SectionHeading>Outcomes</SectionHeading>
          <div className="flex flex-wrap justify-center gap-6">
            {outcomes.map((outcome) => (
              <div
                key={outcome.title}
                className="bg-card rounded-xl p-6 w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                <h4 className="font-semibold text-foreground mb-2">{outcome.title}</h4>
                <p className="text-sm text-muted-foreground">{outcome.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reflection */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-6">
          <SectionHeading>Reflection</SectionHeading>
          <p className="text-muted-foreground leading-relaxed max-w-3xl mb-8">
            KidActs pushed me to design beyond a single app into a living ecosystem where parents, kids,
            and local reward partners all have a stake in the outcome. The real challenge was aligning
            incentives for every participant so the system stays motivating long after the novelty of
            gamification wears off, while keeping it playful for kids, trustworthy for parents, and
            commercially viable for partners.
          </p>
          <div className="flex flex-wrap gap-3">
            {reflectionTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground"
              >
                {tag}
              </span>
            ))}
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

export default KidActs;
