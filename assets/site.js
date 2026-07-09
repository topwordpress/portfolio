const PORTFOLIO_BASE = "assets/images/portfolios/";

let portfolioItems = [];

const reviews = [
  {
    name: "Sarah Johnson",
    handle: "@sarahbuilds",
    social: "facebook",
    project: "Business Website Redesign",
    text: "Moksedul delivered a fast, polished website that made our business look far more credible. Communication stayed clear from the first wireframe to final launch.",
    image: "assets/images/reviews/client (1).webp"
  },
  {
    name: "Daniel Brooks",
    handle: "@danielgrowth",
    social: "linkedin",
    project: "WordPress Ecommerce Store",
    text: "The store was built with a clean buying flow, payment gateway setup, and strong mobile performance. It gave our team a reliable base for online sales.",
    image: "assets/images/reviews/client (2).webp"
  },
  {
    name: "Emily Carter",
    handle: "@emilydesign",
    social: "instagram",
    project: "Portfolio Website",
    text: "The final website looks elegant and professional. Everything from animations to responsiveness exceeded my expectations.",
    image: "assets/images/reviews/client (3).webp"
  },
  {
    name: "Michael Wilson",
    handle: "@michaelbiz",
    social: "facebook",
    project: "Corporate Landing Page",
    text: "Excellent communication, quick revisions, and a beautiful modern design. Our conversion rate noticeably improved after launch.",
    image: "assets/images/reviews/client (4).webp"
  },
  {
    name: "Olivia Martinez",
    handle: "@oliviam",
    social: "linkedin",
    project: "Real Estate Website",
    text: "The property listings are easy to manage and the website feels premium. Clients regularly compliment the design.",
    image: "assets/images/reviews/client (5).webp"
  },
  {
    name: "James Anderson",
    handle: "@jamesonline",
    social: "x",
    project: "Personal Brand Website",
    text: "Fast delivery, clean code, and excellent SEO setup. Everything worked perfectly from day one.",
    image: "assets/images/reviews/client (6).webp"
  },
  {
    name: "Sophia Taylor",
    handle: "@sophiacreates",
    social: "instagram",
    project: "Creative Agency Website",
    text: "Our agency finally has a website that truly reflects our brand. The attention to detail was impressive.",
    image: "assets/images/reviews/client (7).webp"
  },
  {
    name: "William Thomas",
    handle: "@williamdev",
    social: "linkedin",
    project: "SaaS Landing Page",
    text: "The landing page is fast, modern, and optimized for conversions. Great experience throughout the project.",
    image: "assets/images/reviews/client (8).webp"
  },
  {
    name: "Ava Robinson",
    handle: "@avarobinson",
    social: "facebook",
    project: "Restaurant Website",
    text: "Online reservations and menu management are now effortless. The website performs beautifully on mobile devices.",
    image: "assets/images/reviews/client (9).webp"
  },
  {
    name: "Benjamin Lewis",
    handle: "@benlewis",
    social: "x",
    project: "Business Consulting Website",
    text: "Professional work, excellent support, and a website that loads extremely fast. I'd happily recommend Moksedul to anyone.",
    image: "assets/images/reviews/client (10).webp"
  }
  ,
{
  name: "Charlotte Evans",
  handle: "@charlotteevans",
  social: "instagram",
  project: "Fashion Boutique Website",
  text: "Our online boutique finally has a modern look. Customers love how quickly they can browse products and complete purchases.",
  image: "assets/images/reviews/client (11).webp"
},
{
  name: "Ethan Harris",
  handle: "@ethanharris",
  social: "linkedin",
  project: "Construction Company Website",
  text: "The website presents our projects professionally and has helped us generate more inquiries from local businesses.",
  image: "assets/images/reviews/client (12).webp"
},
{
  name: "Grace Walker",
  handle: "@gracewalker",
  social: "facebook",
  project: "Beauty Salon Website",
  text: "Booking appointments online has become effortless. The website is beautiful, responsive, and very easy to manage.",
  image: "assets/images/reviews/client (13).webp"
},
{
  name: "Henry Scott",
  handle: "@henryscott",
  social: "x",
  project: "Technology Startup Landing Page",
  text: "Excellent attention to detail and a smooth development process. The landing page looks premium and performs perfectly.",
  image: "assets/images/reviews/client (14).webp"
},
{
  name: "Isabella Green",
  handle: "@isabellagreen",
  social: "instagram",
  project: "Photography Portfolio",
  text: "Every gallery loads beautifully and the design showcases my photography exactly how I imagined.",
  image: "assets/images/reviews/client (15).webp"
},
{
  name: "Jack Turner",
  handle: "@jackturner",
  social: "linkedin",
  project: "Fitness Coaching Website",
  text: "The membership area and contact forms work flawlessly. My clients have had a great experience using the website.",
  image: "assets/images/reviews/client (16).webp"
},
{
  name: "Lily Parker",
  handle: "@lilyparker",
  social: "facebook",
  project: "Travel Agency Website",
  text: "The booking pages are clean and easy to navigate. We've received many compliments from our customers.",
  image: "assets/images/reviews/client (17).webp"
},
{
  name: "Matthew Young",
  handle: "@matthewyoung",
  social: "x",
  project: "Digital Marketing Website",
  text: "Professional design, excellent speed, and a layout that perfectly represents our brand identity.",
  image: "assets/images/reviews/client (18).webp"
},
{
  name: "Natalie King",
  handle: "@natalieking",
  social: "instagram",
  project: "Wedding Planner Website",
  text: "The elegant design and smooth navigation have made it much easier for couples to explore our services.",
  image: "assets/images/reviews/client (19).webp"
},
{
  name: "Owen Mitchell",
  handle: "@owenmitchell",
  social: "linkedin",
  project: "Automotive Repair Website",
  text: "Everything was delivered on schedule. The website is fast, professional, and easy for our staff to update.",
  image: "assets/images/reviews/client (20).webp"
},
{
  name: "Penelope Adams",
  handle: "@penelopeadams",
  social: "facebook",
  project: "Interior Design Website",
  text: "The portfolio section looks fantastic and the overall user experience is exactly what we were hoping for.",
  image: "assets/images/reviews/client (21).webp"
},
{
  name: "Ryan Cooper",
  handle: "@ryancooper",
  social: "x",
  project: "Financial Consulting Website",
  text: "Clean design, excellent performance, and strong attention to every detail. Working together was a pleasure.",
  image: "assets/images/reviews/client (22).webp"
},
{
  name: "Sophia Bennett",
  handle: "@sophiabennett",
  social: "instagram",
  project: "Online Course Platform",
  text: "The learning platform is intuitive and responsive. Students have found it easy to access lessons from any device.",
  image: "assets/images/reviews/client (23).webp"
},
{
  name: "Thomas Murphy",
  handle: "@thomasmurphy",
  social: "linkedin",
  project: "Law Firm Website",
  text: "Our new website builds trust with clients immediately. The layout is elegant, informative, and easy to navigate.",
  image: "assets/images/reviews/client (24).webp"
},
{
  name: "Victoria Collins",
  handle: "@victoriacollins",
  social: "facebook",
  project: "Healthcare Clinic Website",
  text: "Appointment requests have increased since launching the new website. Everything works smoothly across all devices.",
  image: "assets/images/reviews/client (25).webp"
}
,
{
  name: "Andrew Foster",
  handle: "@andrewfoster",
  social: "linkedin",
  project: "Business Consulting Website",
  text: "The website perfectly represents our brand and gives potential clients confidence from the first visit. Everything was delivered on time.",
  image: "assets/images/reviews/client (26).webp"
},
{
  name: "Chloe Morgan",
  handle: "@chloemorgan",
  social: "instagram",
  project: "Online Clothing Store",
  text: "Beautiful design, fast loading speed, and a seamless shopping experience. Sales have been steadily improving since launch.",
  image: "assets/images/reviews/client (27).webp"
},
{
  name: "David Phillips",
  handle: "@davidphillips",
  social: "facebook",
  project: "Home Renovation Website",
  text: "Professional communication and excellent attention to detail. The final website exceeded our expectations.",
  image: "assets/images/reviews/client (28).webp"
},
{
  name: "Ella Richardson",
  handle: "@ellarichardson",
  social: "x",
  project: "Personal Blog Website",
  text: "My blog finally feels modern and easy to navigate. The clean design makes reading enjoyable on every device.",
  image: "assets/images/reviews/client (29).webp"
},
{
  name: "Gabriel Reed",
  handle: "@gabrielreed",
  social: "linkedin",
  project: "Software Company Website",
  text: "Everything from planning to launch was handled professionally. The website is fast, secure, and visually impressive.",
  image: "assets/images/reviews/client (30).webp"
},
{
  name: "Hannah Bailey",
  handle: "@hannahbailey",
  social: "instagram",
  project: "Yoga Studio Website",
  text: "Booking classes has become much easier for our members. The design perfectly matches our brand identity.",
  image: "assets/images/reviews/client (31).webp"
},
{
  name: "Ian Collins",
  handle: "@iancollins",
  social: "facebook",
  project: "Accounting Firm Website",
  text: "A reliable developer with excellent communication. The finished website is clean, professional, and easy to maintain.",
  image: "assets/images/reviews/client (32).webp"
},
{
  name: "Julia Stewart",
  handle: "@juliastewart",
  social: "linkedin",
  project: "Dental Clinic Website",
  text: "Our patients appreciate the simple appointment booking system. The website looks trustworthy and loads quickly.",
  image: "assets/images/reviews/client (33).webp"
},
{
  name: "Kevin Morris",
  handle: "@kevinmorris",
  social: "x",
  project: "Automotive Parts Store",
  text: "The ecommerce features work flawlessly and the overall shopping experience feels premium.",
  image: "assets/images/reviews/client (34).webp"
},
{
  name: "Laura Simmons",
  handle: "@laurasimmons",
  social: "instagram",
  project: "Event Management Website",
  text: "Excellent work throughout the project. Visitors can now find information quickly and contact us with ease.",
  image: "assets/images/reviews/client (35).webp"
},
{
  name: "Nathan Brooks",
  handle: "@nathanbrooks",
  social: "linkedin",
  project: "Logistics Company Website",
  text: "Professional design with excellent responsiveness. Our business looks much more established online now.",
  image: "assets/images/reviews/client (36).webp"
},
{
  name: "Olivia Hughes",
  handle: "@oliviahughes",
  social: "facebook",
  project: "Restaurant Website",
  text: "Customers love the online menu and reservation features. The website has made our business much more accessible.",
  image: "assets/images/reviews/client (37).webp"
},
{
  name: "Patrick Ward",
  handle: "@patrickward",
  social: "x",
  project: "Insurance Agency Website",
  text: "Fast turnaround, excellent communication, and a polished final product. I would definitely work together again.",
  image: "assets/images/reviews/client (38).webp"
},
{
  name: "Rachel Cook",
  handle: "@rachelcook",
  social: "instagram",
  project: "Health & Wellness Website",
  text: "The website is elegant, responsive, and very easy for visitors to navigate. Exactly what I wanted.",
  image: "assets/images/reviews/client (39).webp"
},
{
  name: "Samuel Price",
  handle: "@samuelprice",
  social: "linkedin",
  project: "Architect Portfolio Website",
  text: "The project gallery looks outstanding and showcases our work beautifully. Very satisfied with the result.",
  image: "assets/images/reviews/client (40).webp"
},
{
  name: "Taylor Murphy",
  handle: "@taylormurphy",
  social: "facebook",
  project: "Educational Institute Website",
  text: "Students and parents now find information much faster. The website feels modern and highly organized.",
  image: "assets/images/reviews/client (41).webp"
},
{
  name: "Victoria Hall",
  handle: "@victoriahall",
  social: "instagram",
  project: "Jewelry Store Website",
  text: "The product pages are stunning and the checkout process is smooth. We couldn't be happier with the outcome.",
  image: "assets/images/reviews/client (42).webp"
},
{
  name: "William Gray",
  handle: "@williamgray",
  social: "linkedin",
  project: "Engineering Company Website",
  text: "A clean and professional website that reflects our services perfectly. Great experience from start to finish.",
  image: "assets/images/reviews/client (43).webp"
},
{
  name: "Zoe Bell",
  handle: "@zoebell",
  social: "x",
  project: "Graphic Design Portfolio",
  text: "The animations are subtle and elegant. My portfolio finally looks as professional as my work deserves.",
  image: "assets/images/reviews/client (44).webp"
},
{
  name: "Brandon Ross",
  handle: "@brandonross",
  social: "facebook",
  project: "Cleaning Service Website",
  text: "The booking form works perfectly and we've seen a noticeable increase in customer inquiries.",
  image: "assets/images/reviews/client (45).webp"
},
{
  name: "Claire Watson",
  handle: "@clairewatson",
  social: "instagram",
  project: "Bakery Website",
  text: "Our customers love browsing our products online. The website is fast, attractive, and easy to update.",
  image: "assets/images/reviews/client (46).webp"
},
{
  name: "Dylan Kelly",
  handle: "@dylankelly",
  social: "linkedin",
  project: "Property Management Website",
  text: "Excellent quality, responsive design, and outstanding support during the entire development process.",
  image: "assets/images/reviews/client (47).webp"
},
{
  name: "Emma Foster",
  handle: "@emmafoster",
  social: "facebook",
  project: "Pet Care Services Website",
  text: "The website has a friendly, modern appearance and works flawlessly on both desktop and mobile devices.",
  image: "assets/images/reviews/client (48).webp"
}
];

