import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";

/**
 * Design Philosophy: Retro Americana Nostalgia
 * - Vintage scorecard aesthetic
 * - Celebrate competitive bowling heritage
 */

export default function Leagues() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-secondary text-white py-8">
        <div className="container mx-auto px-4">
          <Link href="/" className="text-white/80 hover:text-white mb-4 inline-block">
            Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-2">Leagues & Tournaments</h1>
          <p className="text-xl text-white/90">Join a League or View Standings</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* League Types */}
        <section className="mb-12">
          <h2 className="text-4xl font-bold text-primary mb-8">Our Leagues</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8 border-2 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-4">Fall/Winter Leagues</h3>
              <p className="text-foreground mb-6">
                Our main league season runs September through May with multiple divisions:
              </p>
              <ul className="space-y-3 text-foreground mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Men's Leagues</strong> - Competitive and recreational divisions</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Ladies Leagues</strong> - All skill levels welcome</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Mixed Leagues</strong> - Couples and co-ed teams</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Junior Leagues</strong> - Youth bowling development</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span><strong>Day Leagues</strong> - Daytime bowling for seniors and flexible schedules</span>
                </li>
              </ul>
              <p className="text-sm text-muted-foreground italic">
                With approximately 17 active leagues, there's something for everyone!
              </p>
            </Card>

            <Card className="p-8 border-2 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-4">Summer Fun Leagues</h3>
              <p className="text-foreground mb-6">
                Looking for casual bowling during the summer? Our Summer Fun leagues offer:
              </p>
              <ul className="space-y-3 text-foreground mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Relaxed, social atmosphere</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Flexible scheduling</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>All skill levels welcome</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-accent font-bold">•</span>
                  <span>Great way to stay active in summer</span>
                </li>
              </ul>
              <Link href="/contact">
                <Button className="w-full bg-secondary text-white hover:bg-opacity-90">
                  Inquire About Summer Leagues
                </Button>
              </Link>
            </Card>
          </div>
        </section>

        {/* Statistics & Standings */}
        <section className="mb-12 bg-white p-8 rounded-lg border-2 border-accent">
          <h2 className="text-3xl font-bold text-primary mb-6">League Statistics & Standings</h2>
          <p className="text-foreground mb-6">
            We use LeagueSecretary.com to manage all league statistics, standings, and player averages. You can view:
          </p>
          <ul className="space-y-3 text-foreground mb-8">
            <li className="flex items-center gap-2">
              <span className="text-accent font-bold">✓</span>
              <span>Current league standings</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent font-bold">✓</span>
              <span>Individual player statistics and averages</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent font-bold">✓</span>
              <span>High scores and achievements</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent font-bold">✓</span>
              <span>League schedules and results</span>
            </li>
          </ul>
          <a 
            href="https://www.leaguesecretary.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-primary text-white px-8 py-3 rounded font-bold hover:bg-opacity-90 transition"
          >
            Visit LeagueSecretary.com (Center ID: 4144)
          </a>
        </section>

        {/* Tournaments */}
        <section className="mb-12">
          <h2 className="text-4xl font-bold text-primary mb-8">Tournaments</h2>
          <Card className="p-8 border-2 border-accent mb-8">
            <h3 className="text-2xl font-bold text-primary mb-4">Scratch Tournaments</h3>
            <p className="text-foreground mb-6">
              Slocum's Bowling Center hosts scratch tournaments throughout the year. These competitive events attract bowlers from across the region and showcase our premium lanes and equipment.
            </p>
            <p className="text-foreground mb-6">
              We also serve as a venue for regional tournaments and special events. Our state-of-the-art Brunswick lanes and Steltronic scoring system provide the perfect environment for competitive bowling.
            </p>
            <Link href="/contact">
              <Button className="bg-primary text-white hover:bg-opacity-90">
                Ask About Upcoming Tournaments
              </Button>
            </Link>
          </Card>
        </section>

        {/* Join a League */}
        <section className="bg-primary text-white p-12 rounded-lg text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Join?</h2>
          <p className="text-lg mb-8">
            Whether you're a seasoned bowler or just starting out, we have a league for you. Contact us to learn more about joining.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="tel:6098820661" className="bg-accent text-foreground px-8 py-3 rounded font-bold hover:bg-opacity-90 transition">
              Call (609) 882-0661
            </a>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20">
                Get More Info
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
