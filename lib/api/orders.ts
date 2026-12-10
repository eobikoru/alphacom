import apiClient from "../api-client"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

export interface CheckoutItem {
  product_id: string
  quantity: number
}
export interface OrderBreakdownItem {
  product_id: string
  quantity: number
  name: string
  price: number
  subtotal: number
}
export interface ShippingAddress {
  street: string
  city: string
  state: string
  phone: string
}

export type CheckoutMode = "transfer" | "paystack"

export interface GuestCheckoutRequest {
  callback_url: string
  email: string
  name: string
  phone: string
  mode: CheckoutMode
  items: CheckoutItem[]
  shipping_address: ShippingAddress
  notes?: string
}

export interface AuthenticatedCheckoutRequest {
  callback_url: string
  items: CheckoutItem[]
  shipping_address: ShippingAddress
}

export interface CheckoutResponse {
  order_id: string
  order_number: string
  reference: string
  payment_url: string
  access_code: string
  amount: number
  currency: string
}

export interface PaymentVerificationResponse {
  status: string
  message: string
  order_number: string
  payment_status: string
  amount: number
}

export interface TrackOrderRequest {
  order_number: string
  email: string
}

export interface OrderTimeline {
  status: string
  timestamp: string
  description: string
}

export interface TrackOrderResponse {
  order_number: string
  status: string
  payment_status: string
  total_amount: number
  currency: string
  tracking_number: string | null
  estimated_delivery: string
  items: any[]
  timeline: OrderTimeline[]
}
export interface OrderBreakdownRequest {
  items: CheckoutItem[]
}

export interface OrderBreakdownResponse {
  data(data: any): unknown
  items: OrderBreakdownItem[]
  subtotal: number
  tax: number
  shipping: number
  total: number
}

export const guestCheckout = async (data: GuestCheckoutRequest): Promise<CheckoutResponse> => {
  const response = await apiClient.post("/api/v1/orders/checkout/guest", data)
  return response.data
}

export const authenticatedCheckout = async (data: AuthenticatedCheckoutRequest): Promise<CheckoutResponse> => {
  const response = await apiClient.post("/api/v1/orders/checkout", data)
  return response.data
}

export const verifyPayment = async (reference: string): Promise<PaymentVerificationResponse> => {
  const response = await apiClient.get(`/api/v1/orders/verify/${reference}`)
  return response.data
}

export const trackOrder = async (data: TrackOrderRequest): Promise<TrackOrderResponse> => {
  const response = await apiClient.post("/api/v1/orders/track", data)
  return response.data
}
export const orderBreakdown = async (data: OrderBreakdownRequest): Promise<OrderBreakdownResponse> => {
  const response = await apiClient.post("/api/v1/orders/breakdown", data)
  return response.data
}

export interface CustomerOrderItem {
  name: string
  quantity: number
  price?: number
}

export interface CustomerOrder {
  id: string
  order_number: string
  status: string
  payment_status: string
  total_amount: number
  currency: string
  created_at: string | null
  email?: string
  tracking_number: string | null
  estimated_delivery: string | null
  items: CustomerOrderItem[]
  timeline: OrderTimeline[]
}

export interface CustomerOrdersPage {
  orders: CustomerOrder[]
  page: number
  per_page: number
  has_next: boolean
}

type Raw = Record<string, unknown>

function text(value: unknown) {
  return typeof value === "string" ? value : value == null ? "" : String(value)
}

function number(value: unknown) {
  const parsed = typeof value === "number" ? value : Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

function asLines(value: unknown): CustomerOrderItem[] {
  if (!Array.isArray(value)) return []
  const result: CustomerOrderItem[] = []
  for (const item of value) {
    if (!item || typeof item !== "object") continue
    const raw = item as Raw
    const name = text(raw.name || raw.product_name)
    if (!name) continue
    const line: CustomerOrderItem = { name, quantity: number(raw.quantity) || 1 }
    if (raw.price != null) line.price = number(raw.price)
    result.push(line)
  }
  return result
}

function asTimeline(value: unknown): OrderTimeline[] {
  if (!Array.isArray(value)) return []
  return value
    .map((item) => {
      if (!item || typeof item !== "object") return null
      const raw = item as Raw
      return {
        status: text(raw.status),
        timestamp: text(raw.timestamp),
        description: text(raw.description),
      }
    })
    .filter((item): item is OrderTimeline => Boolean(item && (item.status || item.description)))
}

function asOrder(raw: Raw): CustomerOrder | null {
  const orderNumber = text(raw.order_number || raw.orderNumber || raw.number || raw.reference)
  const id = text(raw.id || raw.order_id || raw.orderId || orderNumber)
  if (!orderNumber && !id) return null
  return {
    id: id || orderNumber,
    order_number: orderNumber || id,
    status: text(raw.status),
    payment_status: text(raw.payment_status || raw.paymentStatus),
    total_amount: number(raw.total_amount ?? raw.totalAmount ?? raw.total ?? raw.amount),
    currency: text(raw.currency) || "NGN",
    created_at: text(raw.created_at || raw.createdAt || raw.ordered_at || raw.date || raw.created) || null,
    email: text(raw.email) || undefined,
    tracking_number: text(raw.tracking_number || raw.trackingNumber) || null,
    estimated_delivery: text(raw.estimated_delivery || raw.estimatedDelivery) || null,
    items: asLines(raw.items || raw.order_items || raw.orderItems || raw.line_items),
    timeline: asTimeline(raw.timeline || raw.events || raw.history),
  }
}

function looksLikeOrder(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false
  const raw = value as Raw
  return Boolean(
    raw.order_number ||
      raw.order_id ||
      raw.number ||
      (raw.id && (raw.status != null || raw.payment_status != null || raw.total != null || raw.total_amount != null)),
  )
}

function findList(body: unknown): unknown[] | null {
  if (Array.isArray(body)) return body
  if (!body || typeof body !== "object") return null
  const record = body as Raw
  for (const key of ["data", "orders", "items", "results", "content", "records", "rows", "list"]) {
    const value = record[key]
    if (Array.isArray(value)) return value
    if (value && typeof value === "object") {
      const nested = findList(value)
      if (nested) return nested
    }
  }
  for (const value of Object.values(record)) {
    if (!Array.isArray(value) || value.length === 0) continue
    if (value.every((item) => item == null || looksLikeOrder(item))) return value
  }
  return null
}

function pageMeta(body: unknown, fallbackPage: number, fallbackPerPage: number) {
  const root = body && typeof body === "object" ? (body as Raw) : {}
  const nested = root.data && typeof root.data === "object" && !Array.isArray(root.data) ? (root.data as Raw) : root
  const pagination =
    nested.pagination && typeof nested.pagination === "object" && !Array.isArray(nested.pagination)
      ? (nested.pagination as Raw)
      : nested.meta && typeof nested.meta === "object" && !Array.isArray(nested.meta)
        ? (nested.meta as Raw)
        : nested
  const page = number(pagination.page ?? pagination.current_page ?? nested.page ?? root.page) || fallbackPage
  const perPage =
    number(pagination.per_page ?? pagination.page_size ?? pagination.limit ?? nested.per_page ?? root.per_page) ||
    fallbackPerPage
  const totalPages = number(pagination.total_pages ?? pagination.pages ?? pagination.last_page ?? nested.total_pages)
  const hasNextFlag = pagination.has_next ?? pagination.hasNext ?? pagination.has_more ?? nested.has_next ?? nested.hasNext
  const hasNext =
    typeof hasNextFlag === "boolean" ? hasNextFlag : totalPages > 0 ? page < totalPages : Boolean(pagination.next ?? nested.next)
  return { page, perPage, hasNext }
}

export async function listMyOrders(options?: {
  page?: number
  per_page?: number
  status?: string
}): Promise<CustomerOrdersPage> {
  const page = options?.page ?? 1
  const perPage = options?.per_page ?? 20
  const status = options?.status?.trim() ?? ""
  const params: Record<string, string | number> = { page, per_page: perPage }
  if (status) params.status = status

  const response = await apiClient.get("/api/v1/orders/me", { params })
  const body = response.data
  if (body && typeof body === "object" && (body as Raw).success === false) {
    throw new Error(text((body as Raw).message || (body as Raw).detail) || "Your orders could not be loaded.")
  }

  const list = findList(body) ?? []
  const orders = list
    .map((item) => (item && typeof item === "object" ? asOrder(item as Raw) : null))
    .filter((item): item is CustomerOrder => Boolean(item))
  const meta = pageMeta(body, page, perPage)

  return {
    orders,
    page: meta.page,
    per_page: meta.perPage,
    has_next: meta.hasNext || orders.length >= perPage,
  }
}

export async function getMyOrder(orderId: string): Promise<CustomerOrder> {
  const response = await apiClient.get(`/api/v1/orders/me/${orderId}`)
  const body = response.data
  const candidates: Raw[] = []
  if (body && typeof body === "object" && !Array.isArray(body)) {
    const record = body as Raw
    if (record.data && typeof record.data === "object" && !Array.isArray(record.data)) candidates.push(record.data as Raw)
    if (record.order && typeof record.order === "object" && !Array.isArray(record.order)) candidates.push(record.order as Raw)
    candidates.push(record)
  }
  for (const raw of candidates) {
    const order = asOrder(raw)
    if (order) return order
  }
  throw new Error("That order did not come back in a form the page can read.")
}