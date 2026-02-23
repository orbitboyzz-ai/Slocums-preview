import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Link } from "wouter";

/**
 * Design Philosophy: Retro Americana Nostalgia
 * - Showcase customer testimonials with vintage styling
 * - Smooth sliding transitions between reviews
 * - Warm, inviting presentation of community feedback
 */

interface Review {
  id: number;
  author: string;
  title: string;
  rating: number;
  text: string;
  timeAgo: string;
}

const reviews: Review[] = [
  {
    id: 1,
    author: "Sandi",
    title: "Best Birthday Party Ever!",
    rating: 5,
    text: "Had our 10 year old's birthday party at Slocum's and it was by far the best party! No frills and lot's of fun had by all the kids, happy parents because happy kids. Owner was very kind, attentive and a great host as was his assistant.",
    timeAgo: "4 months ago",
  },
  {
    id: 2,
    author: "Nadir R.",
    title: "Great Staff and Atmosphere",
    rating: 5,
    text: "I love going to Slocums! Angelina and Alisa are great waitresses on Monday nights and make you feel right at home, so does the rest of the staff! The food, drinks, and atmosphere are great. Definitely a must visit at least once (multiples a week) type of place.",
    timeAgo: "a year ago",
  },
  {
    id: 3,
    author: "Stephen DeBoskey",
    title: "Always a Great Time",
    rating: 5,
    text: "Always a great time at slocums whether you want to bowl or stop in and have a bite. Either way you'll walk out satisfied with the experience. The wait staff transcends others in the area with their expertise and charm.",
    timeAgo: "a year ago",
  },
  {
    id: 4,
    author: "Mike Stern",
    title: "Nice Bar and Great Food",
    rating: 5,
    text: "The bar is really nice. The food is good and reasonably priced, I eat there a lot. I'm not usually a chicken cheesesteak guy but John's chicken cheesesteak is really good! The bowling is just that, BOWLING. No laser tag or music videos.",
    timeAgo: "a year ago",
  },
  {
    id: 5,
    author: "Emilio Rodriguez",
    title: "Nice Little Hole in the Wall",
    rating: 5,
    text: "New to Ewing, nice little hole in the wall dive bar and nice bowling alley. We'll be back!!!! Mini and Emily the bartenders are nice!",
    timeAgo: "4 months ago",
  },
  {
    id: 6,
    author: "Eric Heinbach",
    title: "Great Experience with Amazing Prices",
    rating: 5,
    text: "Great experience with a group of friends and prices were amazing!",
    timeAgo: "3 months ago",
  },
  {
    id: 7,
    author: "Michelle",
    title: "Pleasantly Surprised",
    rating: 5,
    text: "Stopped in for a date, and was pleasantly surprised. Small bowling alley was great! And 5.00 a game not terrible price. The bar next door is amazing and great prices.",
    timeAgo: "a year ago",
  },
  {
    id: 8,
    author: "Paul DeUmberto",
    title: "Mine and My Kids' Favorite Spot",
    rating: 5,
    text: "I love Slocs!!! Mine and my kids favorite spot to bowl and also the food in the Grill is awesome and the service is always outstanding Angelina and Alyssa are my favorites on Mondays and Erin on Wednesdays Simply the best!",
    timeAgo: "a year ago",
  },
  {
    id: 9,
    author: "Glenn Bo Nobel",
    title: "Best Value in Town",
    rating: 5,
    text: "$5 bowling. $5 beer. $10-14 food, cheaper apps. Just go, But don't tell anyone else.",
    timeAgo: "2 years ago",
  },
  {
    id: 10,
    author: "Megan Davala",
    title: "Good Price, Very Clean, Very Friendly",
    rating: 5,
    text: "Good price, very clean, very friendly. Kids had a great time! Wasn't too crowded, and overall a good time! Definitely would go back",
    timeAgo: "10 months ago",
  },
  {
    id: 11,
    author: "gene bellardo",
    title: "Old School Bowling at Its Best",
    rating: 5,
    text: "Old school bowling the lady who is aways there is a gem treats my grand kids like they are her own. We love it there!!!!!",
    timeAgo: "8 months ago",
  },
  {
    id: 12,
    author: "Sean Sinclair",
    title: "Well Run Family Establishment",
    rating: 5,
    text: "Slocum's is a very well run, family owned & operated establishment that is welcoming to all who enter. They offer open bowling and many leagues for all skill levels. The bar and grille serves high quality, home cooked food at a reasonable price.",
    timeAgo: "2 years ago",
  },
  {
    id: 13,
    author: "Joe Giglio",
    title: "Great Family Bowling with Excellent Food",
    rating: 5,
    text: "Great family bowling. Also very active with leagues. The big surprise is how good the kitchen is for a bowling alley. I eat there two or three times a month. And the bar staff is very welcoming and friendly. What else could you ask for?",
    timeAgo: "a year ago",
  },
  {
    id: 14,
    author: "Patrick Collins",
    title: "Great Local Gem",
    rating: 5,
    text: "Great local gem. No frills - good old-school bowling and nice bar attached for drinks and food.",
    timeAgo: "11 months ago",
  },
  {
    id: 15,
    author: "Brenda Clark",
    title: "Great Place, Fun Times",
    rating: 5,
    text: "Great place. Fun times. Everyone should bowl there. Good food fabulous staff.",
    timeAgo: "6 months ago",
  },
];

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<"left" | "right">("right");

  const currentReview = reviews[currentIndex];

  const handleNext = () => {
    setSlideDirection("right");
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setSlideDirection("left");
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} size={18} className="fill-accent text-accent" />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-primary text-white py-8">
        <div className="container mx-auto px-4">
          <Link href="/" className="text-white/80 hover:text-white mb-4 inline-block">
            Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-2">Customer Reviews</h1>
          <p className="text-xl text-white/90">What Our Community Says</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Reviews Carousel */}
        <section className="mb-12">
          <div className="max-w-3xl mx-auto">
            {/* Review Card */}
            <div
              key={currentReview.id}
              className={`bg-white p-12 rounded-lg border-4 border-accent shadow-lg animate-fadeInUp transition-all duration-500`}
            >
              {/* Stars */}
              <div className="mb-4">{renderStars(currentReview.rating)}</div>

              {/* Title */}
              <h2 className="text-3xl font-bold text-primary mb-4">
                {currentReview.title}
              </h2>

              {/* Review Text */}
              <p className="text-lg text-foreground mb-6 leading-relaxed">
                "{currentReview.text}"
              </p>

              {/* Author and Date */}
              <div className="border-t border-border pt-4">
                <p className="font-bold text-primary text-lg">{currentReview.author}</p>
                <p className="text-sm text-muted-foreground">{currentReview.timeAgo}</p>
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-between mt-12 gap-4">
              <Button
                onClick={handlePrev}
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 flex items-center gap-2"
              >
                <ChevronLeft size={24} />
                <span className="hidden sm:inline">Previous</span>
              </Button>

              {/* Review Counter */}
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">
                  {currentIndex + 1} <span className="text-muted-foreground">/ {reviews.length}</span>
                </p>
                <p className="text-sm text-muted-foreground mt-1">Reviews</p>
              </div>

              <Button
                onClick={handleNext}
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 flex items-center gap-2"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight size={24} />
              </Button>
            </div>

            {/* Progress Bar */}
            <div className="mt-8 bg-border rounded-full h-2 overflow-hidden">
              <div
                className="bg-primary h-full transition-all duration-500 ease-out"
                style={{
                  width: `${((currentIndex + 1) / reviews.length) * 100}%`,
                }}
              ></div>
            </div>
          </div>
        </section>

        {/* Review Stats */}
        <section className="bg-primary text-white p-12 rounded-lg text-center mb-12">
          <h2 className="text-3xl font-bold mb-6">Loved by Our Community</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="animate-scaleIn" style={{ animationDelay: "0s" }}>
              <p className="text-5xl font-bold text-accent mb-2">286</p>
              <p className="text-lg">Google Reviews</p>
              <p className="text-sm text-white/70">4.5 ⭐</p>
            </div>
            <div className="animate-scaleIn" style={{ animationDelay: "0.1s" }}>
              <p className="text-5xl font-bold text-accent mb-2">31</p>
              <p className="text-lg">Yelp Reviews</p>
              <p className="text-sm text-white/70">4.1 ⭐</p>
            </div>
            <div className="animate-scaleIn" style={{ animationDelay: "0.2s" }}>
              <p className="text-5xl font-bold text-accent mb-2">317</p>
              <p className="text-lg">Total Reviews</p>
              <p className="text-sm text-white/70">Across All Platforms</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-white p-12 rounded-lg border-4 border-accent text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">Ready to Experience Slocum's?</h2>
          <p className="text-lg text-foreground mb-8">
            Join thousands of satisfied customers who love bowling, food, and great times at Slocum's.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="tel:6098820661"
              className="bg-primary text-white px-8 py-3 rounded font-bold hover:bg-opacity-90 transition-all duration-300"
            >
              Call (609) 882-0661
            </a>
            <Link href="/bowling">
              <Button size="lg" className="bg-accent text-foreground hover:bg-opacity-90">
                View Hours & Pricing
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
