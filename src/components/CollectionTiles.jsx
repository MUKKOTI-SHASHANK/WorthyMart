import { Link } from 'react-router-dom';

const CollectionTiles = () => {
  const collections = [
    {
      title: 'Kitchen',
      href: '/category/kitchen',
      image: 'https://images.pexels.com/photos/6929264/pexels-photo-6929264.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Bath',
      href: '/category/bath',
      image: 'https://images.pexels.com/photos/7262774/pexels-photo-7262774.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'On the Go',
      href: '/category/on-the-go',
      image: 'https://images.pexels.com/photos/3737582/pexels-photo-3737582.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];
  
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Shop by Collection
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <Link
              key={collection.title}
              to={collection.href}
              className="group block animate-scale-in"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="card overflow-hidden">
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={collection.image}
                    alt={collection.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <h3 className="text-2xl font-bold text-white text-center group-hover:scale-105 transition-transform duration-200">
                      {collection.title}
                    </h3>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionTiles;