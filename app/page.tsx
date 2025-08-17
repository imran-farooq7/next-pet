import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, PawPrint, Search } from "lucide-react";
import Link from "next/link";
const features = [
  {
    icon: <Search className="h-12 w-12" />,
    title: "Comprehensive Search",
    description:
      "Filter breeds by size, temperament, and more to find your perfect match.",
  },
  {
    icon: <Heart className="h-12 w-12" />,
    title: "Breed Details",
    description:
      "Learn about temperament, health, grooming needs, and suitability for families.",
  },
  {
    icon: <PawPrint className="h-12 w-12" />,
    title: "Adoption Guidance",
    description: "Find reputable breeders and adoption centers near you.",
  },
];
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1 items-center flex flex-col">
        <section className="space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32">
          <div className="container flex max-w-[64rem] flex-col items-center gap-4 text-center">
            <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl">
              Discover Your Perfect{" "}
              <span className="text-primary">Canine Companion</span>
            </h1>
            <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
              Explore over 200 dog breeds with detailed information to help you
              find your ideal furry friend.
            </p>
            <div className="space-x-4">
              <Button asChild>
                <a href="/breeds">Browse Breeds</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="/about">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </section>
        <section className="container py-12 md:py-24">
          <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-lg border bg-background p-4"
              >
                <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
                  <div className="text-primary">{feature.icon}</div>
                  <div className="space-y-2">
                    <h3 className="font-bold">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="container py-12 md:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-4xl">
              Ready to Find Your Perfect Dog?
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Join thousands of dog lovers who found their perfect match with
              our app.
            </p>
            <Button className="mt-4" size="lg" asChild>
              <a href="/signup">Get Started For Free</a>
            </Button>
          </div>
        </section>
      </main>
      <footer className="border-t">
        <div className="container flex flex-col items-center justify-center gap-4 py-5 md:h-12 md:flex-row md:py-0">
          <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
            <p className="text-center text-sm leading-loose md:text-left">
              Built by{" "}
              <Link
                href="https://github.com/shadcn"
                target="_blank"
                rel="noreferrer"
                className="font-medium underline underline-offset-4"
              >
                Pawfect Team
              </Link>
              . The source code is available on{" "}
              <Link
                href="https://github.com/shadcn/ui"
                target="_blank"
                rel="noreferrer"
                className="font-medium underline underline-offset-4"
              >
                GitHub
              </Link>
              .
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
