import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import SEO from '../components/SEO';
import BlogImage from '../components/BlogImage';
import './Blog.css';

const faqs = [
  {
    q: "How much does product photography cost in Bangalore?",
    a: "Cost depends on the number of products, the type of shoot and what is included. At Nearby Studio, packages with our photographer start at ₹12,000 to ₹18,000 for a half day, and room-only bookings start at ₹1,800 for 2 hours, exclusive of GST."
  },
  {
    q: "Can I use my own photographer?",
    a: "Yes. Room-only bookings give you the studio, lights and backdrops, and you bring your own photographer."
  },
  {
    q: "How many photos do I need for each product?",
    a: "For online listings, five to seven images are a good target: a main image, a few angles, a detail shot, a scale shot and a lifestyle image."
  },
  {
    q: "Do I need a white background?",
    a: "Many marketplaces require a white background for the main image. For your website and Instagram, coloured or styled backgrounds can look more interesting."
  },
  {
    q: "Can I shoot jewellery, clothing and food in the same session?",
    a: "Yes, but each needs a different lighting setup, so plan the order and allow time for changes."
  },
  {
    q: "Can I bring models?",
    a: "Yes. The studio has a makeup and dressing room, and you can bring models or ask us about arranging them."
  },
  {
    q: "Do you edit the photos?",
    a: "Ask about editing when you book. Tell us the image sizes and file types you need, so the files are ready to upload."
  },
  {
    q: "How should I send my products to the studio?",
    a: "Bring them in person on the day. Parking is available, which helps if you have many boxes."
  }
];

