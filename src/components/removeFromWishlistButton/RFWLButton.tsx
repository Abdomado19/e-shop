"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { removeFromWishlistAction } from "@/actions/deleteFromWishlistaction"
import { Button } from "@/components/ui/button"

export function RemoveFromWishlistButton({ productId }: { productId: string }) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()


  const handleRemove = () => {
    startTransition(async () => {
      await removeFromWishlistAction(productId)
      router.refresh()
     
    })
  }

  return (
    <Button onClick={handleRemove} disabled={isPending} variant="destructive">
      {isPending ? "Removing..." : "Remove"}
    </Button>
  )
}