const socialIcons = {
  facebook: "assets/images/social/facebook-icon.png",
  instagram: "assets/images/social/instagram-icon.jpg",
  linkedin: "assets/images/social/linkedin-icon.jpg",
  x: "assets/images/social/x-icon.png"
};


function initNavigation() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const links = document.querySelector("[data-nav-links]");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    links.classList.toggle("open");
  });
  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => links.classList.remove("open"));
  });
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => observer.observe(item));
}


async function loadPortfolioData() {
  try {

    const response = await fetch("assets/data/portfolio.json");

    if (!response.ok) {
      throw new Error("Portfolio JSON not found.");
    }

    portfolioItems = await response.json();

  } catch (error) {

    console.error(error);

    portfolioItems = [];

  }
}


function initPortfolio() {
  const grid = document.querySelector("[data-portfolio-grid]");
  const button = document.querySelector("[data-load-portfolio]");

  if (!grid || !button) return;

  const allItems = portfolioItems.map((item) => ({

  title: item.title,

  image: `${PORTFOLIO_BASE}${item.folder}/${item.banner}`,

  gallery: item.images.map(image =>
    `${PORTFOLIO_BASE}${item.folder}/${image}`
  )

}));

  let visibleCount = 0;

  function isMobile() {
    return window.innerWidth <= 768;
  }

  function getInitialCount() {
    return isMobile() ? 2 : 6;
  }

  function getLoadMoreCount() {
    return isMobile() ? 3 : 6;
  }

  function createCard(item) {
    const card = document.createElement("button");

    card.type = "button";
    card.className = "portfolio-item reveal visible";
    card.setAttribute("aria-label", `Open ${item.title}`);

    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <h3>${item.title}</h3>
    `;

    card.addEventListener("click", function () {
      openPortfolioModal(item);
    });

    return card;
  }

  function renderMore(count) {
    const items = allItems.slice(visibleCount, visibleCount + count);

    items.forEach((item) => {
      grid.appendChild(createCard(item));
    });

    visibleCount += items.length;

    if (visibleCount >= allItems.length) {
      button.style.display = "none";
    } else {
      button.style.display = "";
    }
  }

  // Initial load
  renderMore(getInitialCount());

  // Load more
  button.addEventListener("click", function () {
    renderMore(getLoadMoreCount());
  });
}

function openPortfolioModal(item) {
  const modal = document.querySelector("[data-portfolio-modal]");
  const title = document.querySelector("[data-modal-title]");
  const gallery = document.querySelector("[data-modal-gallery]");

  if (!modal || !title || !gallery) return;

  title.textContent = item.title;

  gallery.innerHTML = "";

  item.gallery.forEach((src, index) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = `${item.title} Preview ${index + 1}`;
    gallery.appendChild(img);
  });

  modal.classList.add("open");
  document.body.classList.add("modal-open");
}

function initModal() {
  const modal = document.querySelector("[data-portfolio-modal]");

  if (!modal) return;

  const closeButtons = modal.querySelectorAll("[data-modal-close]");

  function closeModal() {
    modal.classList.remove("open");
    document.body.classList.remove("modal-open");
  }

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeModal();
    }
  });


  // Initial Load
  renderMore(getInitialItems());

  // Load More Button
  button.addEventListener("click", () => {
    renderMore(getItemsPerLoad());
  });
}


function initReviews() {
  const grid = document.querySelector("[data-review-grid]");
  const button = document.querySelector("[data-load-reviews]");

  if (!grid || !button) return;

  let visibleCount = 0;

  // Number of reviews shown initially
  function getInitialCount() {
    return window.innerWidth <= 768 ? 1 : 3;
  }

  // Number of reviews loaded after clicking
  function getLoadMoreCount() {
    return window.innerWidth <= 768 ? 2 : 3;
  }

  function renderMore(count) {
    const nextItems = reviews.slice(visibleCount, visibleCount + count);

    nextItems.forEach((review) => {
      const card = document.createElement("article");
      card.className = "review-card reveal visible";

      card.innerHTML = `
        <div class="review-top">
          <img class="avatar" src="${review.image}" alt="${review.name}">
          <div class="review-person">
            <strong>${review.name}</strong>
            <a class="social-line" href="#" aria-label="${review.name} social profile">
              <img src="${socialIcons[review.social]}" alt="">
              <span>${review.handle}</span>
            </a>
          </div>
        </div>

        <div class="stars" aria-label="5 star rating">
          &#9733;&#9733;&#9733;&#9733;&#9733;
        </div>

        <h3>${review.project}</h3>

        <p class="review-text">
          ${review.text}
        </p>
      `;

      grid.appendChild(card);
    });

    visibleCount += nextItems.length;

    if (visibleCount >= reviews.length) {
      button.style.display = "none";
    }
  }

  // Initial reviews
  renderMore(getInitialCount());

  // Load more button
  button.addEventListener("click", () => {
    renderMore(getLoadMoreCount());
  });
}


document.addEventListener("DOMContentLoaded", async () => {

  await loadPortfolioData();

  initNavigation();

  initReveal();

  initPortfolio();

  initReviews();

  initModal();

  initCounters();

});