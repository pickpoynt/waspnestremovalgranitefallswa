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
  const primaryKeyword = "Wasp Nest Removal Pittsburgh";
  const firmName = "Pittsburgh Wasp Nest Removal Pros";
  const phoneNumber = "(323) 880-1224";
  const rawPhone = "3238801224";
  const zipCodes = "15201, 15202, 15203, 15204, 15205, 15206, 15207, 15208, 15209, 15210, 15211, 15212, 15213, 15214, 15215, 15216, 15217, 15218, 15219, 15220, 15221, 15222, 15223, 15224, 15225, 15226, 15227, 15228, 15229, 15230, 15231, 15232, 15233, 15234, 15235, 15236, 15237, 15238, 15239, 15240, 15241, 15242, 15243, 15244, 15250, 15251, 15252, 15253, 15254, 15255, 15257, 15258, 15259, 15260, 15261, 15262, 15264, 15265, 15267, 15268, 15270, 15272, 15274, 15275, 15276, 15277, 15278, 15279, 15281, 15282, 15283, 15286, 15289, 15290";
  const businessCords = { lat: 40.4406, lng: -79.9959 };

  return (
    <div className="min-h-screen bg-slate-50">
      <Helmet>
        <title>{primaryKeyword} | {firmName} | Call {phoneNumber}</title>
        <meta
          name="description"
          content={`Expert ${primaryKeyword} specialists in Pittsburgh, PA. Certified pest control professionals providing safe wasp nest removal, hornet extermination, and bee removal services. Serving Allegheny County areas including ${zipCodes}. Call ${phoneNumber} for professional wasp nest removal services.`}
        />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "${firmName}",
              "image": "https://waspnestremovalpittsburgh.vercel.app/2.jpeg",
              "@id": "https://waspnestremovalpittsburgh.vercel.app/",
              "url": "https://waspnestremovalpittsburgh.vercel.app/",
              "telephone": "${rawPhone}",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "500 Penn Ave",
                "addressLocality": "Pittsburgh",
                "addressRegion": "PA",
                "postalCode": "15222",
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
                "https://waspnestremovalpittsburgh.vercel.app/"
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
                "name": "Pittsburgh, PA"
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
            <span className="text-amber-400">Pittsburgh PA</span>
          </span>
        }
        subtitle={`Professional wasp nest removal in Pittsburgh homes and businesses using safe, effective extermination methods. Our certified pest control specialists remove wasp nests, hornet nests, and bee colonies from roofs, eaves, attics, and yards. Serving Pittsburgh neighborhoods and Allegheny County communities. Call ${phoneNumber} now to speak with a local wasp removal expert.`}
        badge="PITTSBURGH WASP NEST REMOVAL PROS"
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
                  Our Pittsburgh wasp removal specialists use advanced extermination equipment and safe removal techniques to eliminate wasp nests, hornet nests, and bee colonies from your property—without putting your family at risk.
                </p>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  From aggressive yellow jackets to massive bald-faced hornet nests, our team delivers comprehensive pest control solutions and preventive measures for Pittsburgh homeowners.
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
                  alt="Professional wasp nest removal service in Pittsburgh PA"
                  className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
                />
                <div className="absolute -bottom-6 -left-6 bg-indigo-600 text-white p-8 rounded-3xl shadow-xl">
                  <p className="text-4xl font-black">100%</p>
                  <p className="text-sm font-bold uppercase tracking-widest mt-2">CERTIFIED PEST CONTROL SPECIALISTS</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative order-last md:order-first">
                <img
                  src="/3.jpeg"
                  alt="Wasp extermination and nest removal in Pittsburgh"
                  className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
                />
              </div>
              <div>
                <h2 className="text-4xl font-black text-slate-900 mb-6 uppercase tracking-tight">
                  Why Pittsburgh Chooses <span className="text-indigo-600">Our Wasp Removal Experts</span>
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  With years of experience in Pittsburgh and Allegheny County, our certified pest control specialists have safely removed thousands of wasp nests and helped homeowners protect their properties from stinging insects.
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
                Pittsburgh homes:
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
                alt="Professional wasp nest removal and pest control service in Pittsburgh"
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
              Our Pittsburgh wasp removal team serves homeowners across Allegheny County and western Pennsylvania. No matter where you are in our
              service area, we work to provide fast, safe, and effective wasp nest removal solutions.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {["Downtown Pittsburgh", "Shadyside", "Squirrel Hill", "Mount Lebanon", "Bethel Park", "Ross Township", "McCandless", "Monroeville"].map((city) => (
                <span key={city} className="px-6 py-3 bg-indigo-50 rounded-2xl text-sm font-bold text-indigo-700 uppercase tracking-wide">
                  {city}
                </span>
              ))}
            </div>
            <p className="text-slate-600 font-medium">
              Serving Pittsburgh and surrounding communities in Allegheny County with zip codes 15201-15290.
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
            <span className="text-lg font-black tracking-tighter text-slate-400 uppercase">Local Pittsburgh Service</span>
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
                Get expert answers to your most pressing questions about wasp nest removal costs, treatment methods, safety protocols, and prevention strategies for Pittsburgh homes.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { q: "How much does it usually cost to get rid of a wasp nest?", a: "Professional wasp nest removal typically costs $150-$400 depending on nest size, location, and accessibility. Emergency or hard-to-reach nests may cost more." },
                { q: "What is the best month to get rid of a wasp nest?", a: "Late fall or early winter is ideal when colonies die off naturally. However, active nests should be removed immediately regardless of season for safety." },
                { q: "What smell do hornets hate?", a: "Hornets dislike strong scents like peppermint oil, clove oil, lemongrass, and vinegar. However, these are deterrents, not elimination methods." },
                { q: "What does WD-40 do to wasps?", a: "WD-40 can temporarily immobilize wasps by coating their wings, but it's not an effective extermination method and may agitate the colony." },
                { q: "Will wasps come back if you remove their nest?", a: "If completely removed and the area treated, wasps typically won't return to the same spot. However, they may build new nests nearby without preventive measures." },
                { q: "How much does Terminix charge to remove a wasp nest?", a: "Terminix and similar companies typically charge $200-$500 per nest, with additional fees for multiple nests or difficult access locations." },
                { q: "What kills wasp nests instantly?", a: "Professional-grade aerosol wasp sprays can kill on contact from a distance. For complete elimination, professional extermination is most effective and safest." },
                { q: "What happens if I don't remove a wasp nest?", a: "Colonies grow exponentially through summer, increasing sting risks. Nests near entryways pose serious dangers, especially to those allergic to stings." },
                { q: "Will wasps come out if I spray their nest at night?", a: "Night spraying is more effective as wasps are less active. However, disturbed colonies may still emerge defensively." },
                { q: "Can I remove a wasp nest myself?", a: "Small, accessible nests might be DIY-safe with proper protective gear and evening treatment. Large nests or those near structures require professional removal." },
                { q: "How long does a wasp nest usually last?", a: "Most nests last one season. Colonies die in winter, and queens hibernate elsewhere. Old nests aren't reused but new ones may be built nearby." },
                { q: "Should I spray a wasp nest or leave it alone?", a: "Nests far from human activity can sometimes be left alone. Nests near homes, play areas, or entryways should be professionally removed for safety." },
                { q: "What month are wasps most aggressive?", a: "Late summer and early fall (August-October) when colonies peak and food sources become scarce. Wasps become more defensive of their nests." },
                { q: "What do wasps absolutely hate?", a: "Wasps dislike water sprays, certain essential oils, and sealed entry points. They're also deterred by removing food sources and proper waste management." },
                { q: "Will a bowl of vinegar keep wasps away?", a: "Vinegar may deter some wasps temporarily, but it's not a reliable repellent or elimination method for active infestations." },
                { q: "Will wasps return to a treated nest?", a: "Properly treated and removed nests rarely see return activity. Prevention and sealing entry points are key to long-term control." },
                { q: "Do you need a professional to remove a wasp nest?", a: "For large nests, high locations, or if anyone is allergic, professional removal is strongly recommended for safety and effectiveness." },
                { q: "Why is wasp removal so expensive?", a: "Cost reflects specialized equipment, safety protocols, insurance, and expertise required for dangerous stinging insect removal, especially for difficult access." },
                { q: "What are wasps most afraid of?", a: "Wasps fear sudden movements, water sprays, and smoke. They're also wary of predators like birds and larger insects." },
                { q: "What kills hornets instantly?", a: "Professional insecticides designed for hornets can kill on contact. Freeze sprays and high-pressure water are also effective immediate solutions." },
                { q: "Do wasps hate Vicks Vaporub?", a: "The strong menthol scent may temporarily deter wasps, but it's not a proven or reliable repellent for nest removal or prevention." },
                { q: "What happens if you don't get rid of a wasp nest?", a: "Colonies expand throughout summer, increasing danger levels. Multiple generations emerge, making the problem progressively worse and more dangerous." },
                { q: "Do wasp nests eventually go away?", a: "Yes, naturally in late fall when freezing temperatures kill the colony. However, waiting poses ongoing risks throughout the active season." },
                { q: "How to get rid of a wasp nest fast?", a: "Professional extermination is fastest and safest. For DIY, use wasp freeze spray at dusk, wear protective clothing, and retreat if wasps emerge." },
                { q: "Is it safe to destroy a wasp nest in winter?", a: "Winter nests are empty and safe to remove physically. However, destroying them isn't necessary as they won't be reused." },
                { q: "What month do wasps leave?", a: "Worker wasps die off in late October-November after first hard frosts. Only fertilized queens survive to hibernate elsewhere." },
                { q: "What is the lifespan of a wasp nest?", a: "One season only. Queens abandon old nests each spring and build new ones. Previous year's nests remain empty." },
                { q: "Does Orkin get rid of wasp nests?", a: "Yes, Orkin and similar pest control companies provide wasp removal services, typically charging $150-$400 per nest depending on circumstances." },
                { q: "Do exterminators remove wasp nests?", a: "Yes, professional exterminators safely remove and treat wasp nests using specialized equipment and insecticides designed for stinging insects." },
                { q: "Should I leave an abandoned wasp nest or will new wasps use it?", a: "Old nests won't be reused, but leaving them may encourage new queens to build nearby. Removal is recommended for aesthetics and prevention." },
                { q: "Will wasps come back if you destroy their nest?", a: "If destroyed early in season, wasps may rebuild nearby. Late-season destruction typically ends the problem as the colony naturally dies off." },
                { q: "What smell do wasps hate?", a: "Peppermint, clove, lemongrass, citronella, and eucalyptus oils can repel wasps. Vinegar and cucumber peels are also natural deterrents." },
                { q: "Can you spray WD-40 on a wasp nest?", a: "While WD-40 can coat and temporarily disable wasps, it's not designed for pest control and won't eliminate the entire colony effectively." },
                { q: "Do wasps return to nest every night?", a: "Worker wasps return to the nest at dusk. This makes evening the optimal time for treatment when the entire colony is present and less active." },
                { q: "What happens if you block the entrance to a wasp's nest?", a: "Blocked wasps become aggressive and may chew through walls or drywall to create new exits, potentially causing structural damage and indoor infestations." }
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
                { name: "Ant Exterminator Fairview", url: "https://antexterminatorfairview.vercel.app/" },
                { name: "Spider Pest Control Fairview", url: "https://spiderspestcontrolfairview.vercel.app/" },
                { name: "Wasp Nest Removal Kaysville", url: "https://waspnestremovalkaysville.vercel.app/" },
                { name: "Hornet Nest Removal Brooksville FL", url: "https://hornetnestremovalbrooksvillefl.vercel.app/" }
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
              Professional Wasp Nest Removal Services in Pittsburgh, PA 15222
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
