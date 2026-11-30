// Nathan's bookshelf. To add a book, copy a block into the right list and push.
// cover: an Open Library cover id (https://covers.openlibrary.org/b/id/<id>-L.jpg), or null for a designed cover.
// spine: [background, text colour]. width: spine thickness in px (roughly the page count). h: height as % of the shelf. serif: true sets the spine in a serif face.
window.SHELF = {
  amazon: "https://www.amazon.ca/s?i=stripbooks&k=",
  reading: [
    { title: "Steve Jobs in Exile", serif: true, author: "Geoffrey Cain", cover: 15247090, spine: ["#141414", "#E0453A"], width: 46, h: 92,
      description: "Jobs's years away from Apple, at NeXT and Pixar, and how they shaped the leader who came back." },
    { title: "Scaling People", serif: true, author: "Claire Hughes Johnson", cover: 13555875, spine: ["#CDB79E", "#3B2B1A"], width: 50, h: 90,
      description: "Stripe's former COO shares her operating manual for building teams and managing people as a company grows." },
    { title: "The Adweek Copywriting Handbook", author: "Joseph Sugarman", cover: 299664, spine: ["#F5C400", "#C4161C"], width: 44, h: 86,
      description: "A direct-response legend's guide to writing copy that holds attention and sells." }
  ],
  read: [
    { title: "Atomic Habits", author: "James Clear", cover: 12539702, spine: ["#EFE9DC", "#4A4A4A"], width: 40, h: 90,
      description: "Tiny changes compound into remarkable results: a practical system for building good habits and breaking bad ones." },
    { title: "The Psychology of Money", author: "Morgan Housel", cover: 10389354, spine: ["#F5F5F2", "#222222"], width: 36, h: 86,
      description: "Short stories on why behaviour, not intelligence, decides how well we do with money." },
    { title: "Never Split the Difference", author: "Chris Voss", cover: 8365942, spine: ["#F2C12E", "#1A1A1A"], width: 42, h: 92,
      description: "A former FBI hostage negotiator's tactics, from tactical empathy to calibrated questions, for everyday negotiations." },
    { title: "Principles", serif: true, author: "Ray Dalio", cover: 8315355, spine: ["#111111", "#F2F2F2"], width: 58, h: 96,
      description: "Bridgewater's founder lays out the rules he uses to make decisions and to run an organisation." },
    { title: "Zero to One", author: "Peter Thiel", cover: 9002334, spine: ["#9FC3E6", "#1D2B4A"], width: 32, h: 84,
      description: "Notes on startups and on building companies that create something genuinely new." },
    { title: "The Four", author: "Scott Galloway", cover: 8102776, spine: ["#FAFAFA", "#2A2A2A"], width: 42, h: 92,
      description: "The hidden DNA of Amazon, Apple, Facebook and Google, and how they came to dominate." },

    { title: "The Infinite Machine", author: "Camila Russo", cover: 10302262, spine: ["#E9EEFA", "#1B2A6B"], width: 44, h: 90,
      description: "How Vitalik Buterin and a band of developers built Ethereum, from the white paper to the ICO boom." },
    { title: "Liftoff", author: "Eric Berger", cover: 11033056, spine: ["#2A6FD6", "#FFFFFF"], width: 40, h: 88,
      description: "The inside story of SpaceX's desperate early days and the Falcon 1 launches that nearly ended it." },
    { title: "Sell It Like Serhant", author: "Ryan Serhant", cover: 8842593, spine: ["#F4F1EA", "#B3261E"], width: 38, h: 90,
      description: "A top New York broker's playbook for selling anything, from prospecting to closing." },
    { title: "Why Nations Fail", serif: true, author: "Daron Acemoglu & James A. Robinson", cover: 7253519, spine: ["#F3F3F3", "#1A4F8A"], width: 56, h: 94,
      description: "Why some countries prosper and others don't: the case for inclusive over extractive institutions." },
    { title: "A Promised Land", serif: true, author: "Barack Obama", cover: 10449357, spine: ["#2A2A2A", "#FFFFFF"], width: 64, h: 96,
      description: "The first volume of Obama's presidential memoir, from his early political career to the end of his first term." },

    { title: "Building a Second Brain", author: "Tiago Forte", cover: 12372866, spine: ["#F5F1E4", "#2A4B8D"], width: 40, h: 88,
      description: "A method for capturing and organising what you learn so you can actually use it." },
    { title: "Four Thousand Weeks", serif: true, author: "Oliver Burkeman", cover: 11990973, spine: ["#F1EAD7", "#6B5A3A"], width: 34, h: 84,
      description: "Time management for mortals: accept that your time is limited and spend it on what matters." },
    { title: "The Compound Effect", serif: true, author: "Darren Hardy", cover: 7115046, spine: ["#E7E7E7", "#333333"], width: 30, h: 86,
      description: "Small, smart choices made consistently over time add up to big results." },
    { title: "The 5AM Club", author: "Robin Sharma", cover: 10326643, spine: ["#FFFFFF", "#D0392B"], width: 46, h: 90,
      description: "A fable about owning your mornings to lift your productivity and your life." },
    { title: "The Third Door", author: "Alex Banayan", cover: null, spine: ["#1C3F94", "#FFFFFF"], width: 42, h: 92,
      description: "A college student's quest to learn how Bill Gates, Lady Gaga and others got their first break." },
    { title: "The Defining Decade", serif: true, author: "Meg Jay", cover: 12132013, spine: ["#8E9A7A", "#FFFFFF"], width: 34, h: 86,
      description: "A clinical psychologist argues your twenties matter, for work, love and who you become." },

    { title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson", cover: 8231990, spine: ["#F26A21", "#FFFFFF"], width: 36, h: 88,
      description: "A blunt case for choosing what is worth caring about and accepting life's limits." },
    { title: "Breath", author: "James Nestor", cover: 10096454, spine: ["#F6D93B", "#1A1A1A"], width: 38, h: 90,
      description: "How we lost the ability to breathe well, and what the science says about doing it better." },
    { title: "Greenlights", serif: true, author: "Matthew McConaughey", cover: 10512439, spine: ["#D9D6D0", "#333333"], width: 42, h: 92,
      description: "The actor's memoir, drawn from 35 years of journals." },
    { title: "Kitchen Confidential", serif: true, author: "Anthony Bourdain", cover: 12508927, spine: ["#E86F2C", "#FFFFFF"], width: 38, h: 86,
      description: "A chef's raw, funny account of life behind restaurant kitchen doors." },
    { title: "The Last Lecture", serif: true, author: "Randy Pausch", cover: 6423395, spine: ["#2C2A26", "#D8B26A"], width: 30, h: 80,
      description: "A professor facing terminal cancer on achieving childhood dreams and living well." }
  ]
};
