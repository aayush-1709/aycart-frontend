import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    seller: "AudioTech",
    price: 129.99,
    originalPrice: 159.99,
    rating: 4.8,
    reviews: 324,
    image: "/wireless-bluetooth-headphones.jpg",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    seller: "FitGear",
    price: 249.99,
    rating: 4.6,
    reviews: 156,
    image: "/smart-fitness-watch.png",
    badge: "New",
  },
  {
    id: 3,
    name: "Organic Coffee Beans",
    seller: "BrewMaster",
    price: 24.99,
    rating: 4.9,
    reviews: 89,
    image: "/organic-coffee-beans.png",
    badge: "Organic",
  },
  {
    id: 4,
    name: "Minimalist Desk Lamp",
    seller: "LightCraft",
    price: 79.99,
    rating: 4.7,
    reviews: 203,
    image: "/minimalist-desk-lamp.png",
  },
  {
    id: 5,
    name: "Eco-Friendly Water Bottle",
    seller: "GreenLife",
    price: 34.99,
    rating: 4.5,
    reviews: 412,
    image: "/eco-friendly-water-bottle.jpg",
    badge: "Eco",
  },
  {
    id: 6,
    name: "Wireless Charging Pad",
    seller: "TechFlow",
    price: 49.99,
    rating: 4.4,
    reviews: 178,
    image: "/wireless-charging-pad.png",
  },
]

export function ProductGrid() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Featured Products
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Discover our curated selection of top-rated products
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-border hover:shadow-lg transition-all duration-300 hover:border-primary/20"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {product.badge && (
                  <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">{product.badge}</Badge>
                )}
                <Button
                  size="sm"
                  className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-card/90 hover:bg-card text-card-foreground border border-border"
                  variant="outline"
                >
                  <ShoppingCart className="h-4 w-4" />
                </Button>
              </div>

              <CardContent className="p-4">
                <div className="mb-2">
                  <h3 className="font-medium text-foreground line-clamp-2 text-balance">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">by {product.seller}</p>
                </div>

                <div className="flex items-center gap-1 mb-3">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-secondary text-secondary" />
                    <span className="ml-1 text-sm font-medium text-foreground">{product.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-foreground">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                    )}
                  </div>
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
