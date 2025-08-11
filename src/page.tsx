import { CheckCircle, Sparkles, Clock, Shield, Phone, Mail, MapPin } from "lucide-react";

export default function CleaningLandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-blue-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-blue-500" />
            <span className="text-2xl font-bold text-gray-900">spotless standard solutions</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-gray-600 hover:text-blue-500 transition-colors">
              Services
            </a>
            <a href="#about" className="text-gray-600 hover:text-blue-500 transition-colors">
              About
            </a>
            <a href="#contact" className="text-gray-600 hover:text-blue-500 transition-colors">
              Contact
            </a>
          </nav>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
            Get Quote
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Professional Cleaning
            <span className="text-blue-500 block">Made Simple</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Transform your space with our expert cleaning services. Reliable, thorough, and eco-friendly solutions for
            your home or office.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 text-lg rounded">
              Book Now
            </button>
            <button className="border border-blue-500 text-blue-500 hover:bg-blue-50 px-8 py-4 text-lg rounded bg-transparent">
              Free Estimate
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">Comprehensive cleaning solutions tailored to your needs</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="border border-blue-100 rounded-lg hover:shadow-lg transition-shadow p-8 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Residential Cleaning</h3>
              <p className="text-gray-600 mb-6">
                Keep your home spotless with our regular or one-time cleaning services.
              </p>
              <ul className="text-left space-y-2 max-w-xs mx-auto">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-blue-500" />
                  <span className="text-gray-600">Deep cleaning</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-blue-500" />
                  <span className="text-gray-600">Regular maintenance</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-blue-500" />
                  <span className="text-gray-600">Move-in/out cleaning</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="border border-blue-100 rounded-lg hover:shadow-lg transition-shadow p-8 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Commercial Cleaning</h3>
              <p className="text-gray-600 mb-6">Professional office and commercial space cleaning services.</p>
              <ul className="text-left space-y-2 max-w-xs mx-auto">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-blue-500" />
                  <span className="text-gray-600">Office buildings</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-blue-500" />
                  <span className="text-gray-600">Retail spaces</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-blue-500" />
                  <span className="text-gray-600">Medical facilities</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="border border-blue-100 rounded-lg hover:shadow-lg transition-shadow p-8 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Specialized Services</h3>
              <p className="text-gray-600 mb-6">Expert cleaning for specific needs and challenging situations.</p>
              <ul className="text-left space-y-2 max-w-xs mx-auto">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-blue-500" />
                  <span className="text-gray-600">Carpet cleaning</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-blue-500" />
                  <span className="text-gray-600">Window cleaning</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-blue-500" />
                  <span className="text-gray-600">Post-construction</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="about" className="py-20 bg-blue-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose SparkleClean?</h2>
            <p className="text-xl text-gray-600">Experience the difference with our professional approach</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[{
              icon: Shield,
              title: "Insured & Bonded",
              desc: "Complete peace of mind with full insurance coverage",
            }, {
              icon: Sparkles,
              title: "Eco-Friendly",
              desc: "Safe, green cleaning products for your family",
            }, {
              icon: Clock,
              title: "Reliable",
              desc: "On-time service you can count on every time",
            }, {
              icon: CheckCircle,
              title: "Satisfaction Guaranteed",
              desc: "100% satisfaction or we'll make it right",
            }].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <Icon className="h-10 w-10 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready for a Spotless Space?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Get your free estimate today and experience the SparkleClean difference
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-500 hover:bg-gray-100 px-8 py-4 text-lg rounded">
              Get Free Quote
            </button>
            <button className="border border-white text-white hover:bg-blue-600 px-8 py-4 text-lg rounded bg-transparent">
              Call (555) 123-4567
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600">Ready to schedule your cleaning service?</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[{
              icon: Phone,
              title: "Call Us",
              desc: "Speak with our friendly team",
              contact: "(555) 123-4567",
            }, {
              icon: Mail,
              title: "Email Us",
              desc: "Send us your questions",
              contact: "hello@sparkleclean.com",
            }, {
              icon: MapPin,
              title: "Visit Us",
              desc: "Our office location",
              contact: (
                <>
                  123 Clean Street
                  <br />
                  City, State 12345
                </>
              ),
            }].map(({ icon: Icon, title, desc, contact }) => (
              <div key={title} className="border border-blue-100 rounded-lg p-8 text-center">
                <Icon className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 mb-4">{desc}</p>
                <p className="text-blue-500 font-semibold">{contact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Sparkles className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold">SparkleClean</span>
            </div>
            <div className="flex gap-8">
              <a href="#services" className="text-gray-400 hover:text-white transition-colors">
                Services
              </a>
              <a href="#about" className="text-gray-400 hover:text-white transition-colors">
                About
              </a>
              <a href="#contact" className="text-gray-400 hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 SparkleClean. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
