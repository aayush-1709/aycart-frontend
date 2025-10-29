import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Edit, Trash2, Eye } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    category: "Electronics",
    price: 129.99,
    stock: 45,
    status: "Active",
    sales: 324,
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    category: "Wearables",
    price: 249.99,
    stock: 12,
    status: "Active",
    sales: 156,
  },
  {
    id: 3,
    name: "Organic Coffee Beans",
    category: "Food & Beverage",
    price: 24.99,
    stock: 0,
    status: "Out of Stock",
    sales: 89,
  },
  {
    id: 4,
    name: "Minimalist Desk Lamp",
    category: "Home & Garden",
    price: 79.99,
    stock: 23,
    status: "Active",
    sales: 203,
  },
  {
    id: 5,
    name: "Eco-Friendly Water Bottle",
    category: "Sports & Outdoors",
    price: 34.99,
    stock: 67,
    status: "Active",
    sales: 412,
  },
]

export function ProductTable() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-heading text-xl">Product Management</CardTitle>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Add Product</Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Sales</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell className="text-muted-foreground">{product.category}</TableCell>
                <TableCell>${product.price}</TableCell>
                <TableCell>
                  <span className={product.stock === 0 ? "text-red-600" : "text-foreground"}>{product.stock}</span>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={product.status === "Active" ? "default" : "secondary"}
                    className={product.status === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                  >
                    {product.status}
                  </Badge>
                </TableCell>
                <TableCell>{product.sales}</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
