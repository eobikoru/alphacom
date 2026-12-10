"use client"

import { useCallback } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useAuthModal } from "@/components/auth-modal"
import { useAuth } from "@/hooks/use-auth"
import {
  addToWishlist as addToWishlistApi,
  listWishlist,
  removeFromWishlist as removeFromWishlistApi,
  type WishlistProduct,
} from "@/lib/api/wishlist"
import { toast } from "sonner"

function getErrorMessage(error: unknown, fallback: string) {
  const response = (error as { response?: { data?: { detail?: unknown; message?: string } } })?.response?.data
  const detail = response?.detail
  if (typeof detail === "string") return detail
  if (Array.isArray(detail)) return detail.map((item: { msg?: string }) => item.msg).filter(Boolean).join(", ") || fallback
  return response?.message || (error instanceof Error ? error.message : fallback)
}

export function useWishlist() {
  const { isAuthenticated, user } = useAuth()
  const { openAuth } = useAuthModal()
  const queryClient = useQueryClient()
  const queryKey = ["wishlist", user?.id ?? "guest"] as const

  const wishlistQuery = useQuery({
    queryKey,
    queryFn: listWishlist,
    enabled: Boolean(isAuthenticated && user?.id),
    staleTime: 30_000,
  })

  const items = wishlistQuery.data ?? []
  const ids = new Set(items.map((item) => item.id))

  const invalidate = useCallback(() => {
    void queryClient.invalidateQueries({ queryKey: ["wishlist"] })
  }, [queryClient])

  const addMutation = useMutation({
    mutationFn: (productId: string) => addToWishlistApi(productId),
    onSuccess: invalidate,
  })

  const removeMutation = useMutation({
    mutationFn: (productId: string) => removeFromWishlistApi(productId),
    onSuccess: invalidate,
  })

  const isInWishlist = useCallback((itemId: string) => ids.has(itemId), [ids])

  const requireAuth = useCallback(() => {
    if (isAuthenticated) return true
    toast.message("Sign in to save products to your wishlist")
    openAuth("signin")
    return false
  }, [isAuthenticated, openAuth])

  const addToWishlist = useCallback(
    async (item: Pick<WishlistProduct, "id" | "name"> | { id: string; name?: string }) => {
      if (!requireAuth()) return false
      if (!item.id) return false
      if (ids.has(item.id)) return true
      try {
        await addMutation.mutateAsync(item.id)
        toast.success(item.name ? `${item.name} has been added to your wishlist` : "Saved to wishlist")
        return true
      } catch (error) {
        toast.error(getErrorMessage(error, "Could not save to wishlist"))
        return false
      }
    },
    [addMutation, ids, requireAuth],
  )

  const removeFromWishlist = useCallback(
    async (itemId: string, name?: string) => {
      if (!requireAuth()) return false
      try {
        await removeMutation.mutateAsync(itemId)
        toast.success(name ? `${name} has been removed from your wishlist` : "Removed from wishlist")
        return true
      } catch (error) {
        toast.error(getErrorMessage(error, "Could not remove from wishlist"))
        return false
      }
    },
    [removeMutation, requireAuth],
  )

  const toggleWishlist = useCallback(
    async (item: Pick<WishlistProduct, "id" | "name"> | { id: string; name?: string }) => {
      if (!requireAuth()) return "needs-sign-in" as const
      if (!item.id) return "busy" as const
      if (ids.has(item.id)) {
        const removed = await removeFromWishlist(item.id, item.name)
        return removed ? ("removed" as const) : ("error" as const)
      }
      const added = await addToWishlist(item)
      return added ? ("added" as const) : ("error" as const)
    },
    [addToWishlist, ids, removeFromWishlist, requireAuth],
  )

  return {
    items,
    itemCount: items.length,
    isLoading: wishlistQuery.isLoading,
    isFetching: wishlistQuery.isFetching,
    isError: wishlistQuery.isError,
    error: wishlistQuery.error,
    refetch: wishlistQuery.refetch,
    isInWishlist,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    clearWishlist: async () => undefined,
  }
}
