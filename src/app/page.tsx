"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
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
          name: "Home",          id: "#home"},
        {
          name: "About",          id: "#about"},
        {
          name: "Services",          id: "#features"},
        {
          name: "Results",          id: "#metrics"},
        {
          name: "Testimonials",          id: "#testimonials"},
        {
          name: "Insights",          id: "#blog"},
        {
          name: "Contact",          id: "#contact"},
      ]}
      button={{
        text: "See Our Work",        href: "#features"}}
      brandName="TDV."
    />
  </div>

  <div id="home" data-section="home">
      <HeroOverlay
      title="Marketing that drives measurable business growth"
      description="We combine strategy, creativity, and data to build campaigns that convert. Proven results for B2B and ecommerce brands."
      buttons={[
        {
          text: "See Our Work",          href: "#features"},
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/shoulder-view-african-american-startup-employee-looking-laptop-screen-with-business-analytics-charts-sitting-desk-close-focus-portable-computer-display-with-sales-results_482257-38698.jpg"
      imageAlt="Marketing agency team collaboration"
      showDimOverlay={true}
      showBlur={true}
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
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ep3bZCXIgKtfCOlEPiXPXMrXMK/uploaded-1780862203061-mcv7r0sq.png"
      imageAlt="Marketing team collaborating on a strategy, looking at charts"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBento
      textboxLayout="default"
      useInvertedBackground={false}
      animationType="blur-reveal"
      features={[
        {
          title: "Search Engine Optimization (SEO)",          description: "Boost your organic visibility and drive qualified traffic with our expert SEO strategies, including technical SEO, content optimization, and link building.",          bentoComponent: "reveal-icon",          icon: Search
        },
        {
          title: "Paid Media Management",          description: "Maximize your ad spend ROI with targeted campaigns across Google Ads, social media, and programmatic advertising. We focus on conversions and efficiency.",          bentoComponent: "animated-bar-chart"
        },
        {
          title: "Content Marketing",          description: "Attract, engage, and convert your audience with compelling content that resonates. From blog posts to whitepapers, we craft narratives that drive results.",          bentoComponent: "reveal-icon",          icon: Edit
        },
        {
          title: "Conversion Rate Optimization (CRO)",          description: "Turn more visitors into customers. Our CRO specialists optimize your website and funnels for maximum performance, using A/B testing and user behavior analysis.",          bentoComponent: "globe"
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
      animationType="blur-reveal"
      metrics={[
        {
          id: "metric-1",          value: "250%+",          description: "Average increase in qualified leads for B2B clients"},
        {
          id: "metric-2",          value: "4.5x",          description: "Average return on ad spend (ROAS) for e-commerce campaigns"},
        {
          id: "metric-3",          value: "60%+",          description: "Average increase in organic traffic within 12 months"},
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
        "AssetForge",        "Global Dynamics",        "Apex Innovations",        "SwiftSolutions",        "QuantumWorks",        "BrightSpark",        "VisionaryTech",        "UnifiedLogic",        "SynergySystems"]}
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
          src: "http://img.b2bpic.net/free-photo/her-predictions-are-going-good-direction_329181-18104.jpg",          alt: "Sophia Miller"},
        {
          src: "http://img.b2bpic.net/free-photo/successful-young-man-stylish-hat-relaxing-alone-cozy-cafeteria-lunch-break-looking-with-happy-expression_273609-1935.jpg",          alt: "Alex Thompson"},
        {
          src: "http://img.b2bpic.net/free-photo/confident-young-pretty-woman-putting-hand-chin-looking-front-isolated-green-wall_141793-110265.jpg",          alt: "Isabelle Garcia"},
        {
          src: "http://img.b2bpic.net/free-photo/fashionable-hipster-guy-sitting-with-woman-cafe_273609-6827.jpg",          alt: "Ethan Wright"},
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-pretty-woman-sitting-table-trench-coat-working-laptop-co-working-office-wearing-glasses-smiling-happy-positive-workplace_285396-65.jpg",          alt: "Portrait of young pretty woman sitting at table in trench coat working on laptop in co-working office, wearing glasses, smiling, happy, positive, workplace"},
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="blur-reveal"
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardTwo
      textboxLayout="default"
      useInvertedBackground={false}
      animationType="blur-reveal"
      title="Proven Strategies, Real Results"
      description="Explore our latest articles and in-depth case studies showcasing how our strategies deliver exceptional performance for our clients."
      tag="Insights & Case Studies"
      blogs={[
        {
          id: "blog-1",          category: "SEO",          title: "How B2B SaaS Increased Organic Leads by 150%",          excerpt: "A deep dive into our SEO strategy that delivered massive organic growth for a leading SaaS platform. Learn about keyword research, content clusters, and technical optimizations.",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ep3bZCXIgKtfCOlEPiXPXMrXMK/uploaded-1780862218691-zr939xp1.png",          imageAlt: "SEO strategy dashboard",          authorName: "Jane Doe",          authorAvatar: "http://img.b2bpic.net/free-photo/medium-shot-woman-holding-smartphone_23-2150208247.jpg",          date: "May 1, 2024"},
        {
          id: "blog-2",          category: "Paid Ads",          title: "E-commerce Success: Achieving 5x ROAS with Google Ads",          excerpt: "Discover how we optimized Google Ads campaigns for an e-commerce client, significantly boosting their revenue and return on ad spend through precise targeting and ad copy.",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ep3bZCXIgKtfCOlEPiXPXMrXMK/uploaded-1780862203061-b9v24ppx.png",          imageAlt: "Paid advertising campaign chart",          authorName: "John Smith",          authorAvatar: "http://img.b2bpic.net/free-photo/front-view-smiley-man-posing_23-2150171293.jpg",          date: "April 15, 2024"},
        {
          id: "blog-3",          category: "Content Marketing",          title: "Crafting Engaging Content That Converts for Tech Startups",          excerpt: "Learn the secrets behind creating content that not only attracts but also converts. We share our framework for developing high-impact content strategies for fast-growing tech startups.",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ep3bZCXIgKtfCOlEPiXPXMrXMK/uploaded-1780862203061-mcv7r0sq.png",          imageAlt: "Content marketing workflow",          authorName: "Alice Johnson",          authorAvatar: "http://img.b2bpic.net/free-photo/3d-character-emerging-from-smartphone_23-2151336538.jpg",          date: "April 1, 2024"},
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient"}}
      tag="Get Started"
      title="Ready to Grow Your Business?"
      description="Schedule a free consultation with our experts to discuss your marketing goals and discover how we can help you achieve them. Let's build your success story together."
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Ep3bZCXIgKtfCOlEPiXPXMrXMK/uploaded-1780862203061-lbyc1grl.png"
      imageAlt="Marketing agency team working together"
      mediaAnimation="blur-reveal"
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
          title: "Services",          items: [
            {
              label: "SEO",              href: "#features"},
            {
              label: "Paid Media",              href: "#features"},
            {
              label: "Content Marketing",              href: "#features"},
            {
              label: "CRO",              href: "#features"},
          ],
        },
        {
          title: "Company",          items: [
            {
              label: "About Us",              href: "#about"},
            {
              label: "Case Studies",              href: "#blog"},
            {
              label: "Results",              href: "#metrics"},
            {
              label: "Contact",              href: "#contact"},
          ],
        },
        {
          title: "Resources",          items: [
            {
              label: "Blog",              href: "#blog"},
            {
              label: "FAQs",              href: "#"},
            {
              label: "Privacy Policy",              href: "#"},
            {
              label: "Terms of Service",              href: "#"},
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