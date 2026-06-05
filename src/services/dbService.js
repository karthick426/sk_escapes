import { db } from '../firebase/config';
import { doc, setDoc, getDoc, updateDoc, collection, getDocs } from 'firebase/firestore';

export const createUserProfile = async (uid, data) => {
  const userRef = doc(db, 'users', uid);
  return setDoc(userRef, {
    uid,
    createdAt: new Date().toISOString(),
    wishlist: [],
    activeTrips: [],
    pastTrips: [],
    ...data
  });
};

export const getUserProfile = async (uid) => {
  const userRef = doc(db, 'users', uid);
  const docSnap = await getDoc(userRef);
  if (docSnap.exists()) {
    return docSnap.data();
  }
  return null;
};

export const updateUserProfile = async (uid, data) => {
  const userRef = doc(db, 'users', uid);
  return setDoc(userRef, data, { merge: true });
};

// Packages Services
export const getPackages = async () => {
  const packagesCol = collection(db, 'packages');
  const packageSnapshot = await getDocs(packagesCol);
  return packageSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Bookings Services
export const createBooking = async (bookingData) => {
  const bookingRef = doc(collection(db, 'bookings'));
  return setDoc(bookingRef, {
    id: bookingRef.id,
    ...bookingData,
    createdAt: new Date().toISOString()
  });
};

export const getAllBookings = async () => {
  const bookingsCol = collection(db, 'bookings');
  const bookingSnapshot = await getDocs(bookingsCol);
  return bookingSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

export const updatePackagePrice = async (packageId, newPrice) => {
  const packageRef = doc(db, 'packages', packageId);
  return updateDoc(packageRef, { price: newPrice });
};

export const seedPackages = async () => {
  const initialPackages = [
    // INTERNATIONAL TOUR PACKAGES
    {
      id: 'int-1',
      title: 'Bali Romantic Escape',
      destination: 'Bali, Indonesia',
      packageType: 'International',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1559628233-100c7986ec39?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'Experience pure romance in the heart of Indonesia. This 5-night getaway features a private luxury villa, candlelight dinners by the beach, and exhilarating water sports.',
      duration: '5 Nights / 6 Days',
      rating: 4.9,
      reviews: 156,
      price: '89999',
      facilities: ['Private Villa', 'Airport Pickup', 'Candlelight Dinner', 'Water Sports', 'Breakfast Included', 'Luxury Travelers Best']
    },
    {
      id: 'int-2',
      title: 'Maldives Water Villa',
      destination: 'Maldives',
      packageType: 'International',
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'A sanctuary for luxury vacations. Stay in an iconic water villa, enjoy all meals included, and explore the vibrant reefs with our snorkeling tours.',
      duration: '4 Nights / 5 Days',
      rating: 4.8,
      reviews: 230,
      price: '125000',
      facilities: ['Water Villa Stay', 'All Meals Included', 'Snorkeling Gear', 'Sunset Cruise', 'Private Island Access']
    },
    {
      id: 'int-3',
      title: 'Thailand Adventure Tour',
      destination: 'Bangkok & Phuket',
      packageType: 'International',
      image: 'https://images.unsplash.com/photo-1528181304800-2f140819ad9c?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1528181304800-2f140819ad9c?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'The perfect mix of urban exploration and island hopping. Designed for friends and young travelers looking for the ultimate adventure.',
      duration: '6 Nights / 7 Days',
      rating: 4.7,
      reviews: 189,
      price: '59999',
      facilities: ['Bangkok City Tour', 'Phuket Island Hopping', 'Adventure Sports', 'Hotel Stay', 'Airport Transfers']
    },
    {
      id: 'int-4',
      title: 'Switzerland Luxury Tour',
      destination: 'Swiss Alps',
      packageType: 'International',
      image: 'https://images.unsplash.com/photo-1531366936337-7785f0f4c9c1?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1531366936337-7785f0f4c9c1?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1502901664574-1f82047461cc?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'Journey through the snowy peaks and pristine lakes of Switzerland. Features first-class travel and stay in the world\'s most luxurious hotels.',
      duration: '7 Nights / 8 Days',
      rating: 4.9,
      reviews: 112,
      price: '210000',
      facilities: ['Swiss Pass Included', 'Mountain Excursions', 'Luxury Hotels', 'Guided Sightseeing', 'Gourmet Dining']
    },

    // DOMESTIC TOUR PACKAGES
    {
      id: 'dom-1',
      title: 'Kashmir Paradise Package',
      destination: 'Srinagar, Kashmir',
      packageType: 'Domestic',
      image: 'https://images.unsplash.com/photo-1566833925222-6322085746ed?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1566833925222-6322085746ed?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'Explore the "Heaven on Earth". This package covers Srinagar, Gulmarg, and Sonamarg with an unforgettable houseboat stay.',
      duration: '6 Nights / 7 Days',
      rating: 4.8,
      reviews: 245,
      price: '34999',
      facilities: ['Srinagar Stay', 'Gulmarg Excursion', 'Houseboat Stay', 'Local Sightseeing', 'Private Driver']
    },
    {
      id: 'dom-2',
      title: 'Goa Beach Party',
      destination: 'North Goa',
      packageType: 'Domestic',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'The ultimate weekend getaway. Enjoy sun, sand, and spirits with a premium beach resort stay and water sports adventures.',
      duration: '4 Nights / 5 Days',
      rating: 4.6,
      reviews: 310,
      price: '18999',
      facilities: ['Beach Resort', 'Water Sports', 'Party Cruise', 'Bike Rental', 'Breakfast Included']
    },
    {
      id: 'dom-3',
      title: 'Kerala Backwaters Tour',
      destination: 'Alleppey, Kerala',
      packageType: 'Domestic',
      image: 'https://images.unsplash.com/photo-1593181629936-11c609b8db9b?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1593181629936-11c609b8db9b?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1590050752117-23a9d7fc2440?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'Relax in the serene backwaters of Kerala. Features Munnar hill stations and the famous Alleppey houseboat experience.',
      duration: '5 Nights / 6 Days',
      rating: 4.7,
      reviews: 198,
      price: '29999',
      facilities: ['Munnar Hills', 'Alleppey Houseboat', 'Kathakali Show', 'Spa Access', 'Kerala Cuisine']
    },
    {
      id: 'dom-4',
      title: 'Leh Ladakh Expedition',
      destination: 'Leh, Ladakh',
      packageType: 'Adventure',
      image: 'https://images.unsplash.com/photo-1581791534721-e599df4417f7?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1581791534721-e599df4417f7?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1597033100366-267598c19a9d?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'The ultimate challenge for adventure travelers. Ride through the world\'s highest mountain passes with a full backup vehicle.',
      duration: '6 Nights / 7 Days',
      rating: 4.9,
      reviews: 167,
      price: '45999',
      facilities: ['Bike Rental', 'Camping Stays', 'Mountain Passes Tour', 'Backup Vehicle', 'Pangong Lake Visit']
    },

    // HONEYMOON PACKAGES
    {
      id: 'hon-1',
      title: 'Dubai Luxury Honeymoon',
      destination: 'Dubai, UAE',
      packageType: 'Honeymoon',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1454496406107-dc34337da8d6?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'A desert dream come true. From Burj Khalifa views to romantic sunset cruises, Dubai offers a honeymoon like no other.',
      duration: '8 Nights / 9 Days',
      rating: 4.8,
      reviews: 128,
      price: '110000',
      facilities: ['Burj Khalifa Tickets', 'Desert Safari', 'Luxury Hotel', 'Romantic Dinner Cruise']
    },
    {
      id: 'hon-2',
      title: 'Paris Romantic Tour',
      destination: 'Paris, France',
      packageType: 'Honeymoon',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'Walk hand-in-hand through the city of lights. Enjoy the Eiffel Tower, Seine River cruises, and the finest French hospitality.',
      duration: '6 Nights / 7 Days',
      rating: 5.0,
      reviews: 342,
      price: '240000',
      facilities: ['Eiffel Tower Access', 'River Cruise', 'Luxury Hotel', 'Paris City Tour', 'Fine Dining']
    },

    // ADVENTURE PACKAGES
    {
      id: 'adv-1',
      title: 'Rishikesh Rafting',
      destination: 'Rishikesh, India',
      packageType: 'Adventure',
      image: 'https://images.unsplash.com/photo-1596701062351-be5f6a45524a?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1596701062351-be5f6a45524a?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'Get your adrenaline pumping in the adventure capital of India. Features white-water rafting, riverside camping, and night bonfires.',
      duration: '5 Nights / 6 Days',
      rating: 4.7,
      reviews: 421,
      price: '9999',
      facilities: ['River Rafting', 'Riverside Camping', 'Night Bonfire', 'Mountain Trekking']
    },
    {
      id: 'adv-2',
      title: 'Andaman Scuba Tour',
      destination: 'Havelock Island',
      packageType: 'Adventure',
      image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'Explore the underwater world of the Andaman Sea. Features professional scuba diving, island hopping, and stays at luxury beach resorts.',
      duration: '6 Nights / 7 Days',
      rating: 4.8,
      reviews: 178,
      price: '39999',
      facilities: ['Scuba Diving', 'Island Hopping', 'Beach Resort', 'Ferry Tickets']
    },

    // FAMILY PACKAGES
    {
      id: 'fam-1',
      title: 'Singapore Family Tour',
      destination: 'Singapore',
      packageType: 'Family',
      image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1563293750-2c21458a17a3?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'The ultimate family vacation. Visit Universal Studios, Sentosa Island, and the world-famous Marina Bay Sands.',
      duration: '5 Nights / 6 Days',
      rating: 4.9,
      reviews: 215,
      price: '135000',
      facilities: ['Universal Studios', 'Sentosa Island', 'Family Hotel', 'Airport Transfers']
    },
    {
      id: 'fam-2',
      title: 'Ooty Kodaikanal Trip',
      destination: 'South India',
      packageType: 'Family',
      image: 'https://images.unsplash.com/photo-1590490359854-dfba19688d70?auto=format&fit=crop&w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1590490359854-dfba19688d70?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1580645671190-67527653a31c?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'A peaceful hill station retreat for the whole family. Enjoy the cool climate and scenic beauty of Ooty and Kodaikanal.',
      duration: '6 Nights / 7 Days',
      rating: 4.6,
      reviews: 189,
      price: '22999',
      facilities: ['Hill Station Sightseeing', 'Family Resort', 'Local Transport', 'Lake Boating']
    }
  ];

  for (const pkg of initialPackages) {
    const pkgRef = doc(db, 'packages', pkg.id);
    await setDoc(pkgRef, pkg);
  }
};
