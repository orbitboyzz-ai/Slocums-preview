import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, MapPin, Clock, Users } from "lucide-react";
import { Link } from "wouter";

/**
 * Design Philosophy: Retro Americana Nostalgia
 * - Celebrates 80+ year heritage with vintage bowling alley aesthetics
 * - Warm color palette: burgundy, forest green, gold, cream
 * - Asymmetric layout with vintage design elements
 * - Nostalgic but fully modern and functional
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white border-b-4 border-accent shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">🎳</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-primary">Slocum's</h1>
                <p className="text-xs text-accent font-mono">Bowling at it's Best!</p>
              </div>
            </div>
            <nav className="hidden md:flex gap-8 items-center">
              <Link href="/" className="hover:text-primary transition">Home</Link>
              <Link href="/bowling" className="hover:text-primary transition">Bowling</Link>
              <Link href="/leagues" className="hover:text-primary transition">Leagues</Link>
              <Link href="/parties" className="hover:text-primary transition">Parties</Link>
              <Link href="/food" className="hover:text-primary transition">Food & Drinks</Link>
              <Link href="/reviews" className="hover:text-primary transition">Reviews</Link>
              <Link href="/contact" className="hover:text-primary transition">Contact</Link>
            </nav>
            <div className="flex gap-2">
              <a href="tel:6098820661" className="bg-primary text-white px-4 py-2 rounded hover:bg-opacity-90 transition flex items-center gap-2">
                <Phone size={18} />
                <span className="hidden sm:inline">Call</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/a9HFKlWssSebtiycmGcWBU/sandbox/D4fPnrvgor0Wa48vkcp9Jr-img-1_1771371637000_na1fn_aGVyby1iYW5uZXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvYTlIRktsV3NzU2VidGl5Y21HY1dCVS9zYW5kYm94L0Q0ZlBucnZnb3IwV2E0OHZrY3A5SnItaW1nLTFfMTc3MTM3MTYzNzAwMF9uYTFmbl9hR1Z5YnkxaVlXNXVaWEkucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=CrlLOfpkzWCquYBAx5ibKM9FUQahouHOgJ3eu9yMzmcEkssZEUDTFbOUllroXeuxi4dyOFq8Trl8TqJfyciQ~QcqVcf0ZWBqH7YCEILE3afAj7eyGCan~pXZ2yw-5xLBcuPLjeBEizPuyvZGDyzejR5ZAIXPOkP18mFYx4i4yw1LyNc13b7lbeRI5TUJdDt8wbc7ci8FWSGobl1Y4JWuz2sX~bvpBOYQM8pANr-YZqY10iZPLAHxml0Wk9JDgPxuQxD8pKoSptD8unKXc9IkfUu0DY8wUgGtEAEv13sJ-ZItaImTD0OtY16zm6Otevrguc05qJjws7mrk~RwCElSPA__')`,
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative h-full flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl animate-fadeInUp">
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg animate-fadeInDown">
                Family-Owned Bowling Since 1939
              </h2>
              <p className="text-xl text-white/90 mb-8 drop-shadow-md animate-fadeInUp" style={{animationDelay: '0.2s'}}>
                12 synthetic lanes, leagues, parties, and Sloc's Bar & Grille under one roof
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link href="/bowling">
                  <Button size="lg" className="bg-accent text-foreground hover:bg-opacity-90">
                    View Open Bowling Hours
                  </Button>
                </Link>
                <Link href="/parties">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20">
                    Book a Party
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="bg-primary text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6">
            <Link href="/bowling" className="group animate-slideInLeft" style={{animationDelay: '0s'}}>
              <Card className="bg-white/10 border-white/20 p-6 hover:bg-white/20 transition-all duration-300 cursor-pointer hover-lift">
                <Clock className="w-8 h-8 mb-3 text-accent transition-transform duration-300 group-hover:scale-110" />
                <h3 className="font-bold text-lg mb-2">Open Bowling</h3>
                <p className="text-sm text-white/80">Hours & Pricing</p>
              </Card>
            </Link>
            <Link href="/leagues" className="group animate-slideInLeft" style={{animationDelay: '0.1s'}}>
              <Card className="bg-white/10 border-white/20 p-6 hover:bg-white/20 transition-all duration-300 cursor-pointer hover-lift">
                <Users className="w-8 h-8 mb-3 text-accent transition-transform duration-300 group-hover:scale-110" />
                <h3 className="font-bold text-lg mb-2">Leagues</h3>
                <p className="text-sm text-white/80">Join or View Stats</p>
              </Card>
            </Link>
            <Link href="/parties" className="group animate-slideInRight" style={{animationDelay: '0.1s'}}>
              <Card className="bg-white/10 border-white/20 p-6 hover:bg-white/20 transition-all duration-300 cursor-pointer hover-lift">
                <Users className="w-8 h-8 mb-3 text-accent transition-transform duration-300 group-hover:scale-110" />
                <h3 className="font-bold text-lg mb-2">Parties & Events</h3>
                <p className="text-sm text-white/80">Birthday Packages</p>
              </Card>
            </Link>
            <Link href="/food" className="group animate-slideInRight" style={{animationDelay: '0s'}}>
              <Card className="bg-white/10 border-white/20 p-6 hover:bg-white/20 transition-all duration-300 cursor-pointer hover-lift">
                <MapPin className="w-8 h-8 mb-3 text-accent transition-transform duration-300 group-hover:scale-110" />
                <h3 className="font-bold text-lg mb-2">Sloc's Grille</h3>
                <p className="text-sm text-white/80">Food & Drinks</p>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-primary mb-6">Our Story</h2>
              <p className="text-lg text-foreground mb-4 leading-relaxed">
                Founded in 1939, Slocum's Bowling Center has been a beloved community institution for over 80 years. Passed down through three generations of the Slocum family, we've maintained our commitment to providing authentic, no-frills bowling in a warm and welcoming atmosphere.
              </p>
              <p className="text-lg text-foreground mb-4 leading-relaxed">
                With 12 Brunswick synthetic lanes, state-of-the-art equipment, and a full-service bar and grill, Slocum's is the perfect destination for leagues, open play, birthday parties, corporate events, and casual fun with friends and family.
              </p>
              <p className="text-lg text-foreground leading-relaxed">
                We're proud to serve the Ewing, New Jersey community and look forward to welcoming you to our lanes.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/a9HFKlWssSebtiycmGcWBU/sandbox/D4fPnrvgor0Wa48vkcp9Jr-img-4_1771371638000_na1fn_bGFuZXMtaW50ZXJpb3I.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvYTlIRktsV3NzU2VidGl5Y21HY1dCVS9zYW5kYm94L0Q0ZlBucnZnb3IwV2E0OHZrY3A5SnItaW1nLTRfMTc3MTM3MTYzODAwMF9uYWxmbl9iR0Z1WlhNdGFXNTBaWEpwYjNJLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=XAjbBLaWkTrH6YNd44iG66nIjJrxTl3EgmVjhJ1FMRudo4m9Q6GZ1rDze8Ec9qz7ztmuA6nXM1Eyc6-~wFk0i~7vL0dbHcdEy6OdjagAXf8Kh-ZquW8lY2uNwZW2Hs1zllXLVqzntTUhjAFsWEUQtGeXY65oq~vS8Kjn7Y5WvByhliZSjVzzr7xSDRi8hMX4O60Zwk2h1esrWU444ZCPJl9e2mqKc0BSS5oy~0VNMx2pT0q1svO6PD35H1BotYHfkeGQ83MCwrRdALv7tdKJ1sXS6yI9QuyUrsySrRNowViswVp82Tmd3Fq2VW8D4LiwnjyBoOW1zgtZuSt7uIUzAw__"
                alt="Slocum's Bowling Lanes"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Info */}
      <section className="py-16 bg-accent/10">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-primary mb-12 text-center">Why Choose Slocum's?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 border-2 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-4">80+ Years</h3>
              <p className="text-foreground">
                Three generations of family ownership and community dedication. A trusted institution in Ewing since 1939.
              </p>
            </Card>
            <Card className="p-8 border-2 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-4">Premium Lanes</h3>
              <p className="text-foreground">
                12 Brunswick synthetic lanes with A-2 automatic pinsetters and Steltronic automatic scoring. Perfect for leagues and casual play.
              </p>
            </Card>
            <Card className="p-8 border-2 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-4">Full Service</h3>
              <p className="text-foreground">
                Sloc's Bar & Grille serves great food and drinks. Perfect for parties, events, and a night out with friends.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Bowl?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Visit us at 1675 Pennington Road, Ewing, NJ 08618. Open seven days a week!
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="tel:6098820661" className="bg-accent text-foreground px-8 py-3 rounded font-bold hover:bg-opacity-90 transition">
              Call (609) 882-0661
            </a>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20">
                Get Directions
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Slocum's Bowling Center</h3>
              <p className="text-sm text-white/80">1675 Pennington Road</p>
              <p className="text-sm text-white/80">Ewing, NJ 08618</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <p className="text-sm text-white/80">Bowling: (609) 882-0661</p>
              <p className="text-sm text-white/80">Sloc's Grille: (609) 771-0026</p>
              <p className="text-sm text-white/80">Fax: (609) 771-0063</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Quick Links</h3>
              <ul className="text-sm text-white/80 space-y-2">
                <li><Link href="/bowling" className="hover:text-accent">Open Bowling</Link></li>
                <li><Link href="/leagues" className="hover:text-accent">Leagues</Link></li>
                <li><Link href="/parties" className="hover:text-accent">Parties</Link></li>
                <li><Link href="/food" className="hover:text-accent">Food & Drinks</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-sm text-white/60">
            <p>&copy; 2025 Slocum's Bowling Center. Bowling at it's Best!</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
