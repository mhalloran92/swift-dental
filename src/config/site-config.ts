export const siteConfig = {
  name: "Swift Dental",
  fullName: "Swift Dental Care",
  description: "Modern dental care with same-day appointments in [City]",
  nav: [
    { id: "hero", label: "Overview" },
    { id: "book", label: "Book Now" },
    { id: "trust", label: "Provider" },
    { id: "testimonials", label: "Results" },
    { id: "logistics", label: "What to Expect" },
  ],
  author: {
    name: "Dr. [First Last]",
    title: "Lead Dentist",
    initials: "[XX]",
    bio: "Dedicated to comfortable, modern dental care for the [City] community.",
    fullBio: "Dr. [Name] provides structured, evidence-based dental care focused on prevention and long-term oral health. Whether you're coming in for a cleaning or a full smile restoration, every treatment plan starts with a thorough exam and a clear explanation of your options.",
    image: "/moorestown_chiropractor_profile_1776373394451.png",
  },
  location: {
    city: "[City]",
    address: "123 Main Street, [City] [State] [ZIP]",
  },
  contact: {
    phone: "[Phone]",
    email: "[email]@swiftdental.com",
  },
  calendly: {
    url: "https://calendly.com/michael-halloranai",
  },
  theme: {
    primary: "#0066FF",
  },
  credentials: [
    "Doctor of Dental Surgery (DDS)",
    "Evidence-based clinical approach",
    "Preventive & restorative care focus",
  ],
  services: [
    {
      id: "new-patient",
      name: "New Patient Exam",
      focus: "Comprehensive exam, X-rays, and treatment plan",
      duration: "60 min",
      idealFor: "New patients · First visit",
      frequency: "Recommended once, then routine cleanings every 6 months.",
      price: "Starting at $150",
      calendlyUrl: "https://calendly.com/michael-halloranai/new-patient-exam",
    },
    {
      id: "cleaning",
      name: "Routine Cleaning",
      focus: "Professional cleaning and preventive care",
      duration: "45 min",
      idealFor: "Returning patients · Preventive maintenance",
      frequency: "Recommended every 6 months.",
      price: "Starting at $120",
      calendlyUrl: "https://calendly.com/michael-halloranai/routine-cleaning",
    },
    {
      id: "whitening",
      name: "Teeth Whitening",
      focus: "In-office whitening treatment for visible results",
      duration: "60 min",
      idealFor: "Patients looking to brighten their smile",
      frequency: "Touch-ups every 6-12 months as needed.",
      price: "Starting at $250",
      calendlyUrl: "https://calendly.com/michael-halloranai/teeth-whitening",
    },
    {
      id: "emergency",
      name: "Emergency Visit",
      focus: "Same-day care for pain, chips, or urgent dental issues",
      duration: "30 min",
      idealFor: "Pain - Broken tooth - Lost filling",
      frequency: "As needed.",
      price: "Starting at $100",
      calendlyUrl: "https://calendly.com/michael-halloranai/emergency-visit",
    },
  ],
  approach: [
    {
      title: "Exam-first",
      text: "Every visit starts with a thorough assessment so you always know exactly what's going on and why.",
    },
    {
      title: "Prevention-focused",
      text: "We catch small problems before they become expensive ones — clear plans, no surprises.",
    },
    {
      title: "Comfort-driven",
      text: "Modern techniques and a low-pressure environment for patients who've avoided the dentist.",
    },
  ]
};
