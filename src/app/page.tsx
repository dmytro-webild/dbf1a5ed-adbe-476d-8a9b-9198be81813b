"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Edit, Search, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="compact"
        sizing="medium"
        background="noise"
        cardStyle="layered-gradient"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#features",
        },
        {
          name: "Results",
          id: "#metrics",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Insights",
          id: "#blog",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      button={{
        text: "See Our Work",
        href: "#features",
      }}
      brandName="GrowthCatalyst Agency"
    />
  </div>

  <div id="home" data-section="home">
      <HeroOverlayTestimonial
      title="Marketing that drives measurable business growth"
      description="We combine strategy, creativity, and data to build campaigns that convert. Proven results for B2B and ecommerce brands."
      testimonials={[
        {
          name: "Sarah Chen",
          handle: "@TechSolutions",
          testimonial: "GrowthCatalyst transformed our lead generation strategy, resulting in a 300% increase in qualified leads. Their data-driven approach is truly unmatched!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-smiling-kitchen_107420-12357.jpg?_wi=1",
          imageAlt: "Sarah Chen, Tech Solutions CEO",
        },
        {
          name: "Mark Johnson",
          handle: "@EcomVentures",
          testimonial: "Our e-commerce sales skyrocketed after partnering with GrowthCatalyst. Their paid ads expertise delivered an incredible ROI.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/single-gesture-lifestyle-white-male_1262-2168.jpg?_wi=1",
          imageAlt: "Mark Johnson, Ecom Ventures Founder",
        },
        {
          name: "Emily Rodriguez",
          handle: "@InnovateB2B",
          testimonial: "From SEO to content, GrowthCatalyst provided a holistic strategy that significantly boosted our online visibility and organic traffic.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-businesswoman-looking-camera-office_1301-4957.jpg",
          imageAlt: "Emily Rodriguez, Innovate B2B Marketing Director",
        },
        {
          name: "David Lee",
          handle: "@GlobalConnect",
          testimonial: "Their team deeply understands the B2B landscape. Our engagement metrics improved dramatically, leading to higher conversion rates across the board.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-handsome-bearded-male-wearing-stylish-sui_613910-12110.jpg",
          imageAlt: "David Lee, Global Connect VP of Sales",
        },
        {
          name: "Jessica Kim",
          handle: "@StartupSpark",
          testimonial: "Working with GrowthCatalyst was a game-changer. They provided clear insights and executed campaigns flawlessly, driving real business impact.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-corporate-woman-looks-dreamy-smiles-stands-outside-street-leans-her-head-hands-d_1258-122007.jpg",
          imageAlt: "Jessica Kim, Startup Spark CEO",
        },
      ]}
      buttons={[
        {
          text: "See Our Work",
          href: "#features",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/smiling-female-staff-airport-terminal_107420-85049.jpg",
          alt: "Client Avatar 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/picture-happy-loving-interracial-couple-posing-attractive-young-caucasian-woman-cheerful-african-guy-neat-clothes-smiling-broadly-expressing-joy-receiving-good-positive-news_343059-1520.jpg",
          alt: "Client Avatar 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-attractive-man-glasses-is-posing-photographer-studio_613910-2638.jpg",
          alt: "Client Avatar 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/black-businessman-sad-expression_1194-2739.jpg",
          alt: "Client Avatar 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-business-woman-looking-up-copy-space_1262-3088.jpg",
          alt: "Smiling Business Woman Looking up at Copy Space",
        },
      ]}
      avatarText="Join 2,000+ businesses growing with us"
      imageSrc="http://img.b2bpic.net/free-photo/shoulder-view-african-american-startup-employee-looking-laptop-screen-with-business-analytics-charts-sitting-desk-close-focus-portable-computer-display-with-sales-results_482257-38698.jpg?_wi=1"
      imageAlt="Modern marketing agency office with team collaborating"
      showBlur={true}
      textPosition="bottom"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Expertise"
      title="Your Growth Partner"
      description="We are a full-service marketing agency dedicated to helping B2B and e-commerce businesses achieve exceptional growth and ROI. Our data-driven approach ensures every strategy is tailored for your unique challenges."
      subdescription="From SEO to paid media, content creation to conversion optimization, our team delivers integrated solutions designed for measurable impact."
      icon={Sparkles}
      imageSrc="http://img.b2bpic.net/free-photo/coworkers-use-technology-office_482257-120242.jpg"
      imageAlt="Marketing team collaborating on a strategy, looking at charts"
      mediaAnimation="background-highlight"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBento
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Search Engine Optimization (SEO)",
          description: "Boost your organic visibility and drive qualified traffic with our expert SEO strategies, including technical SEO, content optimization, and link building.",
          bentoComponent: "reveal-icon",
          icon: Search,
          imageSrc: "http://img.b2bpic.net/free-photo/network-connection-graphic-overlay-background-computer-screen_53876-120779.jpg",
          imageAlt: "digital marketing globe network",
        },
        {
          title: "Paid Media Management",
          description: "Maximize your ad spend ROI with targeted campaigns across Google Ads, social media, and programmatic advertising. We focus on conversions and efficiency.",
          bentoComponent: "animated-bar-chart",
          imageSrc: "http://img.b2bpic.net/free-photo/shoulder-view-african-american-startup-employee-looking-laptop-screen-with-business-analytics-charts-sitting-desk-close-focus-portable-computer-display-with-sales-results_482257-38698.jpg?_wi=2",
          imageAlt: "digital marketing globe network",
        },
        {
          title: "Content Marketing",
          description: "Attract, engage, and convert your audience with compelling content that resonates. From blog posts to whitepapers, we craft narratives that drive results.",
          bentoComponent: "reveal-icon",
          icon: Edit,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-smiling-kitchen_107420-12357.jpg?_wi=2",
          imageAlt: "digital marketing globe network",
        },
        {
          title: "Conversion Rate Optimization (CRO)",
          description: "Turn more visitors into customers. Our CRO specialists optimize your website and funnels for maximum performance, using A/B testing and user behavior analysis.",
          bentoComponent: "globe",
          imageSrc: "http://img.b2bpic.net/free-photo/single-gesture-lifestyle-white-male_1262-2168.jpg?_wi=2",
          imageAlt: "digital marketing globe network",
        },
      ]}
      title="Integrated Strategies for Digital Domination"
      description="We offer a comprehensive suite of marketing services designed to elevate your brand, engage your audience, and drive revenue growth."
      tag="Our Services"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "metric-1",
          value: "250%+",
          description: "Average increase in qualified leads for B2B clients",
        },
        {
          id: "metric-2",
          value: "4.5x",
          description: "Average return on ad spend (ROAS) for e-commerce campaigns",
        },
        {
          id: "metric-3",
          value: "60%+",
          description: "Average increase in organic traffic within 12 months",
        },
      ]}
      title="Driving Tangible Results for Our Clients"
      description="Our commitment to data-driven marketing translates into significant, measurable gains for our clients across various industries."
      tag="Our Impact"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "AssetForge",
        "Global Dynamics",
        "Apex Innovations",
        "SwiftSolutions",
        "QuantumWorks",
        "BrightSpark",
        "VisionaryTech",
        "UnifiedLogic",
        "SynergySystems",
      ]}
      title="Partners in Success"
      description="We are proud to partner with leading B2B and e-commerce brands, helping them achieve their marketing objectives and scale their operations."
      tag="Trusted By"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="GrowthCatalyst truly understands what it takes to drive results in a competitive market. Their strategic insights and flawless execution led to a significant boost in our online presence and a measurable increase in MQLs. Highly recommend!"
      rating={5}
      author="Marcus Thorne, Head of Marketing at InnovateCo"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/her-predictions-are-going-good-direction_329181-18104.jpg",
          alt: "Sophia Miller",
        },
        {
          src: "http://img.b2bpic.net/free-photo/successful-young-man-stylish-hat-relaxing-alone-cozy-cafeteria-lunch-break-looking-with-happy-expression_273609-1935.jpg",
          alt: "Alex Thompson",
        },
        {
          src: "http://img.b2bpic.net/free-photo/confident-young-pretty-woman-putting-hand-chin-looking-front-isolated-green-wall_141793-110265.jpg",
          alt: "Isabelle Garcia",
        },
        {
          src: "http://img.b2bpic.net/free-photo/fashionable-hipster-guy-sitting-with-woman-cafe_273609-6827.jpg",
          alt: "Ethan Wright",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-pretty-woman-sitting-table-trench-coat-working-laptop-co-working-office-wearing-glasses-smiling-happy-positive-workplace_285396-65.jpg",
          alt: "Portrait of young pretty woman sitting at table in trench coat working on laptop in co-working office, wearing glasses, smiling, happy, positive, workplace",
        },
      ]}
      ratingAnimation="background-highlight"
      avatarsAnimation="background-highlight"
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardTwo
      textboxLayout="default"
      useInvertedBackground={false}
      title="Proven Strategies, Real Results"
      description="Explore our latest articles and in-depth case studies showcasing how our strategies deliver exceptional performance for our clients."
      tag="Insights & Case Studies"
      blogs={[
        {
          id: "blog-1",
          category: "SEO",
          title: "How B2B SaaS Increased Organic Leads by 150%",
          excerpt: "A deep dive into our SEO strategy that delivered massive organic growth for a leading SaaS platform. Learn about keyword research, content clusters, and technical optimizations.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-influencer-checks-phone-with-mockup-screen-activity-social-media_482257-126521.jpg",
          imageAlt: "SEO strategy dashboard",
          authorName: "Jane Doe",
          authorAvatar: "http://img.b2bpic.net/free-photo/medium-shot-woman-holding-smartphone_23-2150208247.jpg",
          date: "May 1, 2024",
        },
        {
          id: "blog-2",
          category: "Paid Ads",
          title: "E-commerce Success: Achieving 5x ROAS with Google Ads",
          excerpt: "Discover how we optimized Google Ads campaigns for an e-commerce client, significantly boosting their revenue and return on ad spend through precise targeting and ad copy.",
          imageSrc: "http://img.b2bpic.net/free-photo/laptop-with-pie-charts-it-pen_1232-1193.jpg",
          imageAlt: "Paid advertising campaign chart",
          authorName: "John Smith",
          authorAvatar: "http://img.b2bpic.net/free-photo/front-view-smiley-man-posing_23-2150171293.jpg",
          date: "April 15, 2024",
        },
        {
          id: "blog-3",
          category: "Content Marketing",
          title: "Crafting Engaging Content That Converts for Tech Startups",
          excerpt: "Learn the secrets behind creating content that not only attracts but also converts. We share our framework for developing high-impact content strategies for fast-growing tech startups.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-white-background-pushpin-map_23-2148510474.jpg",
          imageAlt: "Content marketing workflow",
          authorName: "Alice Johnson",
          authorAvatar: "http://img.b2bpic.net/free-photo/3d-character-emerging-from-smartphone_23-2151336538.jpg",
          date: "April 1, 2024",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Get Started"
      title="Ready to Grow Your Business?"
      description="Schedule a free consultation with our experts to discuss your marketing goals and discover how we can help you achieve them. Let's build your success story together."
      imageSrc="http://img.b2bpic.net/free-photo/first-day-new-job_1098-750.jpg"
      imageAlt="Marketing agency team working together"
      mediaAnimation="background-highlight"
      inputPlaceholder="Enter your email"
      buttonText="Schedule Consultation"
      termsText="By clicking Schedule Consultation you're confirming that you agree with our Privacy Policy."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="GrowthCatalyst"
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "SEO",
              href: "#features",
            },
            {
              label: "Paid Media",
              href: "#features",
            },
            {
              label: "Content Marketing",
              href: "#features",
            },
            {
              label: "CRO",
              href: "#features",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Case Studies",
              href: "#blog",
            },
            {
              label: "Results",
              href: "#metrics",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "Blog",
              href: "#blog",
            },
            {
              label: "FAQs",
              href: "#",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 GrowthCatalyst Agency. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
