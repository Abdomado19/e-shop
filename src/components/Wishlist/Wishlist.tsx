

import { authOptions } from '@/auth';
import AddToCart from '@/components/AddToCart/AddToCart';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Product } from '@/interfaces/productInterface';
import { Link, Loader2, StarIcon } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { getServerSession } from 'next-auth';
import Image from 'next/image';
import { RemoveFromWishlistButton } from '../removeFromWishlistButton/RFWLButton';


async function Wishlist() {
  const session = await getServerSession(authOptions)



  const response = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist",{
    headers: {
      token: session?.token as string
    }
  })
  const {data} = await response.json();
  
if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-2xl font-bold mb-4">Your Wishlist is Empty</h2>
        <Button className="mx-auto block">
              <Link href={"/products"}>add your favorite items</Link>
            </Button>
      </div>
    )
  }


  else return (
    <div className='py-16 px-[3vw] xl:px-[7vw]'>
      <h2 className='text-2xl font-bold mb-5'>WishList</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {
          data.map((product: Product) => {
            return (
            <div key={product.id}>
              <Card className="pt-0 overflow-hidden">
                
                  <Image
                    src={product.imageCover}
                    alt={product.title}
                    width={200}
                    height={150}
                    className="w-full relative z-20 object-cover"
                  />
                  <CardHeader>
                    <CardDescription>{product.brand.name}</CardDescription>
                    <CardTitle className="line-clamp-1">
                      {product.title}
                    </CardTitle>
                    <CardDescription>{product.category.name}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center gap-2">
                    <div className="flex">
                      <StarIcon className="fill-amber-500 text-amber-500 size-4" />
                      <StarIcon className="fill-amber-500 text-amber-500 size-4" />
                      <StarIcon className="fill-amber-500 text-amber-500 size-4" />
                      <StarIcon className="fill-amber-500 text-amber-500 size-4" />
                      <StarIcon className="fill-amber-500 text-amber-500 size-4" />
                    </div>
                    <p>{product.ratingsAverage}</p>
                  </CardContent>
                  <CardFooter>
                    <p>Price: {product.price} EGP</p>
                  </CardFooter>
                <AddToCart productId={product.id}/>
               <RemoveFromWishlistButton productId={product.id} />
              </Card>
            </div>
            )
          })
        }
      </div>
    </div>
    
  )
}

export default Wishlist