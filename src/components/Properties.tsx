import PropertyCard from "./PropertyCard";

const properties = [
  {
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    title: "Modern Villa",
    location: "Beverly Hills, CA",
    price: "$2,850,000",
    beds: 5,
    baths: 4,
    sqft: 4200,
    tag: "Featured"
  },
  {
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    title: "Luxury Penthouse",
    location: "Manhattan, NY",
    price: "$3,200,000",
    beds: 4,
    baths: 3,
    sqft: 3800,
    tag: "New"
  },
  {
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    title: "Coastal Estate",
    location: "Malibu, CA",
    price: "$4,500,000",
    beds: 6,
    baths: 5,
    sqft: 5500,
  },
  {
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    title: "Downtown Loft",
    location: "San Francisco, CA",
    price: "$1,950,000",
    beds: 3,
    baths: 2,
    sqft: 2400,
  },
  {
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    title: "Garden Residence",
    location: "Seattle, WA",
    price: "$2,300,000",
    beds: 4,
    baths: 3,
    sqft: 3600,
    tag: "Featured"
  },
  {
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    title: "Mountain Retreat",
    location: "Aspen, CO",
    price: "$3,750,000",
    beds: 5,
    baths: 4,
    sqft: 4800,
  }
];

const Properties = () => {
  return (
    <section id="properties" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Featured Properties
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our handpicked selection of premium properties
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <div 
              key={index} 
              style={{ animationDelay: `${index * 0.1}s` }}
              className="animate-fade-in"
            >
              <PropertyCard {...property} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Properties;
