/**
 * A Step Above Child Care — site settings
 * ---------------------------------------
 * Edit this file to update the details Lex can change without
 * touching the page layout. Save it, refresh the browser.
 * No build step.
 *
 * Phone, address, license number, ages, and capacity are already
 * filled in from the verified center information. Leave unknown
 * items blank or as marked placeholders — do not invent them.
 */
window.SITE_CONFIG = {
  // Live website address, with https and no path.
  // Leave "" until a domain is connected.
  // Example: "https://astepabovechildcarema.com"
  siteUrl: "",

  phone: "(774) 319-4756",
  // Digits only, with country code, used for tap-to-call links.
  phoneTel: "+17743194756",

  // Center email. Set emailIsPlaceholder to true only if this
  // address should be hidden again.
  email: "astepabovechildcare26@gmail.com",
  emailIsPlaceholder: false,

  // EDIT: hours. While `lines` is empty, the site says
  // "Contact us for current hours."
  // When hours are confirmed, fill `lines` (and optional `schema`
  // for Google). Example — delete the // to use it:
  // lines: [
  //   { days: "Monday – Friday", time: "7:30 a.m. – 5:30 p.m." },
  // ],
  // schema: [
  //   {
  //     days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  //     opens: "07:30",
  //     closes: "17:30",
  //   },
  // ],
  hours: {
    note: "Contact us for current hours.",
    lines: [],
    schema: [],
  },

  // EDIT: paste Lex's full page URLs (https://...).
  // Empty values show the icons as "link coming soon".
  social: {
    facebook: "",
    instagram: "",
  },

  // EDIT: paste one booking link to switch Schedule a Tour
  // from the built-in form to that calendar.
  // Calendly, Cal.com, or a Google Calendar appointment URL.
  booking: {
    calendarUrl: "",
  },

  // EDIT: optional Formspree endpoint. Leave "" to use Netlify
  // Forms after the site is deployed on Netlify. The forms already
  // include data-netlify="true".
  // Example: "https://formspree.io/f/abcdwxyz"
  forms: {
    formspreeUrl: "",
  },

  // Photos. Paths are relative to the site root.
  // outsidePhoto is the featured PLAY image. Drop a replacement
  // file in assets/images/ and change this one path to swap it.
  photos: {
    outsidePhoto: "assets/images/outside-play-area.jpg",
    alexa: "assets/images/alexa-mural.jpg",
    director: "assets/images/alexa-mural.jpg",
    infantRoom: "assets/images/infant-room.jpg",
    safariRoom: "assets/images/safari-room-1.jpg",
    oceanRoom: "assets/images/ocean-room-1.jpg",
    preschoolRoom: "assets/images/prek-2-room.jpg",
    playKitchen: "assets/images/play-kitchen-room.jpg",
    learningWall: "assets/images/learning-wall-room.jpg",
    tablesRoom: "assets/images/tables-room.jpg",
  },

  // Educator cards for staff.html.
  // Alexa is written on the page itself. Everyone in this list is a
  // SAMPLE placeholder until you replace the name, photo, about, and quote.
  // photo: "" keeps the "Photo coming soon" frame.
  // Example photo: "assets/images/teacher-infant.jpg"
  staff: [
    {
      sample: true,
      name: "Avery Cole",
      role: "Lead Infant Educator",
      photo: "",
      years: "Sample",
      about: "Sample profile. This space is for a short note about how this educator cares for infants and partners with families.",
      favorites: ["Favorite book: sample", "Favorite activity: songs"],
      quote: "Sample comment. What I love most about teaching here will be written by the educator.",
    },
    {
      sample: true,
      name: "Jordan Hale",
      role: "Lead Toddler Educator",
      photo: "",
      years: "Sample",
      about: "Sample profile. Swap this for a few sentences about toddler days, language, and play.",
      favorites: ["Favorite book: sample", "Favorite activity: blocks"],
      quote: "Sample comment. What I love most about teaching here will be written by the educator.",
    },
    {
      sample: true,
      name: "Riley Santos",
      role: "Lead Preschool / Pre-K Educator",
      photo: "",
      years: "Sample",
      about: "Sample profile. This is ready for a note about preschool, kindergarten readiness, and the Affirmation Station.",
      favorites: ["Favorite book: sample", "Favorite activity: stories"],
      quote: "Sample comment. What I love most about teaching here will be written by the educator.",
    },
    {
      sample: true,
      name: "Quinn Brooks",
      role: "Assistant Educator",
      photo: "",
      years: "Sample",
      about: "Sample profile. Add how this educator supports the rooms and the children through the day.",
      favorites: ["Favorite book: sample", "Favorite activity: outdoor play"],
      quote: "Sample comment. What I love most about teaching here will be written by the educator.",
    },
    {
      sample: true,
      name: "Sam Patel",
      role: "Float Educator",
      photo: "",
      years: "Sample",
      about: "Sample profile. A float educator's note can describe moving between infant, toddler, and preschool rooms.",
      favorites: ["Favorite book: sample", "Favorite activity: music"],
      quote: "Sample comment. What I love most about teaching here will be written by the educator.",
    },
  ],
};
