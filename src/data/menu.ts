export interface MenuItem {
  id: number;
  category: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

export interface Review {
  id: number;
  name: string;
  role: string;
  rating: number;
  review: string;
  initials: string;
}

export const categories = ['ALL', 'BURGER', 'PIZZA', 'SHAWARMA', 'FRIES', 'PASTA'] as const;
export type Category = (typeof categories)[number];

export const menuItems: MenuItem[] = [
  {
    id: 1,
    category: 'BURGER',
    name: 'Classic Beef Burger',
    price: 450,
    description: 'Juicy beef patty with lettuce, tomato, and our signature sauce on a toasted bun',
    image: '/images/item-01.jpg',
  },
  {
    id: 2,
    category: 'BURGER',
    name: 'Double Smash Burger',
    price: 550,
    description: 'Two smashed beef patties with melted cheddar, pickles, and house sauce',
    image: '/images/item-02.jpg',
  },
  {
    id: 3,
    category: 'BURGER',
    name: 'Spicy Jalapeno Burger',
    price: 600,
    description: 'Beef patty topped with jalapenos, pepper jack cheese, and chipotle mayo',
    image: '/images/item-03.jpg',
  },
  {
    id: 4,
    category: 'BURGER',
    name: 'Mushroom Swiss Burger',
    price: 650,
    description: 'Premium beef patty with sauteed mushrooms, swiss cheese, and truffle aioli',
    image: '/images/item-04.jpg',
  },
  {
    id: 5,
    category: 'PIZZA',
    name: 'Margherita Pizza',
    price: 800,
    description: 'Classic tomato sauce, fresh mozzarella, and basil on hand-stretched dough',
    image: '/images/item-05.jpg',
  },
  {
    id: 6,
    category: 'PIZZA',
    name: 'Pepperoni Feast',
    price: 950,
    description: 'Generous pepperoni topping with mozzarella and our special tomato sauce',
    image: '/images/item-06.jpg',
  },
  {
    id: 7,
    category: 'PIZZA',
    name: 'BBQ Chicken Pizza',
    price: 1100,
    description: 'Grilled chicken, BBQ sauce, red onions, and mozzarella with cilantro',
    image: '/images/item-07.jpg',
  },
  {
    id: 8,
    category: 'PIZZA',
    name: 'Supreme Pizza',
    price: 1250,
    description: 'Loaded with pepperoni, mushrooms, peppers, onions, olives, and extra cheese',
    image: '/images/item-08.jpg',
  },
  {
    id: 9,
    category: 'SHAWARMA',
    name: 'Chicken Shawarma',
    price: 250,
    description: 'Tender marinated chicken wrapped in warm pita with garlic sauce and pickles',
    image: '/images/item-09.jpg',
  },
  {
    id: 10,
    category: 'SHAWARMA',
    name: 'Beef Shawarma',
    price: 300,
    description: 'Sliced beef with tahini sauce, fresh veggies, and herbs in pita bread',
    image: '/images/item-10.jpg',
  },
  {
    id: 11,
    category: 'SHAWARMA',
    name: 'Mixed Shawarma',
    price: 350,
    description: 'The best of both worlds — chicken and beef with all the fixings',
    image: '/images/item-11.jpg',
  },
  {
    id: 12,
    category: 'FRIES',
    name: 'Cheesy Loaded Fries',
    price: 650,
    description: 'Crispy fries smothered in melted cheddar, jalapenos, and bacon bits',
    image: '/images/item-12.jpg',
  },
  {
    id: 13,
    category: 'FRIES',
    name: 'BBQ Loaded Fries',
    price: 650,
    description: 'Golden fries topped with BBQ pulled pork, coleslaw, and ranch drizzle',
    image: '/images/item-13.jpg',
  },
  {
    id: 14,
    category: 'PASTA',
    name: 'Alfredo Pasta',
    price: 1050,
    description: 'Creamy parmesan sauce with fettuccine and grilled chicken breast',
    image: '/images/item-14.jpg',
  },
  {
    id: 15,
    category: 'PASTA',
    name: 'Arrabbiata Pasta',
    price: 1050,
    description: 'Spicy tomato sauce with penne, red chili, and fresh basil',
    image: '/images/item-15.jpg',
  },
  {
    id: 16,
    category: 'PASTA',
    name: 'Carbonara Pasta',
    price: 1050,
    description: 'Classic Italian with egg, parmesan, crispy bacon, and black pepper',
    image: '/images/item-16.jpg',
  },
  {
    id: 17,
    category: 'PASTA',
    name: 'Pesto Pasta',
    price: 1050,
    description: 'Fresh basil pesto with pine nuts, parmesan, and cherry tomatoes',
    image: '/images/item-17.jpg',
  },
  {
    id: 18,
    category: 'PASTA',
    name: 'Bolognese Pasta',
    price: 1050,
    description: 'Rich meat sauce simmered for hours with spaghetti and parmesan',
    image: '/images/item-18.jpg',
  },
];

export const reviews: Review[] = [
  {
    id: 1,
    name: 'Sarah M.',
    role: 'Food Blogger',
    rating: 5,
    review: 'The best fast food I\'ve had in years! The Double Smash Burger is absolutely incredible — perfectly seasoned, juicy, and that house sauce is addictive. ByteBurst has raised the bar.',
    initials: 'SM',
  },
  {
    id: 2,
    name: 'Ahmed K.',
    role: 'Regular Customer',
    rating: 5,
    review: 'I order from ByteBurst at least twice a week. The shawarma is authentic and flavorful, and the loaded fries are next-level. Consistent quality every single time.',
    initials: 'AK',
  },
  {
    id: 3,
    name: 'Jessica R.',
    role: 'Food Enthusiast',
    rating: 4,
    review: 'The pasta here is surprisingly good for a fast food place. The Carbonara is rich and creamy with real bacon. Great value for money too. Highly recommend!',
    initials: 'JR',
  },
  {
    id: 4,
    name: 'Omar H.',
    role: 'Restaurant Critic',
    rating: 5,
    review: 'Finally, a fast food joint that cares about quality. The Mushroom Swiss Burger with truffle aioli belongs in a fine dining restaurant. Exceptional ingredients, expert execution.',
    initials: 'OH',
  },
  {
    id: 5,
    name: 'Lisa T.',
    role: 'Local Guide',
    rating: 4,
    review: 'Amazing variety and everything tastes fresh. The BBQ Chicken Pizza is my go-to. Love the dark vibe of the website too — matches their premium food perfectly!',
    initials: 'LT',
  },
];
