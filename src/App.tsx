import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  Heart, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Package, 
  Gift, 
  Clock, 
  Menu, 
  X,
  Flame,
  Award,
  ArrowRight,
  Smile,
  Zap,
  HelpCircle
} from 'lucide-react';

// Crate preview items data
const CRATE_PREVIEW_ITEMS = [
  {
    id: 'honey-chili',
    name: 'Honey Glazed Chili Crunch',
    tag: 'Fan Favorite • Mild Heat',
    tagColor: 'bg-coral-100 text-coral-700 border-coral-200',
    description: 'Slow-roasted Virginia jumbos tossed in wildflower clover honey, toasted sesame, and crushed Kashmiri red chili flakes. The ideal sweet-heat pairing.',
    flavorNotes: ['Wildflower Honey', 'Smoked Chili', 'Toasted Sesame'],
    image: '/manus-storage/async-images/L92GRtRqWC7wBNfLfpUya9/image-3.webp',
    fallbackImg: 'https://images.unsplash.com/photo-1543168256-418811576931?auto=format&fit=crop&w=800&q=80',
    calories: '160 kcal / oz',
    badge: 'Seasonal Batch'
  },
  {
    id: 'praline-crunch',
    name: 'Bourbon Smoked Maple Praline',
    tag: 'Chef Series • Decadent',
    tagColor: 'bg-sunshine-100 text-sunshine-900 border-sunshine-300',
    description: 'Caramelized Vermont maple sugar, aromatic barrel-aged bourbon essence, and flaky Maldon sea salt over double-roasted Spanish peanuts.',
    flavorNotes: ['Vermont Maple', 'Aged Bourbon', 'Flaky Sea Salt'],
    image: '/manus-storage/async-images/L92GRtRqWC7wBNfLfpUya9/image-4.webp',
    fallbackImg: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=80',
    calories: '170 kcal / oz',
    badge: 'Gold Medal Winner'
  },
  {
    id: 'dark-choco',
    name: 'Midnight Dark Chocolate & Sea Salt',
    tag: 'Sweet Tooth • 72% Cacao',
    tagColor: 'bg-sand-200 text-sand-900 border-sand-300',
    description: 'Hand-dipped in single-origin Ecuadorian dark chocolate with micro-crystal sea salt crusted jumbo runner peanuts. Velvety, crunchy bliss.',
    flavorNotes: ['72% Single Origin Cocoa', 'Fleur de Sel', 'Roasted Crunch'],
    image: '/manus-storage/async-images/L92GRtRqWC7wBNfLfpUya9/image-5.webp',
    fallbackImg: 'https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=800&q=80',
    calories: '180 kcal / oz',
    badge: 'Subscribers Pick'
  },
  {
    id: 'rosemary-garlic',
    name: 'Roasted Rosemary Truffle Peanuts',
    tag: 'Savory & Herbed',
    tagColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    description: 'Crisp hand-picked rosemary needles, cold-pressed olive oil, roasted black garlic, and white truffle sea salt. Sophisticated bar-snack luxury.',
    flavorNotes: ['Fresh Rosemary', 'White Truffle', 'Black Garlic'],
    image: '/home/ubuntu/upload/search_images/Vynvw9GPxKSY.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1543168256-418811576931?auto=format&fit=crop&w=800&q=80',
    calories: '165 kcal / oz',
    badge: 'Artisanal Blend'
  }
];

// Subscription pricing tiers
const PRICING_TIERS = [
  {
    id: 'snacker',
    name: 'The Snacker',
    subtitle: 'Perfect for solo snackers & desk munchies',
    monthlyPrice: 19,
    annualMonthlyPrice: 15, // 21% off
    itemsCount: '3 Curated Gourmet Pouches',
    features: [
      '3 distinct fresh-roasted 5oz pouches',
      'Curated monthly rotation',
      'Detailed flavor tasting cards',
      'Free standard shipping',
      'Cancel, pause or skip anytime'
    ],
    popular: false,
    ctaText: 'Get The Snacker',
    badge: 'Great Starter'
  },
  {
    id: 'fanatic',
    name: 'The Nut Fanatic',
    subtitle: 'Our signature box with maximum flavor variety',
    monthlyPrice: 32,
    annualMonthlyPrice: 25, // 22% off
    itemsCount: '5 Pouches + 1 Seasonal Artisanal Jar',
    features: [
      '5 distinct gourmet 5oz pouches',
      '1 exclusive seasonal peanut butter or glaze jar',
      'Early access to limited small-batch drops',
      'Flavor tasting notes & drink pairing guide',
      'Free priority climate-controlled shipping',
      'Surprise members-only sticker in every box'
    ],
    popular: true,
    ctaText: 'Subscribe & Save',
    badge: 'Most Popular'
  },
  {
    id: 'mega',
    name: 'The Mega Crate',
    subtitle: 'For snack obsessed families, offices & gifting',
    monthlyPrice: 54,
    annualMonthlyPrice: 43, // 20% off
    itemsCount: '8 Pouches + 2 Artisanal Jars + Swag',
    features: [
      '8 large handcrafted gourmet pouches',
      '2 full-size specialty nut butter jars',
      'Exclusive PeanutCrate collector enamel pin',
      '10% storewide perk on bonus standalone orders',
      'Free VIP express shipping',
      'Dedicated snack concierge support'
    ],
    popular: false,
    ctaText: 'Claim The Mega Crate',
    badge: 'Best Value'
  }
];

