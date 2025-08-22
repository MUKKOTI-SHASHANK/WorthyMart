import ValueChips from '../components/ValueChips';

const Mission = () => {
  const values = [
    {
      title: 'Zero Waste',
      description: 'We design products that minimize waste and maximize utility, helping you live more sustainably without compromise.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      )
    },
    {
      title: 'Sustainable Materials',
      description: 'Every product is crafted from responsibly sourced, renewable materials that are kind to both you and the planet.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      )
    },
    {
      title: 'Reusable by Design',
      description: 'Built to last and designed for repeated use, our products help you break free from the disposable culture.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
  ];
  
  const impactImages = [
    'https://images.pexels.com/photos/6929264/pexels-photo-6929264.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/7262774/pexels-photo-7262774.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/3737582/pexels-photo-3737582.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.pexels.com/photos/4465831/pexels-photo-4465831.jpeg?auto=compress&cs=tinysrgb&w=400',
  ];
  
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent-50 to-white py-20 lg:py-28">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Our Mission
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We make low-impact essentials that reduce waste without sacrificing quality. 
            From bamboo brushes to refillable bottles, our products are designed to last 
            while treading lightly on the earth.
          </p>
        </div>
      </section>
      
      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Sustainable Living Made Simple
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded on the belief that small changes can make a big difference, 
                  Re.vert was born from a desire to make sustainable living accessible 
                  to everyone. We understand that choosing eco-friendly options shouldn't 
                  mean compromising on quality, convenience, or style.
                </p>
                <p>
                  Every product in our collection is carefully vetted for its environmental 
                  impact, durability, and functionality. We work directly with artisans and 
                  manufacturers who share our commitment to ethical practices and 
                  sustainable production methods.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {impactImages.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Sustainable living impact ${index + 1}`}
                  className="rounded-2xl aspect-square object-cover"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Materials Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.pexels.com/photos/6195109/pexels-photo-6195109.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Sustainable materials"
                className="rounded-2xl w-full h-96 object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Thoughtfully Sourced Materials
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  We believe materials matter. That's why we source bamboo from 
                  sustainably managed forests, use recycled stainless steel, 
                  and partner with suppliers who prioritize regenerative practices.
                </p>
                <p>
                  Our packaging is plastic-free and made from recycled materials. 
                  When you receive a Re.vert product, you can feel good knowing 
                  that every aspect of its journey to you was considered with 
                  the environment in mind.
                </p>
              </div>
              
              <div className="mt-8">
                <ValueChips />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Values Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Our Core Values
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-accent-100 rounded-2xl flex items-center justify-center text-accent-500">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-16 bg-accent-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Join the Movement
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Ready to make the switch to sustainable living? Explore our collection 
            and discover how easy it can be to make a positive impact.
          </p>
          <a
            // href="/category/all-products"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-accent-500 font-semibold rounded-xl hover:bg-gray-50 transition-colors focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-accent-500"
          >
            Shop Sustainable Products
          </a>
        </div>
      </section>
    </div>
  );
};

export default Mission;