"use client"

import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query"
import {
  guestCheckout,
  authenticatedCheckout,
  verifyPayment,
  trackOrder,
  listMyOrders,
  getMyOrder,
  type GuestCheckoutRequest,
  type AuthenticatedCheckoutRequest,
  type TrackOrderRequest,
  OrderBreakdownRequest,
  orderBreakdown,
} from "@/lib/api/orders"
import { useAuth } from "@/hooks/use-auth"
import { toast } from "sonner"

function getErrorMessage(error: any): string {
  const detail = error.response?.data?.detail

  if (Array.isArray(detail)) {
    return detail.map((err: any) => err.msg).join(", ")
  }

  // Handle string error message
  if (typeof detail === "string") {
    return detail
  }

  // Fallback
  return error.response?.data?.message || error.message || "An error occurred. Please try again."
}

export function useGuestCheckout() {
  return useMutation({
    mutationFn: (data: GuestCheckoutRequest) => guestCheckout(data),
    onError: (error: any) => {
     
      const errorMessage = getErrorMessage(error)
      console.log(errorMessage,"errorMessage")
      toast.error(errorMessage)
    },
  })
}

export function useAuthenticatedCheckout() {
  return useMutation({
    mutationFn: (data: AuthenticatedCheckoutRequest) => authenticatedCheckout(data),
    onError: (error: any) => {
      const errorMessage = getErrorMessage(error)
      console.log(errorMessage,"errorMessage")
      toast.error(errorMessage)
    },
  })
}

export function useVerifyPayment(reference: string | null) {
  return useQuery({
    queryKey: ["verify-payment", reference],
    queryFn: () => verifyPayment(reference!),
    enabled: !!reference,
    retry: 3,
    retryDelay: 1000,
  })
}

export function useTrackOrder() {
  return useMutation({
    mutationFn: (data: TrackOrderRequest) => trackOrder(data),
    onSuccess: (data) => {
      toast.success("Order found!")
    },
    onError: (error: any) => {
      const errorMessage = getErrorMessage(error)
      console.log(errorMessage,"errorMessage")
      toast.error(errorMessage)
    },
  })
}
export function useOrderBreakdown() {
  return useMutation({
    mutationFn: (data: OrderBreakdownRequest) => orderBreakdown(data),
    onSuccess: (data) => {
      // toast.success("Order breakdown calculated!")
    },
    onError: (error: any) => {
      const errorMessage = getErrorMessage(error)
      console.log(errorMessage, "errorMessage")
      toast.error(errorMessage)
    },
  })
}

export function useMyOrders(options?: { status?: string; perPage?: number }) {
  const { isAuthenticated, user } = useAuth()
  const perPage = options?.perPage ?? 20
  const status = options?.status?.trim() || undefined

  return useInfiniteQuery({
    queryKey: ["my-orders", user?.id, status, perPage],
    enabled: Boolean(isAuthenticated && user?.id),
    initialPageParam: 1,
    queryFn: ({ pageParam }) => listMyOrders({ page: pageParam, per_page: perPage, status }),
    getNextPageParam: (last) => (last.has_next ? last.page + 1 : undefined),
  })
}

export function useMyOrder(orderId: string | null | undefined) {
  const { isAuthenticated, user } = useAuth()
  return useQuery({
    queryKey: ["my-order", user?.id, orderId],
    queryFn: () => getMyOrder(String(orderId)),
    enabled: Boolean(isAuthenticated && user?.id && orderId),
  })
}