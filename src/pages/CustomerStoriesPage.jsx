import { testimonials } from '../data/products';

const CustomerStoriesPage = () => {
  // Expanded stories with more details
  const stories = [
    {
      ...testimonials[0],
      fullStory: "Finding my wedding lehenga was a journey I'll never forget. From the moment I saw the crimson red velvet lehenga with intricate zardozi work, I knew it was the one. The team at Aayara helped me customize every detail - from the length of the lehenga to the design of the dupatta. On my wedding day, I felt like royalty. The compliments haven't stopped, and I couldn't be happier with my choice.",
      occasion: 'Wedding',
      outfit: 'Bridal Red Velvet Lehenga',
      weddingDate: 'December 2023',
    },
    {
      ...testimonials[1],
      fullStory: "As a modern bride, I wanted something that reflected both tradition and contemporary elegance. The ivory reception gown was exactly what I was looking for. The pearl and bead work was exquisite, and the fit was absolutely perfect. The custom tailoring service ensured that every detail was just right. I received so many compliments at my reception!",
      occasion: 'Reception',
      outfit: 'Ivory Reception Gown',
      weddingDate: 'November 2023',
    },
    {
      ...testimonials[2],
      fullStory: "Planning my sangeet outfit was so much fun with the Aayara team. They understood exactly what I wanted - something vibrant, comfortable for dancing, and absolutely stunning. The blush pink lehenga with floral embroidery was perfect. I could dance all night and still looked picture-perfect in every photo!",
      occasion: 'Sangeet',
      outfit: 'Blush Pink Floral Lehenga',
      weddingDate: 'October 2023',
    },
  ];

  // Additional customer photos gallery
  const gallery = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1595777216528-071e0127ccfa?w=600',
      name: 'Bride in Red Lehenga',
      occasion: 'Wedding',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600',
      name: 'Reception Look',
      occasion: 'Reception',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1610030469869-114667c0e219?w=600',
      name: 'Mehendi Celebration',
      occasion: 'Mehendi',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600',
      name: 'Sangeet Night',
      occasion: 'Sangeet',
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1606800052052-452f900ba37c?w=600',
      name: 'Bridal Portrait',
      occasion: 'Wedding',
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600',
      name: 'Traditional Saree',
      occasion: 'Wedding',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-96 bg-gradient-to-r from-maroon-800 to-blush-700">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1606800052052-452f900ba37c?w=1600"
            alt="Customer Stories"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 h-full flex items-center justify-center text-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-4">
              Real Brides, Real Stories
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
              Celebrating the beautiful moments of our customers on their special days
            </p>
          </div>
        </div>
      </section>

      {/* Featured Stories */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="section-heading">Featured Stories</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from our beautiful brides about their experience with Aayara
          </p>
        </div>

        <div className="space-y-16">
          {stories.map((story, index) => (
            <div
              key={story.id}
              className={`grid lg:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-full aspect-[3/4] object-cover rounded-lg shadow-soft-lg"
                />
              </div>

              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(story.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-6 h-6 text-gold-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <h3 className="text-3xl font-serif font-bold text-maroon-900 mb-2">
                  {story.name}
                </h3>

                <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {story.weddingDate}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    {story.occasion}
                  </span>
                </div>

                <p className="text-gray-700 text-lg italic mb-6">
                  "{story.quote}"
                </p>

                <p className="text-gray-600 mb-6">
                  {story.fullStory}
                </p>

                <div className="bg-ivory-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Outfit:</p>
                  <p className="font-semibold text-maroon-800">{story.outfit}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Gallery */}
      <section className="bg-ivory-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-heading">Our Beautiful Brides</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A glimpse into the magical moments of our customers
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((item) => (
              <div key={item.id} className="group relative aspect-[3/4] overflow-hidden rounded-lg">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 w-full">
                    <p className="text-white font-medium">{item.name}</p>
                    <p className="text-white/80 text-sm">{item.occasion}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Share Your Story CTA */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-maroon-800 to-maroon-900 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Share Your Story
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            We'd love to hear about your experience! Share your photos and story with us,
            and you might be featured on our website.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:stories@aayara.com" className="btn-gold">
              Submit Your Story
            </a>
            <a href="#gallery" className="btn-secondary bg-white hover:bg-gray-100">
              View Gallery
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="bg-ivory-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-heading">What Our Customers Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="card p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-gold-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-maroon-100 rounded-full flex items-center justify-center text-maroon-700 font-semibold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.occasion}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CustomerStoriesPage;
