import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import SEO from '../components/SEO';
import BlogImage from '../components/BlogImage';
import './Blog.css';

const faqs = [
  {
    q: "How many people can sit at the round-table podcast setup?",
    a: "The round-table setup at Nearby Studio comfortably seats up to four people with individual microphones and clean camera sightlines."
  },
  {
    q: "How many cameras do I need for a 4-person panel or podcast?",
    a: "Two cameras work for a tight budget (one wide shot and one floating close-up), while three cameras give you dedicated angles on speakers plus a clean wide shot for smooth editing."
  },
  {
    q: "How much does a multi-guest podcast setup cost in Bangalore?",
    a: "At Nearby Studio in Rajajinagar, Custom Setup bookings start at ₹3,499 for 2 hours, with 1, 2 or 3 camera setups available. Full-production packages with cameras, collar mics and edited reels start at ₹14,999. All prices are exclusive of GST."
  },
  {
    q: "Can we record separate audio tracks for each speaker?",
    a: "Yes. Separate mic inputs and clean room acoustics ensure every speaker's voice is captured clearly, even when two people react or laugh at the same time."
  },
  {
    q: "Is parking available if all 4 guests bring their own cars?",
    a: "Yes. Parking is available at the studio in Rajajinagar Industrial Town, and we are close to Malleshwaram, Yeshwanthpur, Vijayanagar and Basaveshwaranagar."
  }
];

