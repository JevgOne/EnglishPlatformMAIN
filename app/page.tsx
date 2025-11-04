export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-bold mb-4">
          Welcome to the Adult Services Platform
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
          Professional directory for adult service providers - Coming Soon
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          <CategoryCard
            title="Escorts"
            description="Professional escort services"
            href="/category/escorts"
          />
          <CategoryCard
            title="Massage"
            description="Erotic massage services"
            href="/category/massage"
          />
          <CategoryCard
            title="BDSM"
            description="BDSM & domination services"
            href="/category/bdsm"
          />
          <CategoryCard
            title="Establishments"
            description="Clubs, salons & venues"
            href="/category/establishments"
          />
        </div>
      </div>
    </div>
  );
}

function CategoryCard({ title, description, href }: { title: string; description: string; href: string }) {
  return (
    <div className="p-6 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-gray-400 dark:hover:border-gray-600 transition-colors">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  );
}
