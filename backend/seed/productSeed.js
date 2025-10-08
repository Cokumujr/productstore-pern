
import { sql } from '../config/db.js';

const sampleProducts = [
    {
        name: "Nike Mercurial Superfly",
        price: "2790.99",
        image: "https://images.unsplash.com/photo-1511886929837-354d827aae26?w=800"
    },
    {
        name: "Adidas Predator Edge",
        price: "2490.99",
        image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800"
    },
    {
        name: "Puma Future Z",
        price: "1990.99",
        image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800"
    },
    {
        name: "Official Match Football",
        price: "1890.99",
        image: "https://images.unsplash.com/photo-1614632537197-38a17061c2bd?w=800"
    },
    {
        name: "Nike Strike Team Football",
        price: "4900.99",
        image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=800"
    },
    {
        name: "Adidas Training Jersey",
        price: "2590.99",
        image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800"
    },
    {
        name: "Football Goalkeeper Gloves",
        price: "1790.99",
        image: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800"
    },
    {
        name: "Professional Shin Guards",
        price: "1340.99",
        image: "https://images.unsplash.com/photo-1628016851588-44d5085e28e5?w=800"
    },
    {
        name: "Team Training Cones Set",
        price: "2240.99",
        image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800"
    },
    {
        name: "Nike Dri-FIT Socks",
        price: "1199.99",
        image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800"
    },
    {
        name: "Adidas Tiro Track Pants",
        price: "3640.99",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800"
    },
    {
        name: "Football Training Vest",
        price: "890.99",
        image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800"
    }
];

async function seedDatabase() {
    try {

        for (const product of sampleProducts) {
            await sql`
        INSERT INTO products (name, image, price)
        VALUES (${product.name}, ${product.image}, ${product.price})
      `;
        }
        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();
