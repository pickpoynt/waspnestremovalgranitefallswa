import { Helmet } from "react-helmet-async";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import WhyUs from "@/components/landing/WhyUs";
import Contact from "@/components/landing/Contact";
import FAQ from "@/components/landing/FAQ";
import Footer from "@/components/landing/Footer";
import FloatingCallButton from "@/components/ui/FloatingCallButton";
import { ShieldCheck, Bug, Home, Zap } from "lucide-react";

const Index = () => {
  const primaryKeyword = "Wasp Nest Removal Granite Falls WA";
  const firmName = "Granite Falls Wasp Nest Removal Pros";
  const phoneNumber = "(323) 880-1224";
  const rawPhone = "3238801224";
  const zipCodes = "98252, 98258, 98271, 98290, 98296, 98020, 98021, 98026, 98036, 98037, 98043, 98046, 98047, 98087, 98203, 98204, 98205, 98206, 98208, 98220, 98223, 98224, 98230, 98231, 98232, 98233, 98236, 98237, 98238, 98239, 98240, 98241, 98244, 98245, 98247, 98248, 98249, 98250, 98251, 98253, 98255, 98256, 98259, 98260, 98261, 98262, 98263, 98264, 98266, 98267, 98270, 98272, 98275, 98280, 98281, 98282, 98283, 98284, 98286, 98287, 98288, 98291, 98292, 98293, 98294, 98295, 98297";
  const businessCords = { lat: 48.0829, lng: -121.9679 };

  return (
    <div className="min-h-screen bg-slate-50">
      <Helmet>
        <title>{primaryKeyword} | {firmName} | Call {phoneNumber}</title>
        <meta
          name="description"
          content={`Expert ${primaryKeyword} specialists in Granite Falls, WA. Certified pest control professionals providing safe wasp nest removal, hornet extermination, and bee removal services. Serving Snohomish County areas including ${zipCodes}. Call ${phoneNumber} for professional wasp nest removal services.`}
        />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "${firmName}",
              "image": "https://waspnestremovalgranitefallswa.vercel.app/2.jpeg",
              "@id": "https://waspnestremovalgranitefallswa.vercel.app/",
              "url": "https://waspnestremovalgranitefallswa.vercel.app/",
              "telephone": "${rawPhone}",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "123 Main St",
                "addressLocality": "Granite Falls",
                "addressRegion": "WA",
                "postalCode": "98252",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": ${businessCords.lat},
                "longitude": ${businessCords.lng}
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday"
                ],
                "opens": "00:00",
                "closes": "23:59"
              },
              "sameAs": [
                "https://waspnestremovalgranitefallswa.vercel.app/"
              ]
            }
          `}
        </script>
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "serviceType": "Wasp Nest Removal & Pest Control Services",
              "provider": {
                "@type": "LocalBusiness",
                "name": "${firmName}"
              },
              "areaServed": {
                "@type": "Place",
                "name": "Granite Falls, WA"
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Professional Wasp Nest Removal & Extermination Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Residential Wasp Nest Removal"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Commercial Wasp Extermination"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Hornet Nest Removal"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Emergency Wasp Removal"
                    }
                  }
                ]
              }
            }
          `}
        </script>
      </Helmet>

      <Header />
      <Hero
        title={
          <span>
            Wasp Nest Removal
            <br />
            <span className="text-amber-400">Granite Falls WA</span>
          </span>
        }
        subtitle={`Professional wasp nest removal in Granite Falls homes and businesses using safe, effective extermination methods. Our certified pest control specialists remove wasp nests, hornet nests, and bee colonies from roofs, eaves, attics, and yards. Serving Granite Falls neighborhoods and Snohomish County communities. Call ${phoneNumber} now to speak with a local wasp removal expert.`}
        badge="GRANITE FALLS WASP NEST REMOVAL PROS"
        phone={rawPhone}
        image="/2.jpeg"
        overlayImage="/4.jpeg"
      />

      {/* Wasp Nest Removal Content Sections */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-4xl font-black text-slate-900 mb-6 uppercase tracking-tight">
                  Professional <span className="text-indigo-600">Wasp Nest Removal Services</span> For Your Home
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  Our Granite Falls wasp removal specialists use advanced extermination equipment and safe removal techniques to eliminate wasp nests, hornet nests, and bee colonies from your property—without putting your family at risk.
                </p>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  From aggressive yellow jackets to massive bald-faced hornet nests, our team delivers comprehensive pest control solutions and preventive measures for Granite Falls homeowners.
                </p>
                <ul className="space-y-3 mt-8">
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
                    <span className="text-slate-700 font-medium">Safe wasp nest removal and extermination services</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
                    <span className="text-slate-700 font-medium">Complete nest removal from roofs, eaves, attics, and yards</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
                    <span className="text-slate-700 font-medium">Emergency removal for dangerous or hard-to-reach nests</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
                    <span className="text-slate-700 font-medium">Preventive treatments to keep wasps from returning</span>
                  </li>
                </ul>
              </div>
              <div className="relative">
                <img
                 src="/1.jpeg"
                  alt="Professional wasp nest removal service in Granite Falls WA"
                  className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
                />
                <div className="absolute-bottom-6 -left-6 bg-indigo-600 text-white p-8 rounded-3xl shadow-xl">
                  <p className="text-4xl font-black">100%</p>
                  <p className="text-sm font-bold uppercase tracking-widest mt-2">CERTIFIED PEST CONTROL SPECIALISTS</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative order-last md:order-first">
                <img
                 src="/3.jpeg"
                  alt="Wasp extermination and nest removal in Granite Falls"
                  className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
                />
              </div>
              <div>
                <h2 className="text-4xl font-black text-slate-900 mb-6 uppercase tracking-tight">
                  Why Granite Falls Chooses <span className="text-indigo-600">Our Wasp Removal Experts</span>
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  With years of experience in Granite Falls and Snohomish County, our certified pest control specialists have safely removed thousands of wasp nests and helped homeowners protect their properties from stinging insects.
                </p>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  We don't just remove nests—we identify entry points, treat affected areas, and provide preventive solutions that keep wasps away for good.
                </p>
                <div className="grid grid-cols-2 gap-6 mt-8">
                  <div className="bg-slate-50 p-6 rounded-2xl">
                    <Bug className="w-10 h-10 text-indigo-600 mb-4" />
                    <h3 className="text-lg font-bold text-slate-900 mb-2 uppercase">Advanced Extermination Technology</h3>
                    <p className="text-slate-600 text-sm">
                      We use professional-grade treatments, specialized equipment, and proven methods to eliminate wasps safely and effectively.
                    </p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl">
                    <Home className="w-10 h-10 text-indigo-600 mb-4" />
                    <h3 className="text-lg font-bold text-slate-900 mb-2 uppercase">Family Safety Focus</h3>
                    <p className="text-slate-600 text-sm">
                      Our thorough removal process helps protect your family from dangerous stings and identifies conditions that attract wasps.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 uppercase tracking-tight">
                Common <span className="text-indigo-600">Wasp Infestation Signs & Causes</span>
              </h2>
              <p className="text-slate-600 text-xl max-w-3xl mx-auto">
                Wasp infestations usually start small, but colonies can grow rapidly during peak season. Here are some of the most common situations we see in
                Granite Falls homes:
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
                <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                  <Home className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 uppercase">Visible Nests On Eaves & Roofs</h3>
                <p className="text-slate-600 mb-4">
                  Paper wasps build umbrella-shaped nests under eaves, decks, and roof overhangs. Early removal prevents colony expansion near your home.
                </p>
                <p className="text-slate-600 text-sm font-medium">
                  Signs: Visible nest construction, increased wasp activity, buzzing sounds near entry points
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
                <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                  <Bug className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 uppercase">Yellow Jackets In Ground Nests</h3>
                <p className="text-slate-600 mb-4">
                  Aggressive yellow jackets often nest in abandoned rodent burrows or wall voids, creating dangerous situations for homeowners and pets.
                </p>
                <p className="text-slate-600 text-sm font-medium">
                  Signs: Wasps entering ground holes, swarming around trash, aggressive behavior near nesting areas
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
                <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 uppercase">Bald-Faced Hornets In Trees</h3>
                <p className="text-slate-600 mb-4">
                  Large aerial nests in trees or shrubs can house thousands of hornets. These aggressive stinging insects require professional removal.
                </p>
                <p className="text-slate-600 text-sm font-medium">
                  Signs: Football-sized gray nests, constant flight activity, defensive behavior when disturbed
                </p>
              </div>
            </div>

            <div className="mt-16 text-center">
              <img
               src="/4.jpeg"
                alt="Professional wasp nest removal and pest control service in Granite Falls"
                className="rounded-3xl shadow-2xl w-full max-w-4xl mx-auto h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 uppercase tracking-tight">Areas We <span className="text-indigo-600">Proudly Serve</span></h2>
            <p className="text-slate-600 text-lg mb-12 max-w-3xl mx-auto">
              Our Granite Falls wasp removal team serves homeowners across Snohomish County and western Washington. No matter where you are in our
              service area, we work to provide fast, safe, and effective wasp nest removal solutions.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {["Granite Falls", "Marysville", "Lake Stevens", "Snohomish", "Monroe", "Sultan", "Gold Bar", "Index"].map((city) => (
                <span key={city} className="px-6 py-3 bg-indigo-50 rounded-2xl text-sm font-bold text-indigo-700 uppercase tracking-wide">
                  {city}
                </span>
              ))}
            </div>
            <p className="text-slate-600 font-medium">
              Serving Granite Falls and surrounding communities in Snohomish County with zip codes 98252 and nearby areas.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-slate-50 py-12 border-b border-slate-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-lg font-black tracking-tighter text-slate-400 uppercase">Certified Pest Control Specialists</span>
            <div className="h-6 w-px bg-slate-300 hidden md:block" />
            <span className="text-lg font-black tracking-tighter text-slate-400 uppercase">Safe Wasp Removal Methods</span>
            <div className="h-6 w-px bg-slate-300 hidden md:block" />
            <span className="text-lg font-black tracking-tighter text-slate-400 uppercase">Local Granite Falls Service</span>
          </div>
        </div>
      </div>

      <Services />
      <WhyUs />
      <Contact />

      {/* Wasp Removal Strategy Questions Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 uppercase tracking-tight">
                Wasp Nest Removal &amp; Control <span className="text-indigo-600">Strategy Guide</span>
              </h2>
              <p className="text-slate-600 text-xl max-w-3xl mx-auto">
                Get expert answers to your most pressing questions about wasp nest removal costs, treatment methods, safety protocols, and prevention strategies for Granite Falls homes.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { q: "How much does it cost to pay someone to remove a wasp nest?", a: "Professional wasp nest removal typically costs $150-$400 depending on nest size, location, and accessibility. Emergency or hard-to-reach nests may cost more." },
                { q: "What kills wasp nests instantly?", a: "Professional-grade aerosol wasp sprays can kill on contact from a distance. For complete elimination, professional extermination is most effective and safest." },
                { q: "What time do wasps go to sleep?", a: "Wasps become less active at dusk and return to their nests at night. This makes evening the optimal time for treatment when the entire colony is present." },
                { q: "Will wasps come back if you remove their nest?", a: "If completely removed and the area treated, wasps typically won't return to the same spot. However, they may build new nests nearby without preventive measures." },
                { q: "What is the best month to get rid of a wasp nest?", a: "Late fall or early winter is ideal when colonies die off naturally. However, active nests should be removed immediately regardless of season for safety." },
                { q: "What does WD-40 do to wasps?", a: "WD-40 can temporarily immobilize wasps by coating their wings, but it's not an effective extermination method and may agitate the colony." },
                { q: "Where do wasps go at night if they don't have a nest?", a: "Worker wasps seek sheltered locations like sheds, garages, or under bark. Without a nest, they cannot survive long-term." },
                { q: "Can I remove a wasp nest myself?", a: "Small, accessible nests might be DIY-safe with proper protective gear and evening treatment. Large nests or those near structures require professional removal." },
                { q: "What do wasps absolutely hate?", a: "Wasps dislike water sprays, certain essential oils like peppermint and clove, and smoke. They're also deterred by removing food sources and proper waste management." },
                { q: "What month are wasps most aggressive?", a: "Late summer and early fall (August-October) when colonies peak and food sources become scarce. Wasps become more defensive of their nests." },
                { q: "Is it okay to sleep in a room with a wasp?", a: "No—this is dangerous. A trapped wasp may sting repeatedly. Safely remove it using a cup and paper, or call a professional if there's a nest nearby." },
                { q: "What are the first signs of a wasp nest?", a: "Increased wasp activity in one area, visible nest construction (paper-like material), buzzing sounds near entry points, or finding multiple wasps indoors." },
                { q: "Can I spray a wasp nest with a hose?", a: "Water pressure may damage the nest but won't eliminate the colony. It will likely anger the wasps and make them more aggressive. Professional treatment is safer." },
                { q: "Is it safe to remove a wasp nest in winter?", a: "Yes—winter nests are empty as the colony has died. However, waiting until spring when queens emerge is unnecessary if the nest is in a problematic location." },
                { q: "What disturbs a wasp nest?", a: "Vibrations, loud noises, physical contact, strong scents, and sudden movements can disturb nests. Even shadows passing over nests may trigger defensive behavior." },
                { q: "How much does Terminix charge for wasp removal?", a: "Terminix and similar companies typically charge $200-$500 per nest, with additional fees for multiple nests or difficult access locations." },
                { q: "What happens if you don't get rid of a wasp nest?", a: "Colonies grow exponentially through summer, increasing sting risks. Nests near entryways pose serious dangers, especially to those allergic to stings." },
                { q: "Who do I call to get a wasp nest removed?", a: "Call a licensed pest control professional or exterminator specializing in stinging insect removal. They have the equipment and expertise for safe removal." },
                { q: "Where do wasps go when the nest is destroyed?", a: "Displaced wasps may try to rebuild nearby or join other colonies. Without a nest structure, the colony cannot survive long-term." },
                { q: "What time of day is best to remove a wasp nest?", a: "Dusk or dawn when wasps are least active and the entire colony is inside the nest. Evening treatment is generally safest." },
                { q: "What is the lifespan of a wasp nest?", a: "Most nests last one season only. Colonies die in winter, and queens hibernate elsewhere. Old nests aren't reused but new ones may be built nearby." },
                { q: "Are wasps still around in October?", a: "In Washington state, wasp activity decreases significantly by October after first frosts. Only fertilized queens survive to hibernate through winter." },
                { q: "Can wasps see you?", a: "Yes—wasps have compound eyes and can detect movement, shapes, and colors. They're particularly attracted to bright colors and floral patterns." },
                { q: "How long will a wasp live in my house?", a: "A trapped wasp may survive 2-3 days without food/water. Worker wasps typically live 12-22 days, while queens can survive up to a year." },
                { q: "How to get rid of massive wasp nest?", a: "Large nests require professional removal due to the danger involved. Professionals have protective gear, specialized equipment, and commercial-grade insecticides." },
                { q: "How many wasps are in a nest?", a: "A mature nest can house 100-700+ wasps depending on species and time of season. Bald-faced hornet colonies can reach several thousand individuals." },
                { q: "What are the risks of disturbing a wasp nest?", a: "Disturbing a nest triggers mass defensive attacks. Multiple stings can cause severe pain, allergic reactions, or anaphylactic shock in sensitive individuals." },
                { q: "What time of year are wasps most aggressive?", a: "Late summer through early fall when colonies peak in size and natural food sources decline. Wasps become desperate and more defensive." },
                { q: "What happens if you block a wasp's nest?", a: "Blocked wasps become aggressive and may chew through walls or drywall to create new exits, potentially causing structural damage and indoor infestations." },
                { q: "What purpose do wasps serve?", a: "Wasps are beneficial pollinators and natural pest controllers, feeding on caterpillars and other garden pests. However, nests near homes pose safety risks." },
                { q: "Will wasps come out if I spray their nest at night?", a: "Night spraying is more effective as wasps are less active. However, disturbed colonies may still emerge defensively, so caution is essential." },
                { q: "Where do wasps go when it rains?", a: "Wasps take shelter inside their nests or under leaves and bark during rain. Heavy rain can damage exposed nests and drown colonies." },
                { q: "What are wasps afraid of?", a: "Wasps fear sudden movements, water sprays, smoke, and certain strong scents like peppermint oil. They're also wary of predators like birds and larger insects." },
                { q: "At what temperature are wasps inactive?", a: "Wasps become sluggish below 50°F (10°C) and inactive below 40°F (4°C). Cold temperatures force colonies into dormancy or death." }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-8 rounded-3xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-tight">{item.q}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Local Service Network Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-black text-slate-900 mb-8 uppercase tracking-tight">Regional <span className="text-indigo-600">Service Network</span></h2>
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              {[
                { name: "Wasp Nest Removal Pittsburgh", url: "https://waspnestremovalpittsburgh.vercel.app/" },
                { name: "Emergency Wasp Nest Removal Wauconda", url: "https://emergencywaspnestremovalwauconda.vercel.app/" },
                { name: "Hornet Nest Removal Brooksville FL", url: "https://hornetnestremovalbrooksvillefl.vercel.app/" },
                { name: "Ant Exterminator Fairview", url: "https://antexterminatorfairview.vercel.app/" }
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  className="px-6 py-3 bg-slate-50 rounded-2xl text-[11px] font-black text-slate-600 hover:bg-indigo-600 hover:text-white transition-all uppercase tracking-widest border border-slate-100 shadow-sm"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <p className="mt-12 text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">
              Professional Wasp Nest Removal Services in Granite Falls, WA 98252
            </p>
          </div>
        </div>
      </section>

      <FAQ />

      <Footer />
      
      {/* Disclaimer Section */}
      <section className="py-12 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-[10px] text-slate-500 font-medium leading-relaxed italic">
              This site is a free service to assist homeowners in connecting with local service contractors. All contractors are independent and this
              site does not warrant or guarantee any work performed. It is the responsibility of the homeowner to verify that the hired contractor
              furnishes the necessary license and insurance required for the work being performed. All persons depicted in a photo or video are
              actors or models and not contractors listed on this site.
            </p>
          </div>
        </div>
      </section>
      
      <FloatingCallButton phone={rawPhone} />
    </div>
  );
};

export default Index;
