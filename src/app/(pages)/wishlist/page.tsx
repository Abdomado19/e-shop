import { authOptions } from "@/auth";
import Wishlist from "@/components/Wishlist/Wishlist";
import { getServerSession } from "next-auth";


async function WishlistPage() {
  const session = await getServerSession(authOptions);
   
  const response = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
    headers: {
      token: session?.token as string
    }
  });
  const {data} = await response.json()


  return (
    <Wishlist />
  )
}

export default WishlistPage