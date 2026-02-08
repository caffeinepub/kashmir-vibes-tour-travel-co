import { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { tourPackages, packageCategories } from '../data/tourPackages';
import PackageCard from '../components/packages/PackageCard';
import PackageDetails from '../components/packages/PackageDetails';
import TrustBadges from '../components/site/TrustBadges';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function PackagesPage() {
  usePageMeta(
    'Tour Packages',
    'Explore our carefully curated Kashmir tour packages - from honeymoon specials to adventure tours. Transparent pricing and customizable itineraries.'
  );

  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPackages =
    selectedCategory === 'All'
      ? tourPackages
      : tourPackages.filter((pkg) => pkg.category === selectedCategory);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-kashmir-primary/10 to-background py-20">
        <div className="container text-center">
          <h1 className="mb-6 text-4xl font-bold sm:text-5xl">Kashmir Tour Packages</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Handcrafted itineraries for every type of traveler. All prices are per person and fully transparent.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16">
        <div className="container">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
            <div className="mb-8 flex justify-center">
              <TabsList className="flex-wrap">
                <TabsTrigger value="All">All Packages</TabsTrigger>
                {packageCategories.map((category) => (
                  <TabsTrigger key={category} value={category}>
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <TabsContent value={selectedCategory} className="mt-0">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredPackages.map((pkg) => (
                  <div key={pkg.id} className="flex flex-col">
                    <PackageCard package={pkg} />
                    <div className="mt-4">
                      <PackageDetails package={pkg} />
                    </div>
                  </div>
                ))}
              </div>

              {filteredPackages.length === 0 && (
                <div className="py-16 text-center text-muted-foreground">
                  No packages found in this category.
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="border-y border-border/40 bg-muted/30 py-16">
        <div className="container">
          <h2 className="mb-8 text-center text-2xl font-bold">Why Book With Us?</h2>
          <TrustBadges />
        </div>
      </section>

      {/* Custom Tour CTA */}
      <section className="py-16">
        <div className="container">
          <div className="rounded-lg border border-kashmir-primary/20 bg-gradient-to-br from-kashmir-primary/5 to-kashmir-accent/5 p-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Don't See What You're Looking For?</h2>
            <p className="mb-8 text-lg text-muted-foreground">
              We specialize in creating custom itineraries tailored to your preferences
            </p>
            <a
              href="/planner"
              className="inline-flex h-11 items-center justify-center rounded-md bg-kashmir-primary px-8 text-sm font-medium text-white transition-colors hover:bg-kashmir-primary/90"
            >
              Create Custom Tour
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
