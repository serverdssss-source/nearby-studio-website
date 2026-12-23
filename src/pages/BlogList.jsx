import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import SEO from '../components/SEO';
import './Blog.css';

const postsData = [
  {
    path: "/blog/talking-head-youtube-linkedin-video-studio-bangalore",
    title: "Talking-Head YouTube & LinkedIn Video Studio in Bangalore: Look Sharp Without a Full Crew",
    excerpt: "Whether you're a startup founder building authority on LinkedIn or a creator growing on YouTube, here's how to record 3–5 crisp talking-head videos in a 2-hour studio slot in Rajajinagar...",
    date: "December 29, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/skincare-cosmetics-food-product-shoot-bangalore",
    title: "Skincare, Cosmetics & Food Product Shoots in Bangalore: Styling, Lighting & Props",
    excerpt: "Glass bottles, metallic caps and fresh food each react differently to light. Here's how controlled studio lighting, 50+ props and tethering create scroll-stopping D2C visuals...",
    date: "December 25, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/clothing-brand-lookbook-catalogue-shoot-bangalore",
    title: "Lookbook & Catalogue Shoots for Clothing Brands in Bangalore: Half-Day vs Full-Day Planning",
    excerpt: "Planning an apparel shoot? Learn how many outfits fit in a 4-hour half-day vs 8-hour full-day booking, how to pace changes and how to capture stills and Reels in one session...",
    date: "December 23, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/christmas-new-year-photoshoot-ideas-rajajinagar",
    title: "Christmas & New Year Photoshoot Ideas in Rajajinagar, Bangalore: Family, Couple and Brand Shoots",
    excerpt: "The last week of December is when everyone wants a good photo. Here are festive studio shoot ideas for families, couples and brands at Nearby Studio, Rajajinagar: themes, outfits, props and reels...",
    date: "December 22, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/studio-shoot-day-checklist-what-to-prepare",
    title: "Studio Shoot Day Checklist: What to Prepare Before You Arrive",
    excerpt: "A studio session runs on a clock. Here's what to prepare from a week before your booking to the moment you walk in—whether you're recording a podcast, shooting reels, products or models...",
    date: "December 18, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/product-photography-in-a-studio-guide-small-businesses",
    title: "Product Photography in a Studio: A Guide for Small Businesses and Online Sellers",
    excerpt: "Online, your photo is your shop window. If you sell on Amazon, Flipkart, Instagram or your own website in Bengaluru, here's how studio product photography works, what to prepare and which shots you need...",
    date: "December 15, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/green-screen-commercial-ads-explainer-videos-bangalore",
    title: "How to Shoot Commercial Ads & Explainer Videos on a Green Screen in Bangalore",
    excerpt: "Green screen is one of the fastest ways to shoot SaaS explainers, performance ads and founder promos. Here's how to light, frame and batch 5–10 ad variations in one studio slot...",
    date: "December 12, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/video-podcast-vs-audio-podcast",
    title: "Video Podcast vs Audio Podcast: Which Should You Choose?",
    excerpt: "Audio is simpler and cheaper, video gets you found on YouTube and gives you clips. Here's how equipment, editing time, costs and discovery compare, and why many creators record both...",
    date: "December 9, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/how-to-start-a-podcast-bangalore",
    title: "How to Start a Podcast in Bangalore: Equipment, Setup and Your First Episode",
    excerpt: "Got a podcast idea but no episode online yet? Here's how to choose a format, what equipment you actually need, home vs studio costs and how to record and publish your first episode...",
    date: "December 7, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/4-person-round-table-podcast-panel-studio-bangalore",
    title: "4-Person Round-Table Podcast & Panel Shoots in Bangalore: Setup, Cameras & Pricing",
    excerpt: "Most podcast rooms only fit two people cleanly. Here's how our 4-person round-table setup, 3-camera framing and individual mics make panel discussions look and sound broadcast-ready...",
    date: "December 2, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/studio-near-malleshwaram-yeshwanthpur-vijayanagar-basaveshwaranagar",
    title: "A Photo, Video and Podcast Studio Near Malleshwaram, Yeshwanthpur, Vijayanagar and Basaveshwaranagar",
    excerpt: "Searching for a studio near you in West Bengaluru? Here's where Nearby Studio in Rajajinagar is, which neighbourhoods it's convenient for and what you can shoot when you get here...",
    date: "November 23, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/youtube-studio-bangalore-rent-by-hour",
    title: "YouTube Studio in Bangalore: Rent a Ready-to-Shoot Set by the Hour",
    excerpt: "Poor sound, flat lighting and a messy background lose viewers in seconds. Here's how renting a YouTube studio in Rajajinagar works, which camera setup to pick and what it costs...",
    date: "November 21, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/mens-day-model-shoot-nearby-studio",
    title: "Men's Day at Nearby Studio: Our Team Got the Model Shoot Treatment",
    excerpt: "For International Men's Day, the men of Sripada Studios stepped in front of the camera, each with his own concept, props and edit. Here's how the series came together...",
    date: "November 19, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/corporate-headshots-team-photoshoot-bengaluru",
    title: "Corporate Headshots in Bengaluru: Team and LinkedIn Photos That Look Like You",
    excerpt: "Your headshot is often your first impression. Here's how to plan studio headshots for yourself or your whole team, what to wear and which package suits you...",
    date: "November 18, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/reels-shoot-studio-bangalore-batch-content",
    title: "Reels Shoot Studio in Bangalore: Batch a Month of Content in One Day",
    excerpt: "Filming every day wears creators out. Here's a simple plan, with a sample shot list, for recording 15-30 reels in a single studio day at Nearby Studio, Rajajinagar...",
    date: "November 16, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/studio-rental-price-bangalore-per-hour",
    title: "Studio Rental Price in Bangalore (2026): What an Hour Really Costs",
    excerpt: "Most studio websites hide their prices. Here's the full Nearby Studio price list, what each option includes, and the questions to ask any studio before you pay...",
    date: "November 14, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/real-models-vs-ai-models-brand-photoshoot",
    title: "Real Models vs AI Models: Why Brands That Want Trust Shoot Real People",
    excerpt: "AI can generate a flawless model in minutes, but shoppers can't judge fit, fabric or scale from it. Here's why real models build trust and what a model shoot in Rajajinagar includes...",
    date: "November 11, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/product-photography-studio-bengaluru",
    title: "Product Photography Studio in Bengaluru: Shoot Photos That Actually Sell (Rajajinagar)",
    excerpt: "Phone shots look amateur and agencies cost too much for one launch. Here's what a rented product studio in Rajajinagar gives you, the 4 shots to plan for and how to prep...",
    date: "November 3, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/kannada-podcast-studio-bengaluru",
    title: "Kannada Podcast Studio in Bengaluru: Record in Your Own Language",
    excerpt: "Most of us think, joke and persuade best in the language we grew up speaking. Here's what to plan before recording a Kannada podcast at Nearby Studio in Rajajinagar, and which package suits it...",
    date: "October 26, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/what-is-a-beauty-dish-portrait-photography",
    title: "What Is a Beauty Dish and Why Do Portrait Photographers Love It?",
    excerpt: "A beauty dish gives portraits crisp, sculpted light that still flatters skin. Here's how it works, how it compares with a softbox and when to reach for one...",
    date: "October 26, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/classical-dance-portfolio-shoot-bangalore-bharatanatyam-navarasa",
    title: "Classical Dance Portfolio Shoots in Bangalore: Bharatanatyam and Navarasa at Nearby Studio",
    excerpt: "Phone shots from the wings rarely do a dancer justice. Here's how a Bharatanatyam or Navarasa portfolio shoot works at Nearby Studio in Rajajinagar, how to prepare and what it costs...",
    date: "October 24, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/35mm-vs-50mm-vs-85mm-lens-podcast-portrait-product",
    title: "35mm, 50mm or 85mm: Which Lens Suits Podcasts, Portraits and Products?",
    excerpt: "A 35mm for tight rooms and wide podcast shots, a 50mm as the all-rounder, and an 85mm for flattering portraits and close-ups. Here's how to pick the right lens for your next shoot...",
    date: "October 21, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/spacious-studio-movie-interviews-bengaluru",
    title: "A Spacious Studio for Movie Interviews in Bengaluru: Space, Custom Setup and Everything Included",
    excerpt: "Movie interviews are rarely a quiet two-person chat. Here's why space matters, what's included at Nearby Studio in Rajajinagar, and how to choose between the Custom Setup and our multi-camera packages...",
    date: "October 16, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/commercial-photography-studio-rajajinagar-bengaluru",
    title: "Commercial Photography Studio in Rajajinagar, Bengaluru: Product, Fashion and Brand Shoots at Nearby Studio",
    excerpt: "A commercial photography studio is a space you rent to shoot images that promote or sell something. Here's what to expect from a product, fashion or brand shoot at Nearby Studio, how to prepare and how to book...",
    date: "October 9, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/inside-nearby-studio-rajajinagar-setup-walkthrough",
    title: "What's Inside Nearby Studio, Rajajinagar: A Walkthrough of Every Setup",
    excerpt: "Photos can only tell you so much about a studio. Here is a plain walkthrough of what's inside Nearby Studio in Rajajinagar, Bengaluru, setup by setup, and who each one is built for...",
    date: "October 9, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/fashion-shoot-studio-bangalore-guide-models-brands",
    title: "Fashion Shoot Studio in Bangalore: A Complete Guide for Models and Brands",
    excerpt: "Whether you're a model building a portfolio or a brand shooting a seasonal lookbook, the studio you choose shapes the final images more than most people expect. Here's everything worth knowing before booking one in Bangalore...",
    date: "October 6, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/green-screen-studio-rental-bangalore-pricing-booking",
    title: "Green Screen Studio Rental in Bangalore: Pricing, Booking, and What's Included",
    excerpt: "Searching for a green screen studio in Bangalore usually turns up plenty of listings and very little actual information. Here's a straight answer on cost, what's included, and how booking works...",
    date: "October 6, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/event-videography-corporate-launches-product-unveilings",
    title: "The Importance of Event Videography for Corporate Launches and Product Unveilings",
    excerpt: "A product launch or corporate event lasts a few hours. With the right coverage, the same event becomes weeks of usable content: a recap film, social clips, testimonials, and material that keeps working long after the venue has been cleared out...",
    date: "September 30, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/how-to-choose-the-right-studio-bengaluru",
    title: "How to Choose the Right Studio for Your Shoot in Bengaluru",
    excerpt: "Bengaluru has no shortage of studio spaces to choose from, which sounds like a good problem to have until you're actually trying to pick one. Here's what actually matters when comparing studios, and the questions worth asking before you book...",
    date: "September 30, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/podcast-studio-for-directors-actors-production-houses-bengaluru",
    title: "A Podcast Studio for Directors, Actors and Production Houses in Bengaluru",
    excerpt: "A film release used to run on a simple loop: a trailer, a press meet, a few interviews, and a lot of hope. Now a director can sit down for forty unhurried minutes and reach more people than a press conference ever managed...",
    date: "September 28, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/5-myths-about-studio-rentals",
    title: "5 Myths About Studio Rentals That Stop People From Booking",
    excerpt: "Plenty of people who'd genuinely benefit from a proper studio session never end up booking one — not because they don't need it, but because of a few assumptions that sound reasonable but don't actually hold up...",
    date: "September 18, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/depth-of-field-explained",
    title: "Depth of Field Explained: Why That \"Blurry Background\" Look Actually Matters",
    excerpt: "You've seen it in almost every professionally shot video or photo — the subject crisp and sharp, the background melted into a soft, creamy blur. Here's what depth of field actually is, why it matters, and how to get it right...",
    date: "September 16, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/can-ai-replace-studio-shoot",
    title: "Can AI Replace a Studio Shoot? What AI Can (and Can't) Do for Your Content",
    excerpt: "AI editing tools have gotten good enough that a fair question keeps coming up: do you still need to actually book a studio and shoot anything? Here's where AI genuinely helps, and where it hits a hard wall...",
    date: "September 12, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/7-camera-techniques-cinematic-look",
    title: "7 Camera Techniques That Make Content Look Cinematic (No Big Budget Required)",
    excerpt: "There's a specific look certain videos have — a depth, a polish, a sense that every shot was chosen on purpose — that makes them feel like \"real\" films rather than casual recordings...",
    date: "September 9, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/three-point-lighting-explained",
    title: "Three-Point Lighting Explained: The Setup Behind Every Professional Shot",
    excerpt: "Almost every professionally lit shot you've ever seen — interviews, product photos, YouTube videos, corporate headshots — is built on the same basic principle: three-point lighting...",
    date: "August 19, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/composition-techniques-cinematic-footage",
    title: "The Rule of Thirds and Beyond: Composition Techniques That Make Footage Feel Cinematic",
    excerpt: "Most people can tell the difference between footage that looks \"cinematic\" and footage that looks amateur — they just can't always explain why. More often than not, the answer isn't the camera...",
    date: "August 18, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/posing-tips-for-founders",
    title: "Posing Tips for Founders: How to Look Natural, Not Stiff, in Brand Photos",
    excerpt: "Most founders are comfortable pitching investors, running meetings, and making tough calls — and then completely freeze the moment someone points a camera at them. It's a strange but common gap...",
    date: "August 17, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/10-easy-posing-tips-for-your-first-fashion-shoot",
    title: "10 Easy Posing Tips for Your First Fashion Shoot (No Modeling Experience Needed)",
    excerpt: "Booking your first fashion shoot is exciting — until you actually stand in front of the camera and suddenly forget what to do with your hands. That awkward, frozen feeling is completely normal...",
    date: "August 14, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/how-to-prep-first-podcast-recording",
    title: "How to Prep for Your First Podcast Recording: A Beginner's Checklist",
    excerpt: "Your first podcast recording doesn't need to be perfect — but a little prep goes a long way toward making the session feel smooth instead of stressful...",
    date: "August 11, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/how-to-plan-successful-studio-shoot",
    title: "How to Plan a Successful Studio Shoot: A Step-by-Step Guide for First-Timers",
    excerpt: "A good studio shoot rarely happens by accident — it's the result of a handful of decisions made before anyone walks into the room, not scrambled together on the day...",
    date: "August 3, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/top-10-green-screen-shoot-ideas",
    title: "Top 10 Green Screen Shoot Ideas Worth Trying",
    excerpt: "Green screen tends to get mentally filed under \"big-budget VFX\" — but in practice, it's one of the most versatile tools available to creators and brands, and most of the best use cases have nothing to do with superhero movies...",
    date: "July 31, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/bengalurus-startups-need-better-content",
    title: "Bengaluru's Startups Need Better Content. Here's Why.",
    excerpt: "Bengaluru has more startups per square kilometer than almost anywhere else in the country — funding rounds, product launches, and \"we're hiring\" posts everywhere you look. And yet, scroll through most startup LinkedIn and Instagram pages, and the content looks eerily similar...",
    date: "July 31, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/top-10-equipment-must-haves-in-a-professional-studio",
    title: "Top 10 Equipment Must-Haves in a Professional Studio",
    excerpt: "Anyone can put a camera in a room and call it a studio. What actually separates a professional production space from a converted spare room is the equipment behind the scenes...",
    date: "July 29, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/top-5-places-to-visit-near-rajajinagar-bengaluru",
    title: "Top 5 Places to Visit Near Rajajinagar, Bengaluru",
    excerpt: "Rajajinagar is one of those Bengaluru neighborhoods that quietly has a lot going on right within it — old-city character, a solid food scene, temples, malls, and even an indoor snow park...",
    date: "July 29, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/beyond-four-walls",
    title: "Beyond Four Walls: How Nearby Studio Fits Into the Sripada Studios Ecosystem",
    excerpt: "Book a room, bring your gear, shoot, leave — that's how most people think about studio rentals. It's also where most studios stop. Nearby Studio was built differently...",
    date: "July 25, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/green-screen-shoots-bengaluru",
    title: "Green Screen Shoots in Bengaluru: What They're Actually Used For (Beyond VFX)",
    excerpt: "Say \"green screen\" and most people picture a Marvel movie set — actors in motion-capture suits, superhero backdrops, million-dollar VFX budgets. That image stops a lot of creators and small brands from even considering it...",
    date: "July 24, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/why-podcast-production-matters",
    title: "Why Podcast Production Actually Matters for Your Brand",
    excerpt: "Most founders and business heads still file \"podcast\" under marketing — one more content format to hand off to the social media team. That's underselling it. A well-produced podcast does things a marketing calendar can't...",
    date: "July 17, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/fashion-shoot-vs-product-shoot-rajajinagar",
    title: "Fashion Shoot vs. Product Shoot in Rajajinagar, Bengaluru: Do You Need a Different Studio Setup?",
    excerpt: "If you're booking a studio in Rajajinagar, Bengaluru for the first time, this question trips up more people than you'd expect: is a fashion shoot setup and a product shoot setup actually different...",
    date: "July 17, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/5-signs-youve-outgrown-shooting-content-at-home",
    title: "5 Signs You've Outgrown Shooting Content at Home (And Need a Studio)",
    excerpt: "Every content creator starts the same way — a ring light, a corner of the living room, and whatever backdrop doesn't have laundry piled behind it. That's fine when you're posting for fun...",
    date: "July 16, 2026",
    author: "Nearby Studio"
  },
  {
    path: "/blog/podcast-recording-studio-rajajinagar",
    title: "Podcast Recording Studio in Rajajinagar, Bengaluru: Full Setup Guide + Rental Costs",
    excerpt: "If you've been searching for a podcast recording studio in Rajajinagar, Bengaluru, you've probably run into the same problem everyone does: either the space looks great but has zero information on pricing...",
    date: "July 16, 2026",
    author: "Nearby Studio"
  }
];