export default function App() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [activeCarouselIndex, setActiveCarouselIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedPlanModal, setSelectedPlanModal] = useState<string | null>(null);
  const [checkoutStep, setCheckoutStep] = useState<'form' | 'success'>('form');
  const [subscriberEmail, setSubscriberEmail] = useState('');
  const [subscriberName, setSubscriberName] = useState('');
  const [selectedDietary, setSelectedDietary] = useState<string[]>(['No Dietary Restrictions']);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Auto rotate carousel gently every 6 seconds if modal is not open
  useEffect(() => {
    if (selectedPlanModal) return;
    const timer = setInterval(() => {
      setActiveCarouselIndex((prev) => (prev + 1) % CRATE_PREVIEW_ITEMS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [selectedPlanModal]);

  const handleNextSlide = () => {
    setActiveCarouselIndex((prev) => (prev + 1) % CRATE_PREVIEW_ITEMS.length);
  };

  const handlePrevSlide = () => {
    setActiveCarouselIndex((prev) => (prev - 1 + CRATE_PREVIEW_ITEMS.length) % CRATE_PREVIEW_ITEMS.length);
  };

  const handleSubscribeClick = (tierId: string) => {
    setSelectedPlanModal(tierId);
    setCheckoutStep('form');
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subscriberEmail) return;
    setCheckoutStep('success');
  };

  const activeModalTier = PRICING_TIERS.find(t => t.id === selectedPlanModal);

  return (
    <div className="min-h-screen flex flex-col bg-sand-50 text-sand-900 selection:bg-sunshine-300">
      
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-sunshine-400 via-coral-500 to-sunshine-400 text-sand-900 py-2 px-4 text-center text-sm font-semibold tracking-wide flex items-center justify-center gap-2 shadow-sm">
        <Sparkles className="w-4 h-4 text-sand-900 animate-spin" style={{ animationDuration: '4s' }} />
        <span>First Box Special: Get a FREE limited-edition Maple Pecan Glaze Jar with any subscription!</span>
        <span className="hidden md:inline bg-sand-900 text-sunshine-200 text-xs px-2 py-0.5 rounded-full font-bold ml-1">CODE: CRUNCHY20</span>
      </div>

      {/* Main Cheerful Sticky Navigation */}
      <header className="sticky top-0 z-40 bg-sand-50/95 backdrop-blur-md border-b border-sand-200 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl bg-sunshine-400 p-1.5 flex items-center justify-center shadow-peanut group-hover:rotate-6 transition-transform">
              <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-sm">
                <path d="M26 12 C18 12 14 20 18 28 C20 32 19 33 17 37 C13 45 17 52 26 52 C35 52 39 45 35 37 C33 33 34 32 36 28 C40 20 36 12 26 12 Z" fill="#FF6B4A" stroke="#3D2817" strokeWidth="3" strokeLinejoin="round"/>
                <circle cx="23" cy="22" r="2.5" fill="#3D2817"/>
                <circle cx="29" cy="22" r="2.5" fill="#3D2817"/>
                <path d="M22 28 Q26 33 30 28" stroke="#3D2817" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                <circle cx="20" cy="25" r="1.5" fill="#F0B429"/>
                <circle cx="32" cy="25" r="1.5" fill="#F0B429"/>
              </svg>
            </div>
            <div>
              <div className="font-display font-bold text-2xl tracking-tight text-sand-900 flex items-center gap-1">
                Peanut<span className="text-coral-500">Crate</span>
                <span className="inline-block w-2 h-2 rounded-full bg-sunshine-500"></span>
              </div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-sand-600">Fresh Monthly Crunch</p>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 font-semibold text-sand-800">
            <a href="#how-it-works" className="hover:text-coral-500 transition-colors">How It Works</a>
            <a href="#crate-preview" className="hover:text-coral-500 transition-colors">Inside The Box</a>
            <a href="#pricing" className="hover:text-coral-500 transition-colors flex items-center gap-1.5">
              <span>Plans & Pricing</span>
              <span className="bg-coral-100 text-coral-600 text-xs px-2 py-0.5 rounded-full font-bold">Save 20%</span>
            </a>
            <a href="#faq" className="hover:text-coral-500 transition-colors">FAQ</a>
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="#pricing"
              className="bg-coral-500 hover:bg-coral-600 text-white font-bold px-6 py-3 rounded-full shadow-coral-glow transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
            >
              <span>Subscribe Now</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile hamburger button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-sand-800 hover:bg-sand-200 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-sand-50 border-b border-sand-200 px-6 py-6 space-y-4 animate-fadeIn">
            <a 
              href="#how-it-works" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-bold text-sand-800 hover:text-coral-500"
            >
              How It Works
            </a>
            <a 
              href="#crate-preview" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-bold text-sand-800 hover:text-coral-500"
            >
              Inside The Box
            </a>
            <a 
              href="#pricing" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-bold text-sand-800 hover:text-coral-500"
            >
              Plans & Pricing
            </a>
            <a 
              href="#faq" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-lg font-bold text-sand-800 hover:text-coral-500"
            >
              FAQ & Guarantees
            </a>
            <a 
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center bg-coral-500 text-white font-bold py-3 rounded-xl shadow-md"
            >
              Get Your PeanutCrate
            </a>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-10 pb-20 lg:pt-16 lg:pb-28 bg-gradient-to-b from-sand-50 via-sunshine-50/30 to-sand-50">
        
        {/* Playful Floating Background Shapes */}
        <div className="absolute top-12 left-10 w-24 h-24 rounded-full bg-sunshine-300/40 blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-44 h-44 rounded-full bg-coral-300/30 blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/3 w-32 h-32 rounded-full bg-sand-200/50 blur-xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              {/* Warm badge */}
              <div className="inline-flex items-center gap-2 bg-sunshine-100 border border-sunshine-300/70 text-sand-900 px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-coral-500 animate-ping"></span>
                <span>Small-Batch Virginia Jumbos & Artisanal Flavors</span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-sand-900 leading-[1.12]">
                Gourmet Peanuts & Nut Treats,{' '}
                <span className="relative inline-block text-coral-500 underline decoration-sunshine-400 decoration-wavy decoration-4">
                  Delivered Fresh
                </span>{' '}
                Every Single Month.
              </h1>

              <p className="text-lg sm:text-xl text-sand-700 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Tired of stale, boring grocery store nuts? <strong>PeanutCrate</strong> delivers hand-crafted, chef-inspired small-batch peanut roasts, sweet-savory glazes, and limited-edition jars directly to your doorstep.
              </p>

              {/* Conversion CTA Group */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a 
                  href="#pricing"
                  className="w-full sm:w-auto text-center bg-coral-500 hover:bg-coral-600 text-white font-extrabold text-lg px-8 py-4 rounded-2xl shadow-coral-glow transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-3 group"
                >
                  <span>Build Your First Crate</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>

                <a 
                  href="#crate-preview"
                  className="w-full sm:w-auto text-center bg-sand-100 hover:bg-sand-200 border-2 border-sand-300/80 text-sand-900 font-bold text-lg px-7 py-4 rounded-2xl transition-all flex items-center justify-center gap-2"
                >
                  <span>Explore What's Inside</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>

              {/* Trust Badges Bar */}
              <div className="pt-4 border-t border-sand-200/80 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-left">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-sunshine-100 flex items-center justify-center text-sunshine-800 shrink-0">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-sand-900">Free Shipping</p>
                    <p className="text-[11px] text-sand-600">Always included</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-coral-100 flex items-center justify-center text-coral-600 shrink-0">
                    <RotateCcw className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-sand-900">Cancel Anytime</p>
                    <p className="text-[11px] text-sand-600">Zero contracts</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-sunshine-200 flex items-center justify-center text-sand-900 shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-sand-900">100% Fresh</p>
                    <p className="text-[11px] text-sand-600">Crunch guarantee</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Hero Visual Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                
                {/* Visual decorative backdrop */}
                <div className="absolute inset-0 bg-gradient-to-tr from-sunshine-300 via-coral-200 to-sand-200 rounded-3xl transform rotate-2 scale-105 opacity-60"></div>
                
                {/* Main Hero Card Container */}
                <div className="relative bg-white p-4 sm:p-5 rounded-3xl shadow-peanut border border-sand-200 overflow-hidden">
                  <div className="relative rounded-2xl overflow-hidden bg-sand-100 aspect-[4/3] group">
                    <img 
                      src="/manus-storage/async-images/L92GRtRqWC7wBNfLfpUya9/image-2.webp"
                      alt="PeanutCrate Unboxing Experience"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        // Fallback to high quality snack box image if generating placeholder
                        const target = e.target as HTMLImageElement;
                        target.src = '/home/ubuntu/upload/search_images/0J4w4zXmYXk5.jpg';
                      }}
                    />
                    <div className="absolute top-3 left-3 bg-sunshine-400 text-sand-900 font-extrabold text-xs px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>OCTOBER AUTUMN CRATE</span>
                    </div>
                  </div>

                  {/* Card bottom details */}
                  <div className="pt-4 pb-2 px-2 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-sunshine-500 mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-sunshine-400 text-sunshine-400" />
                        ))}
                        <span className="text-xs font-bold text-sand-700 ml-1">4.9/5 (1,840+ Subscribers)</span>
                      </div>
                      <p className="font-display font-bold text-sand-900 text-base">"Hands down the best snack box we've ever tried!"</p>
                    </div>
                    <span className="shrink-0 bg-coral-100 text-coral-600 font-extrabold text-xs px-2.5 py-1 rounded-lg">
                      Fresh Batch
                    </span>
                  </div>

                </div>

                {/* Floating pill badge */}
                <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white border-2 border-sunshine-400 px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-3 animate-float">
                  <div className="w-10 h-10 rounded-xl bg-sunshine-100 flex items-center justify-center text-coral-500 font-bold text-xl">
                    🥜
                  </div>
                  <div>
                    <p className="text-xs font-bold text-sand-900">Virginia Jumbo Pods</p>
                    <p className="text-[11px] text-coral-600 font-semibold">Slow Double-Roasted</p>
                  </div>
                </div>

                {/* Floating right review snippet */}
                <div className="absolute -top-4 -right-4 bg-sand-900 text-white px-3.5 py-2 rounded-xl shadow-lg text-xs font-bold flex items-center gap-2">
                  <Flame className="w-4 h-4 text-sunshine-400 fill-sunshine-400" />
                  <span>Ships within 24 Hours</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* HOW IT WORKS 3-STEP GRID */}
      <section id="how-it-works" className="py-20 bg-sand-100 border-y border-sand-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="bg-coral-100 text-coral-600 text-xs font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full border border-coral-200">
              Simple & Flexible
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-sand-900">
              How PeanutCrate Works in 3 Easy Steps
            </h2>
            <p className="text-sand-700 text-base sm:text-lg">
              No long commitments. No grocery store disappointment. Just pure, crispy artisanal nut happiness every single month.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            
            {/* Step 1 */}
            <div className="bg-white rounded-3xl p-8 shadow-peanut border border-sand-200/80 relative flex flex-col justify-between shadow-card-hover">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-sunshine-100 border-2 border-sunshine-300 text-sunshine-700 flex items-center justify-center font-display font-black text-2xl shadow-sm">
                  1
                </div>
                <h3 className="font-display font-bold text-2xl text-sand-900">
                  Pick Your Crate Tier
                </h3>
                <p className="text-sand-600 leading-relaxed text-sm sm:text-base">
                  Choose from <strong>The Snacker</strong>, <strong>The Fanatic</strong>, or <strong>The Mega Crate</strong>. Tell us your preference—sweet, spicy, savory, or an adventurous mix of everything!
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-sand-100 flex items-center gap-2 text-xs font-bold text-coral-500">
                <Smile className="w-4 h-4" />
                <span>Customize flavors anytime online</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-3xl p-8 shadow-peanut border-2 border-sunshine-300 relative flex flex-col justify-between shadow-card-hover">
              <div className="absolute -top-3 right-8 bg-sunshine-400 text-sand-900 font-extrabold text-[11px] uppercase tracking-wider px-3 py-0.5 rounded-full shadow-sm">
                Small-Batch Roast
              </div>
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-coral-100 border-2 border-coral-300 text-coral-600 flex items-center justify-center font-display font-black text-2xl shadow-sm">
                  2
                </div>
                <h3 className="font-display font-bold text-2xl text-sand-900">
                  We Roast & Pack Fresh
                </h3>
                <p className="text-sand-600 leading-relaxed text-sm sm:text-base">
                  Our master roasters double-roast Virginia jumbo peanuts in micro-batches right before shipping. Sealed inside eco-friendly freshness pouches to preserve peak crunch.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-sand-100 flex items-center gap-2 text-xs font-bold text-sunshine-700">
                <Award className="w-4 h-4" />
                <span>Zero artificial preservatives or trans fats</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-3xl p-8 shadow-peanut border border-sand-200/80 relative flex flex-col justify-between shadow-card-hover">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-sand-200 border-2 border-sand-300 text-sand-800 flex items-center justify-center font-display font-black text-2xl shadow-sm">
                  3
                </div>
                <h3 className="font-display font-bold text-2xl text-sand-900">
                  Unbox, Crunch & Savor
                </h3>
                <p className="text-sand-600 leading-relaxed text-sm sm:text-base">
                  Arrives at your door packed with pairing cards, brewer recommendations, and surprise snacks. Pause, swap, or cancel anytime with one click in your dashboard.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-sand-100 flex items-center gap-2 text-xs font-bold text-sand-700">
                <Truck className="w-4 h-4 text-sunshine-600" />
                <span>Climate-controlled doorstep delivery</span>
              </div>
            </div>

          </div>

          {/* Quick CTA below how it works */}
          <div className="mt-12 text-center">
            <a 
              href="#pricing"
              className="inline-flex items-center gap-2 font-bold text-coral-600 hover:text-coral-700 text-base group"
            >
              <span>Ready to start crunching? Compare our three subscription tiers</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

        </div>
      </section>

      {/* BOX PREVIEW CAROUSEL */}
      <section id="crate-preview" className="py-20 bg-sand-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="bg-sunshine-200 text-sand-900 text-xs font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full border border-sunshine-300">
                Sneak Peek Inside
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-sand-900">
                Curated Flavors You'll Experience
              </h2>
              <p className="text-sand-700 text-base">
                Every month features a rotating seasonal menu. Here are just a few subscriber-favorite artisanal creations from recent crates.
              </p>
            </div>

            {/* Carousel navigation controls */}
            <div className="flex items-center gap-3">
              <button 
                onClick={handlePrevSlide}
                className="w-12 h-12 rounded-full bg-white border-2 border-sand-200 hover:border-sunshine-400 text-sand-800 flex items-center justify-center shadow-sm hover:bg-sunshine-50 transition-all active:scale-95"
                aria-label="Previous flavor"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={handleNextSlide}
                className="w-12 h-12 rounded-full bg-coral-500 hover:bg-coral-600 text-white flex items-center justify-center shadow-coral-glow transition-all active:scale-95"
                aria-label="Next flavor"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Featured Showcase Slide */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-sand-200 shadow-peanut transition-all">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Product Visual */}
              <div className="lg:col-span-6 relative">
                <div className="rounded-2xl overflow-hidden bg-sand-100 aspect-square max-h-[440px] w-full border border-sand-200 shadow-sm relative group">
                  <img 
                    src={CRATE_PREVIEW_ITEMS[activeCarouselIndex].image}
                    alt={CRATE_PREVIEW_ITEMS[activeCarouselIndex].name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = CRATE_PREVIEW_ITEMS[activeCarouselIndex].fallbackImg;
                    }}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-sand-900 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                      {CRATE_PREVIEW_ITEMS[activeCarouselIndex].badge}
                    </span>
                  </div>
                </div>
              </div>

              {/* Product Details */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className={`inline-block text-xs font-extrabold px-3 py-1 rounded-full border mb-3 ${CRATE_PREVIEW_ITEMS[activeCarouselIndex].tagColor}`}>
                    {CRATE_PREVIEW_ITEMS[activeCarouselIndex].tag}
                  </span>
                  <h3 className="font-display font-bold text-3xl sm:text-4xl text-sand-900">
                    {CRATE_PREVIEW_ITEMS[activeCarouselIndex].name}
                  </h3>
                </div>

                <p className="text-sand-700 text-base sm:text-lg leading-relaxed">
                  {CRATE_PREVIEW_ITEMS[activeCarouselIndex].description}
                </p>

                {/* Flavor Profile Tags */}
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-sand-500 mb-2.5">
                    Flavor Notes & Ingredients:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {CRATE_PREVIEW_ITEMS[activeCarouselIndex].flavorNotes.map((note, idx) => (
                      <span key={idx} className="bg-sand-100 border border-sand-300 text-sand-800 text-sm font-semibold px-3 py-1 rounded-lg">
                        ✨ {note}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Nutrition detail */}
                <div className="pt-2 flex items-center gap-4 text-xs font-bold text-sand-600">
                  <span className="flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-sunshine-600" />
                    {CRATE_PREVIEW_ITEMS[activeCarouselIndex].calories}
                  </span>
                  <span>•</span>
                  <span>Non-GMO Verified</span>
                  <span>•</span>
                  <span>Gluten-Free Ingredients</span>
                </div>

                {/* Action button */}
                <div className="pt-4 flex items-center gap-4">
                  <a 
                    href="#pricing"
                    className="bg-coral-500 hover:bg-coral-600 text-white font-bold px-7 py-3.5 rounded-xl shadow-coral-glow transition-all flex items-center gap-2"
                  >
                    <span>Taste This In Your Next Crate</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

              </div>

            </div>

            {/* Carousel Dot Indicators */}
            <div className="mt-8 pt-6 border-t border-sand-100 flex items-center justify-center gap-2.5">
              {CRATE_PREVIEW_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setActiveCarouselIndex(idx)}
                  className={`h-3 rounded-full transition-all ${
                    idx === activeCarouselIndex 
                      ? 'w-10 bg-coral-500' 
                      : 'w-3 bg-sand-300 hover:bg-sand-400'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>

          {/* Crate unboxing perks strip */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-sand-100 rounded-2xl p-4 border border-sand-200">
              <p className="font-display font-bold text-2xl text-coral-600">100%</p>
              <p className="text-xs font-semibold text-sand-700">Virginia Peanuts</p>
            </div>
            <div className="bg-sand-100 rounded-2xl p-4 border border-sand-200">
              <p className="font-display font-bold text-2xl text-sunshine-700">0 Days</p>
              <p className="text-xs font-semibold text-sand-700">Sitting on Shelf</p>
            </div>
            <div className="bg-sand-100 rounded-2xl p-4 border border-sand-200">
              <p className="font-display font-bold text-2xl text-coral-600">Recyclable</p>
              <p className="text-xs font-semibold text-sand-700">Eco-Friendly Crates</p>
            </div>
            <div className="bg-sand-100 rounded-2xl p-4 border border-sand-200">
              <p className="font-display font-bold text-2xl text-sunshine-700">4.9 ★</p>
              <p className="text-xs font-semibold text-sand-700">Customer Score</p>
            </div>
          </div>

        </div>
      </section>

      {/* PRICING TIERS WITH MONTHLY / ANNUAL TOGGLE */}
      <section id="pricing" className="py-20 bg-gradient-to-b from-sand-100 via-sand-50 to-sand-100 border-t border-sand-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="bg-coral-100 text-coral-600 text-xs font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full border border-coral-200">
              Transparent Pricing
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-sand-900 tracking-tight">
              Choose Your Peanut Subscription Tier
            </h2>
            <p className="text-sand-700 text-base sm:text-lg">
              Enjoy fresh artisanal crunch monthly. No surprises, no hidden fees. Switch plans, pause for vacation, or cancel in a click.
            </p>

            {/* MONTHLY / ANNUAL BILLING TOGGLE */}
            <div className="pt-4 flex items-center justify-center">
              <div className="bg-sand-200/80 p-1.5 rounded-2xl inline-flex items-center border border-sand-300 shadow-inner">
                <button
                  type="button"
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${
                    billingCycle === 'monthly'
                      ? 'bg-white text-sand-900 shadow-sm'
                      : 'text-sand-700 hover:text-sand-900'
                  }`}
                >
                  Monthly Billing
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle('annual')}
                  className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${
                    billingCycle === 'annual'
                      ? 'bg-coral-500 text-white shadow-coral-glow'
                      : 'text-sand-700 hover:text-sand-900'
                  }`}
                >
                  <span>Annual Plan</span>
                  <span className={`text-[11px] font-black uppercase px-2 py-0.5 rounded-full ${
                    billingCycle === 'annual' 
                      ? 'bg-white text-coral-600' 
                      : 'bg-sunshine-300 text-sand-900'
                  }`}>
                    Save 20%
                  </span>
                </button>
              </div>
            </div>

            {billingCycle === 'annual' && (
              <p className="text-xs font-semibold text-coral-600 animate-fadeIn">
                🎉 Annual subscriptions get 2 months free + exclusive collector welcome pack!
              </p>
            )}

          </div>

          {/* 3 Pricing Tier Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-4">
            
            {PRICING_TIERS.map((tier) => {
              const currentPrice = billingCycle === 'annual' ? tier.annualMonthlyPrice : tier.monthlyPrice;
              const savings = tier.monthlyPrice - tier.annualMonthlyPrice;

              return (
                <div 
                  key={tier.id}
                  className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                    tier.popular 
                      ? 'bg-white border-2 border-coral-500 shadow-xl ring-4 ring-coral-100 transform lg:-translate-y-2' 
                      : 'bg-white border border-sand-200 shadow-peanut hover:border-sunshine-400'
                  }`}
                >
                  
                  {/* Popular Ribbon */}
                  {tier.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-coral-500 text-white font-extrabold text-xs uppercase tracking-wider px-4 py-1.5 rounded-full shadow-coral-glow flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{tier.badge}</span>
                    </div>
                  )}

                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display font-bold text-2xl text-sand-900">
                        {tier.name}
                      </h3>
                      {!tier.popular && (
                        <span className="text-xs font-bold bg-sand-100 text-sand-700 px-2.5 py-1 rounded-full">
                          {tier.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-sand-600 mb-6">
                      {tier.subtitle}
                    </p>

                    {/* Price display */}
                    <div className="mb-6 p-4 rounded-2xl bg-sand-50 border border-sand-200/70">
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl sm:text-5xl font-display font-extrabold text-sand-900">
                          ${currentPrice}
                        </span>
                        <span className="text-sand-600 font-semibold text-sm">
                          / month
                        </span>
                      </div>
                      
                      {billingCycle === 'annual' ? (
                        <div className="mt-1 flex items-center justify-between text-xs">
                          <span className="text-coral-600 font-bold">Billed annually (${currentPrice * 12}/yr)</span>
                          <span className="bg-coral-100 text-coral-700 px-2 py-0.5 rounded font-bold">Save ${savings * 12}/yr</span>
                        </div>
                      ) : (
                        <p className="mt-1 text-xs text-sand-500">
                          Billed monthly. Pause or cancel anytime.
                        </p>
                      )}
                    </div>

                    {/* Contents summary */}
                    <div className="mb-6 bg-sunshine-50 border border-sunshine-200 p-3 rounded-xl flex items-center gap-2.5">
                      <Package className="w-5 h-5 text-sunshine-700 shrink-0" />
                      <span className="text-xs font-bold text-sand-900">{tier.itemsCount}</span>
                    </div>

                    {/* Feature check list */}
                    <ul className="space-y-3 mb-8">
                      {tier.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-sand-800">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            tier.popular ? 'bg-coral-100 text-coral-600' : 'bg-sunshine-100 text-sunshine-800'
                          }`}>
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Subscription Button */}
                  <div>
                    <button
                      type="button"
                      onClick={() => handleSubscribeClick(tier.id)}
                      className={`w-full py-4 rounded-2xl font-extrabold text-base transition-all transform active:scale-98 flex items-center justify-center gap-2 ${
                        tier.popular
                          ? 'bg-coral-500 hover:bg-coral-600 text-white shadow-coral-glow hover:-translate-y-0.5'
                          : 'bg-sunshine-400 hover:bg-sunshine-500 text-sand-900 shadow-peanut hover:-translate-y-0.5'
                      }`}
                    >
                      <span>{tier.ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <p className="text-[11px] text-center text-sand-500 mt-2">
                      Includes 100% Freshness Guarantee
                    </p>
                  </div>

                </div>
              );
            })}

          </div>

          {/* Corporate / Custom Gifting Callout */}
          <div className="mt-12 bg-white rounded-2xl p-6 sm:p-8 border border-sand-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-coral-100 flex items-center justify-center text-coral-600 shrink-0">
                <Gift className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-sand-900">Looking for Office or Client Gifting?</h4>
                <p className="text-sm text-sand-600">We offer custom branded crates, volume discounts for teams of 10+, and dietary options.</p>
              </div>
            </div>
            <button 
              onClick={() => handleSubscribeClick('mega')}
              className="whitespace-nowrap px-6 py-2.5 rounded-xl border-2 border-sand-300 hover:border-coral-500 text-sand-800 hover:text-coral-600 font-bold text-sm transition-colors"
            >
              Contact Corporate Gifting
            </button>
          </div>

        </div>
      </section>

      {/* REVIEWS & COMMUNITY PROOF */}
      <section className="py-20 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="bg-sunshine-100 text-sunshine-800 text-xs font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full border border-sunshine-300">
              Subscriber Stories
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-sand-900">
              Loved by 12,000+ Nut Lovers
            </h2>
            <p className="text-sand-700 text-base">
              See why foodies and snack lovers eagerly await delivery day every month.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white p-7 rounded-3xl border border-sand-200 shadow-peanut flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex text-sunshine-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-sunshine-400" />
                  ))}
                </div>
                <p className="text-sand-800 text-base leading-relaxed italic">
                  "The Honey Glazed Chili Crunch is officially an addiction in our house. My partner and I fight over the last handful every delivery."
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-sand-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-coral-100 text-coral-600 font-bold flex items-center justify-center text-sm">
                  MD
                </div>
                <div>
                  <p className="font-bold text-sm text-sand-900">Maya D.</p>
                  <p className="text-xs text-sand-500">Fanatic Tier • Subscriber for 9 months</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-7 rounded-3xl border-2 border-sunshine-300 shadow-peanut flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex text-sunshine-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-sunshine-400" />
                  ))}
                </div>
                <p className="text-sand-800 text-base leading-relaxed italic">
                  "I was skeptical about a subscription box just for peanuts, but the quality of these Virginia jumbos is lightyears ahead of anything at the supermarket."
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-sand-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-sunshine-200 text-sand-900 font-bold flex items-center justify-center text-sm">
                  CK
                </div>
                <div>
                  <p className="font-bold text-sm text-sand-900">Chris K.</p>
                  <p className="text-xs text-sand-500">Snacker Tier • Subscriber for 14 months</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-7 rounded-3xl border border-sand-200 shadow-peanut flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex text-sunshine-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-sunshine-400" />
                  ))}
                </div>
                <p className="text-sand-800 text-base leading-relaxed italic">
                  "The bourbon maple praline cluster is world-class. Also love that unboxing feels like a festive gift to myself every month!"
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-sand-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-coral-200 text-coral-800 font-bold flex items-center justify-center text-sm">
                  SL
                </div>
                <div>
                  <p className="font-bold text-sm text-sand-900">Sarah L.</p>
                  <p className="text-xs text-sand-500">Mega Crate • Subscriber for 6 months</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 bg-sand-100 border-t border-sand-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12 space-y-2">
            <span className="bg-coral-100 text-coral-600 text-xs font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full border border-coral-200">
              Got Questions?
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-sand-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'When does my PeanutCrate ship?',
                a: 'All subscription crates ship during the first week of every month. Your first crate ships within 24 to 48 hours of joining, so you never have to wait long for your first crunch!'
              },
              {
                q: 'Can I pause, skip, or cancel my subscription?',
                a: 'Yes, completely hassle-free! You can pause for vacation, skip an upcoming month, or cancel anytime directly from your customer account dashboard with a single click.'
              },
              {
                q: 'What if I have allergies or dietary restrictions?',
                a: 'While all our facilities handle peanuts and tree nuts, we clearly label all ingredients on every pouch. Most of our glazes are naturally gluten-free and dairy-free.'
              },
              {
                q: 'What is your 100% Freshness Guarantee?',
                a: 'If any pouch in your crate arrives stale or broken, just snap a quick photo and email our friendly support team. We will immediately reship a fresh replacement or refund that item—no questions asked.'
              },
              {
                q: 'Is shipping really free?',
                a: 'Yes! Standard climate-controlled shipping within the continental United States is 100% free on all subscription tiers.'
              }
            ].map((faq, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl border border-sand-200 overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between font-bold text-sand-900 hover:text-coral-600 transition-colors"
                >
                  <span className="text-base sm:text-lg">{faq.q}</span>
                  <ChevronRight className={`w-5 h-5 text-sand-400 transition-transform ${activeFaq === index ? 'rotate-90 text-coral-500' : ''}`} />
                </button>
                {activeFaq === index && (
                  <div className="px-6 pb-5 text-sm sm:text-base text-sand-600 leading-relaxed border-t border-sand-50 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FINAL HIGH-CONVERSION CTA CALLOUT */}
      <section className="py-20 bg-gradient-to-r from-sunshine-400 via-coral-500 to-sunshine-400 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sand-900 relative z-10 space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-sand-900 text-sunshine-300 mx-auto flex items-center justify-center shadow-lg font-bold text-3xl">
            🥜
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-sand-900">
            Join the Crunch Club Today & Save 20%
          </h2>
          <p className="text-lg sm:text-xl font-medium max-w-2xl mx-auto text-sand-900/90 leading-relaxed">
            Elevate your snack game with small-batch Virginia peanuts roasted fresh to order. Free shipping, zero risk, cancel anytime.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#pricing"
              className="w-full sm:w-auto bg-sand-900 hover:bg-black text-sunshine-300 font-extrabold text-lg px-8 py-4 rounded-2xl shadow-xl transition-all transform hover:-translate-y-1"
            >
              Get Your PeanutCrate Now
            </a>
          </div>
          <p className="text-xs font-bold text-sand-900/80">
            🔒 Safe Checkout • 100% Satisfaction Guarantee • No Commitment
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-sand-900 text-sand-200 py-16 border-t border-sand-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            
            {/* Col 1 Brand */}
            <div className="space-y-4 md:col-span-1">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-sunshine-400 p-1 flex items-center justify-center">
                  <span className="text-lg font-black text-sand-900">🥜</span>
                </div>
                <span className="font-display font-bold text-xl text-white">PeanutCrate</span>
              </div>
              <p className="text-sm text-sand-400 leading-relaxed">
                The premier monthly subscription box dedicated to artisanal small-batch peanuts, glazes, and handcrafted nut delicacies.
              </p>
              <div className="text-xs text-sand-500">
                © {new Date().getFullYear()} PeanutCrate Inc. All rights reserved.
              </div>
            </div>

            {/* Col 2 Quick links */}
            <div>
              <p className="font-display font-bold text-white mb-4 text-sm uppercase tracking-wider">Explore</p>
              <ul className="space-y-2.5 text-sm text-sand-400">
                <li><a href="#how-it-works" className="hover:text-sunshine-300 transition-colors">How It Works</a></li>
                <li><a href="#crate-preview" className="hover:text-sunshine-300 transition-colors">Inside The Box</a></li>
                <li><a href="#pricing" className="hover:text-sunshine-300 transition-colors">Plans & Pricing</a></li>
                <li><a href="#faq" className="hover:text-sunshine-300 transition-colors">Subscriber FAQ</a></li>
              </ul>
            </div>

            {/* Col 3 Guarantee */}
            <div>
              <p className="font-display font-bold text-white mb-4 text-sm uppercase tracking-wider">Our Promise</p>
              <ul className="space-y-2.5 text-sm text-sand-400">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sunshine-400" />
                  <span>100% Recyclable Packaging</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sunshine-400" />
                  <span>Freshness Guarantee</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sunshine-400" />
                  <span>Ethically Sourced Crops</span>
                </li>
              </ul>
            </div>

            {/* Col 4 Newsletter */}
            <div>
              <p className="font-display font-bold text-white mb-2 text-sm uppercase tracking-wider">Peanut Post</p>
              <p className="text-xs text-sand-400 mb-4">Get secret seasonal recipes & 10% off your first box.</p>
              
              {newsletterSubscribed ? (
                <div className="bg-sunshine-400/20 border border-sunshine-400 text-sunshine-300 p-3 rounded-xl text-xs font-bold">
                  ✓ You're on the list! Check your inbox soon.
                </div>
              ) : (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newsletterEmail) setNewsletterSubscribed(true);
                  }}
                  className="space-y-2"
                >
                  <input 
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full bg-sand-800 border border-sand-700 text-white text-sm px-3.5 py-2.5 rounded-xl placeholder:text-sand-500 focus:outline-none focus:border-sunshine-400"
                  />
                  <button 
                    type="submit"
                    className="w-full bg-coral-500 hover:bg-coral-600 text-white font-bold text-xs py-2.5 rounded-xl transition-colors"
                  >
                    Get Secret Recipes
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </footer>

      {/* SUBSCRIPTION CHECKOUT MODAL */}
      {selectedPlanModal && activeModalTier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-sand-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-sand-200 relative max-h-[90vh] overflow-y-auto">
            
            {/* Close button */}
            <button
              onClick={() => setSelectedPlanModal(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-sand-100 hover:bg-sand-200 flex items-center justify-center text-sand-600 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {checkoutStep === 'form' ? (
              <div>
                <div className="text-center mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-coral-100 text-coral-600 mx-auto flex items-center justify-center font-bold text-xl mb-3">
                    🥜
                  </div>
                  <h3 className="font-display font-bold text-2xl text-sand-900">
                    Subscribe to {activeModalTier.name}
                  </h3>
                  <p className="text-sm text-sand-600">
                    Selected plan: <span className="font-bold text-coral-600">
                      ${billingCycle === 'annual' ? activeModalTier.annualMonthlyPrice : activeModalTier.monthlyPrice}/mo
                    </span> ({billingCycle === 'annual' ? 'Billed Annually' : 'Billed Monthly'})
                  </p>
                </div>

                <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-sand-700 uppercase tracking-wider mb-1">
                      Your Full Name
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="Jane Doe"
                      value={subscriberName}
                      onChange={(e) => setSubscriberName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-sand-300 text-sand-900 text-sm focus:border-coral-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-sand-700 uppercase tracking-wider mb-1">
                      Shipping Email
                    </label>
                    <input 
                      type="email" 
                      required
                      placeholder="jane@example.com"
                      value={subscriberEmail}
                      onChange={(e) => setSubscriberEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-sand-300 text-sand-900 text-sm focus:border-coral-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-sand-700 uppercase tracking-wider mb-1">
                      Dietary & Flavor Preference
                    </label>
                    <select 
                      className="w-full px-4 py-3 rounded-xl border border-sand-300 text-sand-900 text-sm bg-white focus:border-coral-500 focus:outline-none"
                      defaultValue="Balanced Adventurous Mix"
                    >
                      <option>Balanced Adventurous Mix (Sweet & Spicy)</option>
                      <option>Sweet & Honey Tooth Only</option>
                      <option>Savory, Herbed & Truffle Lovers</option>
                      <option>Extreme Heat & Chili Spices Only</option>
                    </select>
                  </div>

                  <div className="bg-sand-50 p-4 rounded-xl border border-sand-200 text-xs text-sand-600 space-y-1">
                    <div className="flex justify-between font-bold text-sand-900">
                      <span>First Crate:</span>
                      <span>Ships within 24 hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping:</span>
                      <span className="text-emerald-700 font-bold">FREE</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Money-back Guarantee:</span>
                      <span>30 Days</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-coral-500 hover:bg-coral-600 text-white font-extrabold text-base shadow-coral-glow transition-all"
                  >
                    Confirm & Start Subscription
                  </button>

                  <p className="text-[11px] text-center text-sand-500">
                    By subscribing you agree to regular recurring shipments. You can pause or cancel anytime.
                  </p>
                </form>
              </div>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full mx-auto flex items-center justify-center text-2xl shadow-inner">
                  🎉
                </div>
                <h3 className="font-display font-bold text-3xl text-sand-900">
                  Welcome to the Club!
                </h3>
                <p className="text-sand-700 text-base">
                  Thank you, <strong>{subscriberName || 'Crunch Fan'}</strong>! Your subscription for <strong>{activeModalTier.name}</strong> has been registered.
                </p>
                <div className="bg-sunshine-100 border border-sunshine-300 p-4 rounded-2xl text-left text-xs text-sand-900 space-y-1">
                  <p className="font-bold">Confirmation sent to: {subscriberEmail}</p>
                  <p>Your welcome gift jar and October artisanal crate are now being freshly packed by our Virginia roasters!</p>
                </div>
                <button
                  onClick={() => setSelectedPlanModal(null)}
                  className="w-full py-3.5 bg-sand-900 text-white font-bold rounded-xl hover:bg-black transition-colors"
                >
                  Back to PeanutCrate
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
