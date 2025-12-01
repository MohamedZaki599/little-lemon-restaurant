import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-primary dark:bg-gray-800 py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="text-white space-y-6 animate-fade-in">
              <h1 className="text-5xl lg:text-6xl font-bold text-secondary" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Little Lemon
              </h1>
              <h2 className="text-2xl lg:text-3xl text-gray-200 dark:text-gray-300" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Chicago
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Little Lemon is a charming neighborhood bistro that serves simple food 
                and classic cocktails in a lively but casual environment. The restaurant 
                features a locally-sourced menu with daily specials.
              </p>
            </div>

            {/* Images */}
            <div className="relative animate-slide-up">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=400"
                  alt="Mario preparing Mediterranean dishes"
                  className="rounded-2xl shadow-xl w-full h-72 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400"
                  alt="Adrian in the kitchen"
                  className="rounded-2xl shadow-xl w-full h-72 object-cover mt-8"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title text-center mb-12">Our Story</h2>
            
            <div className="prose prose-lg mx-auto text-gray-600 dark:text-gray-300 space-y-6">
              <p className="text-xl leading-relaxed">
                Based in Chicago, Illinois, Little Lemon is owned by two Italian brothers, 
                Mario and Adrian, who moved to the United States to pursue their shared 
                dream of owning a restaurant.
              </p>
              
              <p className="leading-relaxed">
                To craft the menu, Mario relies on family recipes and his experience as a 
                chef in Italy. Adrian does most of the day-to-day management of the restaurant 
                and leads the affected and short-staffed team of wait staff.
              </p>
              
              <p className="leading-relaxed">
                Despite the challenges of the restaurant business, the brothers are committed 
                to providing their customers with a unique dining experience that combines 
                traditional Mediterranean flavors with a modern twist.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-surface-light dark:bg-gray-800">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="section-title text-center mb-12">Our Values</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className="bg-white dark:bg-gray-700 rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-secondary/20 dark:bg-secondary/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🍋</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 dark:text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Fresh Ingredients</h3>
              <p className="text-gray-600 dark:text-gray-300">
                We source the freshest, locally-grown ingredients to ensure every dish 
                bursts with authentic Mediterranean flavors.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white dark:bg-gray-700 rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-secondary/20 dark:bg-secondary/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">👨‍👩‍👧‍👦</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 dark:text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Family Tradition</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Our recipes have been passed down through generations, bringing the 
                warmth of Italian family cooking to Chicago.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white dark:bg-gray-700 rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-secondary/20 dark:bg-secondary/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🌟</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 dark:text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Modern Twist</h3>
              <p className="text-gray-600 dark:text-gray-300">
                While honoring tradition, we add contemporary touches that make 
                our dishes uniquely Little Lemon.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-secondary mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Come Visit Us
          </h2>
          <p className="text-lg text-gray-300 dark:text-gray-400 max-w-2xl mx-auto mb-8">
            Experience the warmth of Mediterranean hospitality and the flavors 
            of authentic Italian cuisine at Little Lemon.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking" className="btn-primary text-lg">
              Reserve a Table
            </Link>
            <Link to="/menu" className="btn-secondary text-lg">
              View Our Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About

