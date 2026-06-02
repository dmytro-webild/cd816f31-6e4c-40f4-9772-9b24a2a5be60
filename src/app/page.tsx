"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Award, Droplets, Eye, Globe, Lightbulb, ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="small"
        sizing="largeSizeMediumTitles"
        background="aurora"
        cardStyle="gradient-radial"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Über Uns",
          id: "#about",
        },
        {
          name: "Forschung",
          id: "#research",
        },
        {
          name: "Preise",
          id: "#pricing",
        },
        {
          name: "Prozess",
          id: "#process",
        },
        {
          name: "Kontakt",
          id: "#contact",
        },
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EbFh3zNH6aPSuomkbTjxUNczP0/uploaded-1780443100919-ojbgh1pk.png"
      logoAlt="Elite X Peptides Logo"
      brandName="Elite X Peptides"
      bottomLeftText="Globales Forschungsnetzwerk"
      bottomRightText="kontakt@elitexpeptides.de"
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplitKpi
      background={{
        variant: "animated-grid",
      }}
      title="Elite X Peptides"
      description="Willkommen im Zentrum für höchste Reinheit und Potenz in der Peptidforschung. Bei Elite X Peptides engagieren wir uns für wissenschaftliche Exzellenz und bieten nur die reinsten Forschungspeptide für Ihre Studien an. Entdecken Sie unser Portfolio und treiben Sie Ihre Forschung voran. _Hinweis: Unsere Produkte sind ausschließlich für Forschungszwecke bestimmt und nicht für den menschlichen oder tierischen Verzehr geeignet._"
      kpis={[
        {
          value: "99.9%",
          label: "Reinheit",
        },
        {
          value: "100%",
          label: "Transparenz",
        },
        {
          value: "Top",
          label: "Laborqualität",
        },
      ]}
      enableKpiAnimation={true}
      tag="Forschung & Exzellenz"
      tagIcon={Droplets}
      buttons={[
        {
          text: "Produkte Entdecken",
          href: "#pricing",
        },
        {
          text: "Kontaktieren Sie uns",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/doctor-from-future-concept_23-2151111118.jpg"
      imageAlt="Luxuriöses Labor-Setup mit Peptidfläschchen"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/doctor-from-future-concept_23-2151111247.jpg",
          alt: "Doctor from the future concept",
        },
        {
          src: "http://img.b2bpic.net/free-photo/atypical-researcher-uses-headset-focus-music-experiment-unusual-distinct-approach_482257-133621.jpg",
          alt: "Atypical researcher uses headset for focus music during experiment",
        },
        {
          src: "http://img.b2bpic.net/free-photo/laboratory-worker-analyzing-blood-sample-glass_482257-7732.jpg",
          alt: "Female scientist portrait, serious, professional",
        },
        {
          src: "http://img.b2bpic.net/free-photo/bearded-black-man-wearing-suit-felt-hat_613910-16012.jpg",
          alt: "Male scientist portrait, deep focus, modern lab",
        },
        {
          src: "http://img.b2bpic.net/free-photo/doctor-from-future-concept_23-2151111183.jpg",
          alt: "Young, diverse scientist smiling in high-tech setting",
        },
      ]}
      avatarText="Mehr als 10.000 erfolgreiche Forschungen"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Höchste Reinheit",
          icon: Droplets,
        },
        {
          type: "text-icon",
          text: "Spitzenforschung",
          icon: Eye,
        },
        {
          type: "text-icon",
          text: "Konstante Innovation",
          icon: Lightbulb,
        },
        {
          type: "text-icon",
          text: "Zertifizierte Qualität",
          icon: ShieldCheck,
        },
        {
          type: "text-icon",
          text: "Wissenschaftliche Exzellenz",
          icon: Award,
        },
        {
          type: "text-icon",
          text: "Globale Partner",
          icon: Globe,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Unsere Geschichte: Reinheit durch Forschung"
      description={[
        "Elite X Peptides wurde aus einer tiefen Leidenschaft für wissenschaftliche Entdeckungen und dem Streben nach unübertroffener Qualität gegründet. Wir verstehen die kritische Rolle, die hochreine Peptide in wegweisenden Studien spielen, und haben uns verpflichtet, die besten Materialien für die globale Forschungsgemeinschaft bereitzustellen.",
        "Unser Team aus erfahrenen Wissenschaftlern und Pharmazeuten arbeitet unermüdlich daran, sicherzustellen, dass jedes Produkt, das unser Labor verlässt, strenge Qualitätsstandards erfüllt. Von der Synthese bis zur Verpackung legen wir Wert auf Präzision, Transparenz und die neueste Technologie, um die Integrität Ihrer Forschung zu gewährleisten.",
      ]}
      showBorder={false}
    />
  </div>

  <div id="research" data-section="research">
      <FeatureCardTwentyNine
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      features={[
        {
          title: "Zelluläre Energie",
          description: "Peptide zur Untersuchung mitochondrialer Funktionen und Stoffwechselwege für die Energieoptimierung.",
          imageSrc: "http://img.b2bpic.net/free-photo/dark-background-with-purple-circles_1017-3791.jpg",
          imageAlt: "Abstrakte Darstellung von zellulärer Energie",
          titleImageSrc: "http://img.b2bpic.net/free-photo/cool-background-blank-wallpaper-place-your-concept_1194-641481.jpg",
          buttonText: "Mehr Erfahren",
        },
        {
          title: "Kognitive Verbesserung",
          description: "Forschung zu Peptiden, die neuronale Aktivitäten, Gedächtnis und Lernprozesse modulieren können.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-idea-concept_23-2148882592.jpg",
          imageAlt: "Stilisierte Darstellung des menschlichen Gehirns",
          titleImageSrc: "http://img.b2bpic.net/free-vector/laboratory-flask-logo-collection-vector-illustration_384344-1708.jpg",
          buttonText: "Mehr Erfahren",
        },
        {
          title: "Immunmodulierung",
          description: "Peptide zur Untersuchung der Immunantwort und zur Unterstützung der natürlichen Abwehrmechanismen des Körpers.",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-oil-bubbles-with-defocused-background_23-2148227032.jpg",
          imageAlt: "Mikroskopische Ansicht von Immunzellen",
          titleImageSrc: "http://img.b2bpic.net/free-vector/medical-icons-black-white_1114-179.jpg",
          buttonText: "Mehr Erfahren",
        },
        {
          title: "Gewebe-Regeneration",
          description: "Studien an Peptiden, die zur Beschleunigung von Reparaturprozessen und zur Förderung der Gewebeerneuerung beitragen.",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-air-bubbles-oil-drops-liquid-blurred-background_23-2148205281.jpg",
          imageAlt: "Abstrakte Visualisierung von Zellregeneration",
          titleImageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-abstract-black-white-background_23-2150913841.jpg",
          buttonText: "Mehr Erfahren",
        },
      ]}
      title="Unsere Forschungsschwerpunkte"
      description="Elite X Peptides konzentriert sich auf die Bereitstellung von Peptiden, die eine breite Palette von Forschungsbereichen unterstützen. Unsere Produkte werden sorgfältig ausgewählt, um die fortschrittlichsten Studien in kritischen biologischen Systemen zu ermöglichen."
    />
  </div>

  <div id="quality-pillars" data-section="quality-pillars">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "1",
          value: "1.",
          title: "Premium Reinheit",
          description: "Garantiert höchste Qualität und Reinheit für präzise Forschungsergebnisse.",
          imageSrc: "http://img.b2bpic.net/free-photo/crystal-balls-with-blue-background_23-2150439173.jpg",
          imageAlt: "Golden glänzendes Peptidfläschchen",
        },
        {
          id: "2",
          value: "2.",
          title: "Fortschrittliche Forschung",
          description: "Ständige Innovation und Entwicklung, um an der Spitze der Peptidwissenschaft zu bleiben.",
          imageSrc: "http://img.b2bpic.net/free-photo/set-cosmetic-brushes-shop-window_8353-8403.jpg",
          imageAlt: "Wissenschaftliche Forschungsinstrumente",
        },
        {
          id: "3",
          value: "3.",
          title: "Sicherer & Diskreter Versand",
          description: "Ihre Bestellung wird schnell, sicher und vertraulich geliefert.",
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-man-testing-new-car_23-2148332968.jpg",
          imageAlt: "Sicher verpacktes Paket",
        },
        {
          id: "4",
          value: "4.",
          title: "Höchste Sicherheit",
          description: "Strenge Protokolle zur Gewährleistung der Produktsicherheit und Datenintegrität.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-technologist-white-protective-uniform-holding-tablet-food-production-factory_342744-1226.jpg",
          imageAlt: "Goldschild-Symbol",
        },
        {
          id: "5",
          value: "5.",
          title: "Abholung in Aachen",
          description: "Bequeme und flexible Abholoptionen direkt in unserem Labor in Aachen.",
          imageSrc: "http://img.b2bpic.net/free-photo/currency-exchange-gold-coin-currency-money-icon-sign-symbol-business-financial-concept-3d-background-illustration_56104-2008.jpg",
          imageAlt: "Goldener Kartenpin über Aachen",
        },
      ]}
      title="Unsere 5 Qualitäts-Pfeiler"
      description="Bei Elite X Peptides ist Qualität das Fundament unserer Arbeit. Jeder Pfeiler spiegelt unser Engagement für Exzellenz und Kundenzufriedenheit wider."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "retatrutide-10mg",
          brand: "Elite X Peptides",
          name: "Retatrutide 10mg",
          price: "60€",
          rating: 5,
          reviewCount: "25",
          imageSrc: "http://img.b2bpic.net/free-photo/covid-still-life-with-vaccine_23-2149079581.jpg",
          imageAlt: "Retatrutide 10mg Fläschchen",
        },
        {
          id: "retatrutide-14mg",
          brand: "Elite X Peptides",
          name: "Retatrutide 14mg",
          price: "90€",
          rating: 5,
          reviewCount: "18",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-glasses-abstract-table_23-2149974251.jpg",
          imageAlt: "Retatrutide 14mg Fläschchen",
        },
        {
          id: "retatrutide-15mg",
          brand: "Elite X Peptides",
          name: "Retatrutide 15mg",
          price: "95€",
          rating: 5,
          reviewCount: "12",
          imageSrc: "http://img.b2bpic.net/free-photo/blank-vaccine-label-injection-glass-bottles-with-colored-liquid_53876-96859.jpg",
          imageAlt: "Retatrutide 15mg Fläschchen",
        },
        {
          id: "ghk-cu-100mg",
          brand: "Elite X Peptides",
          name: "GHK-Cu 100mg",
          price: "60€",
          rating: 5,
          reviewCount: "30",
          imageSrc: "http://img.b2bpic.net/free-photo/medical-elements-assortment-vaccination-close-up_23-2148613970.jpg",
          imageAlt: "GHK-Cu 100mg Fläschchen",
        },
        {
          id: "mt2-10mg",
          brand: "Elite X Peptides",
          name: "MT2 10mg",
          price: "35€",
          rating: 5,
          reviewCount: "22",
          imageSrc: "http://img.b2bpic.net/free-photo/female-scientist-lab-with-medical-mask_23-2148491974.jpg",
          imageAlt: "MT2 10mg Fläschchen",
        },
        {
          id: "tb-500",
          brand: "Elite X Peptides",
          name: "TB-500 10mg",
          price: "45€",
          rating: 5,
          reviewCount: "15",
          imageSrc: "http://img.b2bpic.net/free-photo/arrangement-vaccination-elements-covid19_23-2148880526.jpg",
          imageAlt: "TB-500 10mg Fläschchen",
        },
        {
          id: "bpc-157",
          brand: "Elite X Peptides",
          name: "BPC-157 5mg",
          price: "40€",
          rating: 5,
          reviewCount: "19",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-dropper-bottle-with-amber-liquid-bubbles_9975-133715.jpg",
          imageAlt: "BPC-157 5mg Fläschchen",
        },
        {
          id: "ipamorelin",
          brand: "Elite X Peptides",
          name: "Ipamorelin 10mg",
          price: "50€",
          rating: 5,
          reviewCount: "10",
          imageSrc: "http://img.b2bpic.net/free-photo/coronavirus-vaccination-arrangement-purple_23-2148961566.jpg",
          imageAlt: "Ipamorelin 10mg Fläschchen",
        },
        {
          id: "cjc-1295",
          brand: "Elite X Peptides",
          name: "CJC-1295 10mg",
          price: "50€",
          rating: 5,
          reviewCount: "14",
          imageSrc: "http://img.b2bpic.net/free-photo/oriental-spices-small-bottles_23-2147684854.jpg",
          imageAlt: "CJC-1295 10mg Fläschchen",
        },
        {
          id: "bac-wasser",
          brand: "Elite X Peptides",
          name: "BAC-Wasser 3ml / 10ml",
          price: "5€ / 10€",
          rating: 5,
          reviewCount: "8",
          imageSrc: "asset://product-bac-wasser",
          imageAlt: "BAC-Wasser Fläschchen",
        },
        {
          id: "spritzen",
          brand: "Elite X Peptides",
          name: "U40 Insulinspritzen (10 Stück)",
          price: "20€",
          rating: 5,
          reviewCount: "7",
          imageSrc: "http://img.b2bpic.net/free-photo/stop-coronavirus-concept-medical-syringe-symbol-vaccination-red-background_559531-10321.jpg",
          imageAlt: "U40 Insulinspritzen",
        },
      ]}
      title="Unsere Preisliste"
      description="Entdecken Sie unser umfassendes Angebot an hochwertigen Forschungspeptiden. Alle Produkte sind mit höchster Reinheit und Potenz für Ihre wissenschaftlichen Projekte verfügbar."
    />
  </div>

  <div id="process" data-section="process">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "step-1",
          title: "1. Produkt auswählen",
          content: "Durchsuchen Sie unser hochwertiges Sortiment und wählen Sie die benötigten Peptide für Ihre Forschungszwecke aus. Jedes Produkt ist detailliert beschrieben.",
        },
        {
          id: "step-2",
          title: "2. Bestellung aufgeben",
          content: "Legen Sie Ihre Auswahl in den Warenkorb und schließen Sie den sicheren Bestellvorgang ab. Wir bieten verschiedene diskrete Zahlungsmethoden an.",
        },
        {
          id: "step-3",
          title: "3. Lieferung erhalten",
          content: "Ihre Bestellung wird schnell und diskret versandt. Wir sorgen für eine sichere Zustellung direkt an Ihre Adresse oder zur Abholung in Aachen.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/green-check-mark-gold-circle_84443-94487.jpg"
      imageAlt="Abstrakter Workflow-Prozess"
      mediaAnimation="slide-up"
      mediaPosition="left"
      title="Ihr Bestellprozess"
      description="Erleben Sie einen reibungslosen und effizienten Weg zu Ihren Forschungspeptiden. Elite X Peptides macht den Bestellvorgang einfach und transparent, in nur drei Schritten."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="legal-disclaimer" data-section="legal-disclaimer">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Rechtlicher Disclaimer"
      description={[
        "Die auf dieser Website angebotenen Produkte sind ausschließlich für Forschungszwecke bestimmt und nicht für den menschlichen oder tierischen Verzehr, Diagnostik, Therapie oder andere medizinische Zwecke zugelassen. Elite X Peptides übernimmt keine Verantwortung für den Missbrauch dieser Produkte. Vor der Bestellung müssen alle Kunden bestätigen, dass sie die Produkte nur für die vorgesehenen Forschungszwecke verwenden werden.",
        "Alle Informationen auf dieser Website dienen nur zu Bildungszwecken und sollten nicht als medizinische Beratung ausgelegt werden. Es liegt in der Verantwortung des Käufers, alle geltenden Gesetze und Vorschriften bezüglich des Kaufs und der Verwendung dieser Produkte einzuhalten. Elite X Peptides haftet nicht für Schäden, die aus der unsachgemäßen Verwendung der auf dieser Website verkauften Produkte entstehen.",
      ]}
      showBorder={false}
    />
  </div>

  <div id="disclaimer-banner" data-section="disclaimer-banner">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      text="Wichtiger Hinweis: Unsere Produkte sind ausschließlich für Labor- und Forschungszwecke bestimmt. Sie sind nicht für den menschlichen oder tierischen Verzehr vorgesehen."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      text="Bleiben Sie in Verbindung mit Elite X Peptides. Kontaktieren Sie uns über unsere sozialen Kanäle für schnelle Unterstützung, Updates und um Teil unserer Forschungsgemeinschaft zu werden."
      buttons={[
        {
          text: "TikTok: @elite_x_peptides",
          href: "https://www.tiktok.com/@elite_x_peptides",
        },
        {
          text: "Telegram: @EliteXpeptides",
          href: "https://t.me/EliteXpeptides",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EbFh3zNH6aPSuomkbTjxUNczP0/uploaded-1780443100919-ojbgh1pk.png"
      logoAlt="Elite X Peptides Logo"
      logoText="Elite X Peptides"
      leftLink={{
        text: "Impressum",
        href: "#legal-disclaimer",
      }}
      rightLink={{
        text: "Datenschutz",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