const BlogList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;
  const totalPages = Math.ceil(postsData.length / postsPerPage);
  
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = postsData.slice(startIndex, startIndex + postsPerPage);

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };
  
  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <>
      <SEO 
        title="Our Blog | Nearby Studio"
        description="Read the latest articles about studio production, podcasting, composition, and professional shooting at Nearby Studio."
        canonical="https://www.nearbystudio.in/blog"
      />
      <main className="blog-section">
        <Navbar />
        <div className="blog-container" style={{ maxWidth: '1200px' }}>
        <h1 className="blog-title">Our Blog</h1>
        
        <div className="blog-list">
          {currentPosts.map((post, index) => (
            <Link key={index} to={post.path} className="blog-card">
              <div className="blog-card-content">
                <h2 className="blog-card-title">{post.title}</h2>
                <p className="blog-card-excerpt">
                  {post.excerpt}
                </p>
                <div className="blog-card-meta">
                  <span className="blog-card-date">{post.date}</span>
                </div>
                <div className="blog-card-author">
                  <div className="blog-card-avatar">N</div>
                  <span className="blog-card-author-name">{post.author}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="blog-pagination" style={{ borderTop: 'none', marginTop: '3rem' }}>
            {currentPage > 1 ? (
              <button onClick={handlePrev} className="blog-pagination-link" style={{ background: 'none', border: 'none', cursor: 'pointer', outline: 'none' }}>← Previous</button>
            ) : (
              <span className="blog-pagination-link disabled">← Previous</span>
            )}
            
            <span className="blog-pagination-number">{currentPage} / {totalPages}</span>
            
            {currentPage < totalPages ? (
              <button onClick={handleNext} className="blog-pagination-link" style={{ background: 'none', border: 'none', cursor: 'pointer', outline: 'none' }}>Next →</button>
            ) : (
              <span className="blog-pagination-link disabled">Next →</span>
            )}
          </div>
        )}

      </div>
    </main>
      <ContactForm />
    </>
  );
};

export default BlogList;
