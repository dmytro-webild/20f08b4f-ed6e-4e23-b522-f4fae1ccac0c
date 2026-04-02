"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="compact"
        sizing="largeSmallSizeLargeTitles"
        background="noise"
        cardStyle="glass-depth"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Αρχική",
          id: "#hero",
        },
        {
          name: "Υπηρεσίες",
          id: "#services",
        },
        {
          name: "Σχετικά",
          id: "#about",
        },
        {
          name: "Κριτικές",
          id: "#testimonials",
        },
        {
          name: "Επικοινωνία",
          id: "#contact",
        },
      ]}
      brandName="Constantinos Hair Avenue"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "plain",
      }}
      title="Luxury Hair Studio"
      description="20 χρόνια διεθνούς εμπειρίας συναντούν την πολυτέλεια στη φροντίδα μαλλιών. Αφιερωμένο στο μοναδικό σας στυλ και την κομψότητα."
      buttons={[
        {
          text: "Κράτηση",
          href: "#contact",
        },
        {
          text: "Υπηρεσίες",
          href: "#services",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-getting-her-hair-cut-beauty-salon_23-2149167400.jpg"
      imageAlt="Constantinos Hair Avenue luxury interior"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-confident-man-home-office_329181-20664.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-blonde-girl-smiling-happy-standing-city_839833-24626.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-portrait-girl-with-blonde-wavy-hair-modern-luxury-room-young-woman-smiling-wearing-stylish-elegant-black-dress-with-paillettes-sleeves_197531-2859.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-beautiful-woman-hairdresser-apron-holding-hair-brush-looking-front-amazed-surprised-standing-orange-wall_141793-64914.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/model-career-kit-still-life-top-view_23-2150217977.jpg",
          alt: "Client 5",
        },
      ]}
      avatarText="10.000+ Ικανοποιημένοι πελάτες εμπιστεύονται το στυλ τους σε εμάς."
      marqueeItems={[
        {
          type: "text",
          text: "Balayage",
        },
        {
          type: "text",
          text: "Haircut",
        },
        {
          type: "text",
          text: "Bridal Styling",
        },
        {
          type: "text",
          text: "Keratin Treatment",
        },
        {
          type: "text",
          text: "Professional Color",
        },
      ]}
    />
  </div>

  <div id="stats" data-section="stats">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "20+",
          description: "Χρόνια Εμπειρίας",
        },
        {
          id: "m2",
          value: "10k+",
          description: "Ευτυχισμένοι Πελάτες",
        },
        {
          id: "m3",
          value: "4.9",
          description: "Βαθμολογία Google",
        },
      ]}
      title="Η Κληρονομιά μας"
      description="Πολυετής εμπειρία και εμπιστοσύνη."
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Colouring",
          tags: [
            "Balayage",
            "Custom Colour",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/model-career-kit-still-life-top-view_23-2150217977.jpg?_wi=1",
          imageAlt: "Professional Colouring",
        },
        {
          id: "f2",
          title: "Styling",
          tags: [
            "Blowdry",
            "Cuts",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/model-career-kit-still-life-top-view_23-2150217977.jpg?_wi=2",
          imageAlt: "Expert Styling",
        },
        {
          id: "f3",
          title: "Bridal",
          tags: [
            "Special Events",
            "Updos",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/model-career-kit-still-life-top-view_23-2150217977.jpg?_wi=3",
          imageAlt: "Bridal Hair",
        },
      ]}
      title="Premium Υπηρεσίες"
      description="Master techniques από διεθνείς ακαδημίες όπως Toni & Guy, Vidal Sassoon και TiGi."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Δημήτρης Π.",
          role: "Πελάτης",
          testimonial: "Ο επαγγελματισμός και η ποιότητα εδώ είναι απαράμιλλα. Ο Κωνσταντίνος είναι πραγματικός μάστορας.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-confident-man-home-office_329181-20664.jpg",
        },
        {
          id: "t2",
          name: "Αντώνης Ιωάννου",
          role: "Πελάτης",
          testimonial: "Εξαιρετικό κομμωτήριο! Ο Κωνσταντίνος είναι πραγματικός επαγγελματίας.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-blonde-girl-smiling-happy-standing-city_839833-24626.jpg?_wi=1",
        },
        {
          id: "t3",
          name: "Έρση Σ.",
          role: "Πελάτης",
          testimonial: "Αναζήτησα κομμωτήριο στα Τρίκαλα και το επέλεξα βάσει των κριτικών. Εξαιρετική δουλειά!",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-portrait-girl-with-blonde-wavy-hair-modern-luxury-room-young-woman-smiling-wearing-stylish-elegant-black-dress-with-paillettes-sleeves_197531-2859.jpg",
        },
        {
          id: "t4",
          name: "Μαρία Κ.",
          role: "Πελάτης",
          testimonial: "Οι καλύτερες θεραπείες κερατίνης που έχω δοκιμάσει ποτέ.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-woman-hairdresser-apron-holding-hair-brush-looking-front-amazed-surprised-standing-orange-wall_141793-64914.jpg",
        },
        {
          id: "t5",
          name: "Γιώργος Ν.",
          role: "Πελάτης",
          testimonial: "Κορυφαία εξυπηρέτηση, εξαιρετική ατμόσφαιρα και απόλυτος επαγγελματισμός.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-blonde-girl-smiling-happy-standing-city_839833-24626.jpg?_wi=2",
        },
      ]}
      title="Εμπειρίες Πελατών"
      description="Τι λένε οι πελάτες μας για την ποιότητα και τον επαγγελματισμό μας."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Πού βρίσκεστε;",
          content: "Βρισκόμαστε στην οδό Καποδιστρίου 2, Τρίκαλα 421 31.",
        },
        {
          id: "q2",
          title: "Ποιες είναι οι ώρες λειτουργίας;",
          content: "Είμαστε ανοιχτά από τις 9:00 π.μ. Παρακαλούμε καλέστε για προγραμματισμό ραντεβού.",
        },
        {
          id: "q3",
          title: "Προσφέρετε θεραπείες κερατίνης;",
          content: "Ναι, ειδικευόμαστε στις υπηρεσίες Amazon Keratin, Keratin Botox και Brazilian Keratin.",
        },
      ]}
      title="Συχνές Ερωτήσεις"
      description="Όσα θέλετε να μάθετε για το κομμωτήριό μας."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      title="Επισκεφθείτε το Σαλόνι μας"
      description="Έτοιμοι για μια μεταμόρφωση; Καλέστε μας τώρα για να κλείσετε το ραντεβού σας."
      imageSrc="http://img.b2bpic.net/free-photo/model-career-kit-still-life-top-view_23-2150217977.jpg?_wi=4"
      mediaAnimation="slide-up"
      buttonText="Κλείστε ραντεβού"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Constantinos Hair Avenue"
      columns={[
        {
          title: "Υπηρεσίες",
          items: [
            {
              label: "Styling",
              href: "#services",
            },
            {
              label: "Colouring",
              href: "#services",
            },
            {
              label: "Keratin",
              href: "#services",
            },
          ],
        },
        {
          title: "Επικοινωνία",
          items: [
            {
              label: "2431 070768",
              href: "tel:2431070768",
            },
            {
              label: "Kapodistriou 2, Trikala",
              href: "#contact",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Constantinos Hair Avenue. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