const BlogPostRoundTablePodcast = () => {
  return (
    <>
      <SEO
        title="4-Person Round-Table Podcast & Panel Shoots in Bangalore | Nearby Studio"
        description="Host a 3 or 4-person round-table podcast or panel discussion in Rajajinagar, Bengaluru. Multi-camera angles, individual mics, soundproof room and flexible packages."
        keywords="panel discussion studio bangalore, round table podcast studio bengaluru, 4 person podcast setup bangalore, multi guest podcast studio rajajinagar, nearby studio"
        type="article"
        ogImage="/book_our_show/corporate heads/round_table.webp"
        faqs={faqs}
      />
      <main className="blog-section">
        <Navbar />
        <div className="blog-container">
          <Link to="/blog" className="blog-back-link">← Back to Blog</Link>

          <article className="blog-content">
            <h1 className="blog-title">4-Person Round-Table Podcast & Panel Shoots in Bangalore: Setup, Cameras & Pricing</h1>

            <BlogImage
              src="/book_our_show/corporate heads/round_table.webp"
              alt="Round-table podcast and panel discussion setup for up to four speakers at Nearby Studio, Rajajinagar"
              width={1536}
              height={1024}
              priority
            />

            <p>
              Most podcast rooms in Bengaluru are built for two people sitting opposite each other. The moment you invite a third founder, a co-host, or a panel of four guests, cramped rooms run out of space, mics pick up cross-talk, and one static camera leaves half the table out of focus.
            </p>
            <p>
              A round-table conversation—whether it's a founder roundtable, a film cast chat, a VC panel, or a multi-host show—needs room to breathe, balanced lighting across all four faces, and camera angles that keep viewers engaged on YouTube and Reels.
            </p>

            <div className="blog-takeaways">
              <p><strong>Key takeaways</strong></p>
              <ul>
                <li>Nearby Studio's round-table setup seats up to 4 speakers with clear sightlines and treated acoustics.</li>
                <li>A 3-camera setup (wide master + two cross-shots) makes 4-person discussions look like a broadcast show.</li>
                <li>Individual mics prevent volume drops when speakers turn or react naturally.</li>
                <li>Custom Setup bookings start at ₹3,499 for 2 hours (excl. GST), with full-production packages from ₹14,999.</li>
              </ul>
            </div>

            <h2>Why 4-person panels fail in small rooms</h2>
            <ul>
              <li><strong>Awkward seating lines.</strong> Squeezing four chairs along a small sofa forces speakers to sit shoulder-to-shoulder and look sideways to talk.</li>
              <li><strong>Uneven audio.</strong> Sharing one or two tabletop mics means loud speakers clip while quiet guests sound distant.</li>
              <li><strong>Flat lighting.</strong> Lighting four people in a row often leaves the outer guests in shadow.</li>
              <li><strong>Boring edits.</strong> A single wide shot feels static after two minutes, making it hard to cut vertical clips for Instagram and LinkedIn.</li>
            </ul>

            <h2>How the round-table setup works at Nearby Studio</h2>
            <p>
              Our 600 sq ft soundproofed floor in Rajajinagar includes a dedicated round-table layout built for group conversations:
            </p>
            <ul>
              <li><strong>Natural eye contact:</strong> All four speakers can see and respond to each other comfortably without craning their necks.</li>
              <li><strong>Balanced overhead and key lighting:</strong> Even, flattering light across every seat, so no one sits in a dark corner.</li>
              <li><strong>Individual microphones:</strong> Dedicated mics for each speaker for crisp voice separation.</li>
              <li><strong>24/7 power backup & silent AC:</strong> Uninterrupted long-form recording without background hum.</li>
              <li><strong>32" monitor & green room:</strong> Guests can settle in, grab coffee, and review framing before rolling.</li>
            </ul>
            <p>
              You can preview all podcast sets on our <Link to="/podcast">podcast studio page</Link> or read our <Link to="/blog/inside-nearby-studio-rajajinagar-setup-walkthrough">setup walkthrough</Link>.
            </p>

            <h2>Choosing the right camera package</h2>
            <ul>
              <li><strong>2-Camera Setup:</strong> One wide shot covering the whole table + one tighter angle for the main speaker or host.</li>
              <li><strong>3-Camera Setup (Recommended for 4 people):</strong> One wide master shot + two angled close-ups covering pairs of speakers, giving your editor clean cutaways for every reaction and vertical Reel.</li>
            </ul>
            <p>
              Not sure whether to publish video, audio, or both? See our comparison on <Link to="/blog/video-podcast-vs-audio-podcast">video podcast vs audio podcast</Link>.
            </p>

            <h2>Tips for running a smooth 4-person recording</h2>
            <ul>
              <li><strong>Assign a moderator.</strong> Even an informal chat needs one person steering topics and keeping track of time.</li>
              <li><strong>Do a 30-second mic check together.</strong> Have all four speakers talk at normal volume before starting Episode 1.</li>
              <li><strong>Leave a beat between speakers.</strong> Avoid talking over each other on key points so your editor can cut clean Reels.</li>
              <li><strong>Batch two episodes in one slot.</strong> With 4 guests already in the room, a 4-hour booking easily covers two full episodes plus short clips.</li>
            </ul>
            <p>
              For a full prep list, check our <Link to="/blog/studio-shoot-day-checklist-what-to-prepare">studio shoot day checklist</Link>.
            </p>

            <h2>Pricing at Nearby Studio, Rajajinagar</h2>
            <ul>
              <li><strong>Custom Setup:</strong> Starts at ₹3,499 for 2 hours (excl. GST), with 1, 2 or 3 cameras available as add-ons.</li>
              <li><strong>Full-Production Podcast Packages:</strong> Start at ₹14,999 (excl. GST), including cameras, collar mics, lighting, and edited reels.</li>
              <li><strong>Room-Only (bring your own gear):</strong> Starts at ₹1,800 for 2 hours (excl. GST), extra hours at ₹900.</li>
            </ul>
            <p>
              See the complete breakdown in our <Link to="/blog/studio-rental-price-bangalore-per-hour">studio rental price guide</Link>.
            </p>

            <h2>Frequently asked questions</h2>
            {faqs.map(({ q, a }) => (
              <p key={q}>
                <strong>{q}</strong> {a}
              </p>
            ))}

            <h2>Book your round-table session</h2>
            <p>
              Planning a founder panel, cast interview, or 4-person podcast in Bengaluru? <Link to="/book">Book Nearby Studio</Link>, call <a href="tel:+916366623955">+91 63666 23955</a> or email <a href="mailto:photography@sripadastudios.in">photography@sripadastudios.in</a>.
            </p>
            <p>
              Nearby Studio, No. 4/2, 1st Main Road, West of Chord Road, Rajajinagar Industrial Town, Bengaluru 560010.
            </p>

            <hr className="blog-divider" />
            <p className="blog-footer">
              <em>Nearby Studio is a creative production vertical of Sripada Studios Pvt. Ltd., Bengaluru.</em>
            </p>
          </article>
        </div>
      </main>
      <ContactForm />
    </>
  );
};

export default BlogPostRoundTablePodcast;