const BlogPostProductPhotographyGuide = () => {
  return (
    <>
      <SEO
        title="Product Photography in a Studio: A Guide for Small Businesses and Online Sellers | Nearby Studio"
        description="Learn how studio product photography works for Amazon, Flipkart, Instagram and D2C brands in Bengaluru. Shot lists, prep tips, lighting basics and pricing at Nearby Studio, Rajajinagar."
        keywords="product photography in a studio, product photography guide bangalore, ecommerce product shoot bengaluru, small business product photography rajajinagar, nearby studio"
        type="article"
        ogImage="/Snapshots1/6.webp"
        faqs={faqs}
      />
      <main className="blog-section">
        <Navbar />
        <div className="blog-container">
          <Link to="/blog" className="blog-back-link">← Back to Blog</Link>

          <article className="blog-content">
            <h1 className="blog-title">Product Photography in a Studio: A Guide for Small Businesses and Online Sellers</h1>

            <BlogImage
              src="/Snapshots1/6.webp"
              alt="Skincare product with pomegranate and saffron styled on a pink set at Nearby Studio, Rajajinagar"
              width={1080}
              height={1350}
              priority
            />

            <p>
              Online, your photo is your shop window. Shoppers can't touch, smell or try your product, so they judge it by the pictures. Dark, uneven or inconsistent images make even a great product look ordinary, while clean, well-lit photos build trust and help people click "buy".
            </p>
            <p>
              If you sell on Amazon, Flipkart, Instagram, your own website or WhatsApp catalogues in Bengaluru, this guide explains how studio product photography works, what to prepare, which shots you need and how to get the most out of a studio day.
            </p>

            <div className="blog-takeaways">
              <p><strong>Key takeaways</strong></p>
              <ul>
                <li>Studio photography gives you controlled lighting, clean backgrounds and consistent images across your whole catalogue, which phone shots at home rarely match.</li>
                <li>Plan a shot list before you arrive: a main image, angles, close-ups, scale shots and lifestyle images.</li>
                <li>Different products need different lighting. Jewellery, glass, clothing and food each have their own challenges.</li>
                <li>Prepare your products carefully. Clean, steamed and polished items save hours of editing.</li>
                <li>Nearby Studio in Rajajinagar has studio strobes, cloth backdrops, 50+ props and a dedicated product shoot table. Packages with our photographer start at ₹12,000 to ₹18,000 for a half day.</li>
              </ul>
            </div>

            <h2>Why use a studio for product photography?</h2>
            <p>
              You can take decent product photos with a phone and a window. But as your business grows, a studio gives you advantages that are hard to match at home:
            </p>
            <ul>
              <li><strong>Controlled lighting.</strong> Daylight changes through the day. Studio lights give you the same look every time, so your catalogue matches.</li>
              <li><strong>Clean, consistent backgrounds.</strong> White sweeps for marketplaces, coloured or textured backdrops for social media.</li>
              <li><strong>Better detail.</strong> Proper lighting shows texture, colour and finish accurately, which reduces returns caused by "not as shown" complaints.</li>
              <li><strong>Speed.</strong> With a set and lights ready, you can shoot many products in one day.</li>
              <li><strong>Professional equipment and help.</strong> Tripods, diffusers, reflectors and a photographer who knows how to light your kind of product.</li>
              <li><strong>A trusted, professional look.</strong> Buyers read good photography as a sign of a reliable seller.</li>
            </ul>

            <h2>Know the shots you need</h2>
            <p>
              Most products need a set of images, not just one. A typical online listing includes:
            </p>
            <ul>
              <li><strong>Main image:</strong> the product alone, usually on a clean white background, filling most of the frame. Many marketplaces require this.</li>
              <li><strong>Angle shots:</strong> front, back, sides and top.</li>
              <li><strong>Detail shots:</strong> close-ups of texture, stitching, labels, clasps and finishes.</li>
              <li><strong>Scale shots:</strong> the product in a hand, on a person or next to a familiar object, so buyers understand its size.</li>
              <li><strong>Lifestyle shots:</strong> the product in use, in a setting your customer recognises.</li>
              <li><strong>Packaging shots:</strong> boxes, labels and what comes inside the pack.</li>
              <li><strong>Group or range shots:</strong> variants and sizes together for banners and social media.</li>
            </ul>
            <p>
              Check the image rules of the marketplace you sell on before the shoot. Requirements for background colour, image size and how much of the frame the product should fill vary, and they change from time to time.
            </p>

            <h2>Lighting and setup basics</h2>
            <ul>
              <li><strong>Soft light is your friend.</strong> Large softboxes and diffusers spread light evenly and avoid harsh shadows.</li>
              <li><strong>Reflectors</strong> bounce light back into shadows to show detail.</li>
              <li><strong>A white sweep or backdrop</strong> keeps the background clean, which saves editing time.</li>
              <li><strong>A tripod</strong> keeps framing consistent from shot to shot.</li>
              <li><strong>A product shoot table</strong> lets you shoot from above and from the side, and place backdrops and props easily.</li>
              <li><strong>Keep the camera and lights in the same positions</strong> while shooting a series, so all products look alike.</li>
            </ul>
            <p>
              At Nearby Studio, you can use studio strobes, cloth backdrops and a product shoot table, with a photographer to handle lighting if you book a package. See the <Link to="/fashionshoot">fashion and product shoot page</Link> for details.
            </p>

            <h2>How different products are photographed</h2>

            <h3>Clothing and fashion</h3>
            <p>
              Clothing can be shot as a flat lay, on a mannequin or on a model. Steam or iron every piece, and check the fit and folds before the camera rolls. Show the fabric texture in a close-up, and include a model shot so buyers can see the fit.
            </p>

            <h3>Jewellery</h3>
            <p>
              Jewellery is small and reflective, so lighting needs care. Soft light avoids harsh glare on gold and stones, and macro shots show detail. Clean every piece thoroughly, as fingerprints and dust are very visible up close. Show it worn on a model's hand, neck or ear for scale.
            </p>

            <h3>Food and gourmet products</h3>
            <p>
              Food needs fresh styling. Shoot soon after preparing it, use props like plates, napkins and ingredients to tell a story, and use side or back lighting to bring out texture. For packaged food, show both the pack and the product itself.
            </p>

            <h3>Handmade products, candles, skincare and cosmetics</h3>
            <p>
              Show texture, colour and the feeling of use. Pair a clean pack shot with lifestyle images, such as a candle on a table or a cream on a hand. Props and colour palettes matched to your brand help create a recognisable style.
            </p>

            <h3>Bags, shoes and accessories</h3>
            <p>
              Stuff bags and shoes with tissue or paper to keep their shape. Shoot from several angles, and show inside, straps, zips and soles.
            </p>

            <h3>Glass, steel and shiny items</h3>
            <p>
              Reflections are the main challenge. Large soft light sources, careful positioning and sometimes a photographer's lighting tricks keep reflections controlled. These products benefit most from a studio setup.
            </p>

            <h2>How to prepare your products</h2>
            <ul>
              <li>Clean everything. Wipe off dust, fingerprints and marks. Use a lint roller for fabrics.</li>
              <li>Steam or iron clothing, and remove tags that you don't want in the frame.</li>
              <li>Bring spare pieces in case of a scratch, dent or flaw.</li>
              <li>Charge and test electronics, and bring batteries, cables and chargers.</li>
              <li>Check packaging. Boxes and labels should be clean, undamaged and correct.</li>
              <li>Gather props that suit your brand, or choose from the studio's props.</li>
              <li>Prepare a shot list and a few reference images of the look you want.</li>
              <li>Label and sort your products in the order you plan to shoot them.</li>
            </ul>

            <h2>What to bring to your studio day</h2>
            <ul>
              <li>All your products, with spares</li>
              <li>A written shot list, or reference images</li>
              <li>Details of the platform where you will list them, and its image rules</li>
              <li>Brand colours, logo and any packaging inserts</li>
              <li>Models, if you need them, and their outfits</li>
              <li>A cleaning cloth, lint roller, steamer or small repair kit</li>
              <li>A laptop or drive to take the files home</li>
            </ul>

            <h2>Planning your shoot day</h2>
            <ul>
              <li>Share your products and goals with the studio before the day, so the right set, backdrop and lights are ready.</li>
              <li>Group similar products. Items of the same size and material share a lighting setup, so shooting them together saves time.</li>
              <li>Start with your most important products while everyone is fresh.</li>
              <li>Shoot all angles for one product before moving on, so you don't have to rebuild the setup.</li>
              <li>Review images on a larger screen during the shoot, and correct problems on the spot.</li>
              <li>Keep a final check for details such as logos, labels and colour accuracy.</li>
            </ul>

            <h2>Editing and delivery</h2>
            <p>
              After the shoot, images are usually colour-corrected, cleaned of dust and marks, and cropped to a consistent size. Ask for:
            </p>
            <ul>
              <li>Web-ready JPG files sized for your marketplace or website</li>
              <li>A white-background set for marketplaces</li>
              <li>Images with background removed (PNG) if you need to use them in banners or ads</li>
              <li>Clear file names so you can match each image to its product</li>
            </ul>

            <h2>Common mistakes to avoid</h2>
            <ul>
              <li>Showing up without a shot list</li>
              <li>Dirty, creased or damaged products</li>
              <li>Inconsistent backgrounds and lighting across a catalogue</li>
              <li>Editing colours so heavily that the product looks different from the real thing</li>
              <li>Only shooting a front view</li>
              <li>Ignoring marketplace image rules</li>
              <li>Not allowing enough time for styling and setup</li>
            </ul>

            <h2>Why shoot your products at Nearby Studio?</h2>
            <ul>
              <li>Studio strobes and cloth backdrops for clean, even lighting</li>
              <li>A product shoot table and 50+ props to style your shots</li>
              <li>A makeup and dressing room for model shoots</li>
              <li>Photographer packages that start at ₹12,000 to ₹18,000 for a half day</li>
              <li>Room-only bookings from ₹1,800 for 2 hours, exclusive of GST, if you have your own photographer</li>
              <li>Parking and easy access in Rajajinagar, close to Yeshwanthpur, Peenya, Malleshwaram, Basaveshwaranagar and Vijayanagar, which makes moving stock simple</li>
              <li>Appointment-only sessions, so the studio is yours for the whole slot</li>
            </ul>
            <p>
              For a full price breakdown, read our <Link to="/blog/studio-rental-price-bangalore-per-hour">studio rental price guide</Link>. If you are comparing studios, see <Link to="/blog/how-to-choose-the-right-studio-bengaluru">how to choose the right studio in Bengaluru</Link>. Many sellers also shoot short videos for Reels on the same day. Our guide to <Link to="/blog/reels-shoot-studio-bangalore-batch-content">batching a month of reels in one studio day</Link> shows how.
            </p>

            <h2>Frequently asked questions</h2>
            {faqs.map(({ q, a }) => (
              <p key={q}>
                <strong>{q}</strong> {a}
              </p>
            ))}

            <h2>Visit or book Nearby Studio</h2>
            <p>
              Send us your product category, the number of items and what you want to shoot, and we will help you plan the day. <Link to="/book">Book Nearby Studio</Link>, call us on <a href="tel:+916366623955">+91 63666 23955</a> or email <a href="mailto:photography@sripadastudios.in">photography@sripadastudios.in</a>.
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

export default BlogPostProductPhotographyGuide;
