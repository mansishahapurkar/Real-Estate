import { Award, Users, Home, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import aboutTeam from "@/assets/about-team.jpg";
import aboutOffice from "@/assets/about-office.jpg";

const About = () => {
  const stats = [
    { icon: Home, label: "Properties Sold", value: "2,500+" },
    { icon: Users, label: "Happy Clients", value: "3,200+" },
    { icon: Award, label: "Years Experience", value: "15+" },
    { icon: TrendingUp, label: "Market Growth", value: "95%" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About DreamHome</h1>
            <p className="text-lg text-muted-foreground">
              Your trusted partner in finding the perfect home. We combine expertise, 
              dedication, and innovation to make your real estate dreams come true.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="text-center animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <img
                src={aboutOffice}
                alt="Our modern office"
                className="rounded-lg shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
            <div className="animate-fade-in">
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-4">
                Founded in 2008, DreamHome has grown from a small local agency to one of 
                the most trusted names in real estate. Our journey began with a simple 
                mission: to help people find not just houses, but homes where memories 
                are made.
              </p>
              <p className="text-muted-foreground mb-4">
                Over the years, we've helped thousands of families find their perfect 
                property, whether it's a cozy starter home, a luxury estate, or a smart 
                investment opportunity. Our success is built on trust, transparency, and 
                an unwavering commitment to our clients.
              </p>
              <p className="text-muted-foreground">
                Today, we continue to innovate and adapt, using the latest technology 
                and market insights to provide exceptional service that exceeds expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 animate-fade-in">
              <h2 className="text-3xl font-bold mb-6">Our Expert Team</h2>
              <p className="text-muted-foreground mb-4">
                Our team consists of experienced real estate professionals who are 
                passionate about what they do. Each member brings unique expertise and 
                a commitment to providing personalized service.
              </p>
              <p className="text-muted-foreground mb-4">
                From seasoned agents with decades of experience to innovative specialists 
                who leverage cutting-edge technology, our team is equipped to handle any 
                real estate challenge.
              </p>
              <p className="text-muted-foreground">
                We believe in building lasting relationships with our clients, which is 
                why many of them come back to us for their future real estate needs and 
                recommend us to their friends and family.
              </p>
            </div>
            <div className="order-1 md:order-2 animate-fade-in">
              <img
                src={aboutTeam}
                alt="Our professional team"
                className="rounded-lg shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do and shape our commitment to excellence
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Integrity",
                description: "We operate with honesty and transparency in every transaction, building trust through ethical practices."
              },
              {
                title: "Excellence",
                description: "We strive for excellence in every aspect of our service, continuously improving and innovating."
              },
              {
                title: "Client-First",
                description: "Your needs and goals are our top priority. We listen, understand, and deliver personalized solutions."
              }
            ].map((value, index) => (
              <div
                key={index}
                className="p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-shadow animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
