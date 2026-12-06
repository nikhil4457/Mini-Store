import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { ApiError, splitApiError } from "@/api/apiError";
import { useAppSelector } from "@/app/hooks";
import { CART_KEY } from "@/hooks/useCart";
import { usePlaceOrder, useStates } from "@/hooks/useOrders";
import { formatPrice } from "@/lib/format";
import { validateDelivery } from "@/lib/validation";
import type { Cart, DeliveryDetails, FieldErrors } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import FormField from "@/components/common/FormField";
import OrderSummary from "@/components/cart/OrderSummary";

// Used to focus the first invalid field
const FIELD_ORDER: (keyof DeliveryDetails)[] = [
  "fullName",
  "phone",
  "email",
  "addressLine1",
  "addressLine2",
  "city",
  "state",
  "pincode",
  "deliveryNotes",
];

interface CheckoutFormProps {
  cart: Cart;
  onPlaced: () => void;
}

export default function CheckoutForm({ cart, onPlaced }: CheckoutFormProps) {
  const user = useAppSelector((s) => s.auth.user);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const states = useStates();
  const placeOrder = usePlaceOrder();

  // Prefill what we already know about the user
  const [values, setValues] = useState<DeliveryDetails>({
    fullName: user?.name ?? "",
    phone: user?.phone ?? "",
    email: user?.email ?? "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
    deliveryNotes: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");

  function setField(name: keyof DeliveryDetails, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setFormError("");
  }

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const name = e.target.name as keyof DeliveryDetails;
    let value = e.target.value;
    // Digits only for these two (they still stay strings)
    if (name === "phone" || name === "pincode")
      value = value.replace(/\D/g, "");
    setField(name, value);
  }

  function focusFirstError(found: FieldErrors) {
    const first = FIELD_ORDER.find((f) => found[f]);
    if (first) document.getElementById(first)?.focus();
  }

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    const found = validateDelivery(values);
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length > 0) {
      focusFirstError(found);
      return;
    }

    const payload: DeliveryDetails = {
      fullName: values.fullName.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      addressLine1: values.addressLine1.trim(),
      addressLine2: values.addressLine2.trim(),
      city: values.city.trim(),
      state: values.state,
      pincode: values.pincode.trim(),
      deliveryNotes: values.deliveryNotes.trim(),
    };

    placeOrder.mutate(payload, {
      onSuccess: (order) => {
        onPlaced(); // tells the page not to treat the emptied cart as "nothing to check out"
        navigate(`/order/${order.id}`, { replace: true });
      },
      onError: (err) => {
        if (err instanceof ApiError && err.status === 401) return; // interceptor handled it
        if (err instanceof ApiError && err.status === 409) {
          // The cart changed (stock) since the user last looked
          toast.error(err.message);
          queryClient.invalidateQueries({ queryKey: CART_KEY });
          navigate("/cart");
          return;
        }
        const { fieldErrors, formError } = splitApiError(err);
        setErrors(fieldErrors);
        setFormError(formError);
        focusFirstError(fieldErrors);
      },
    });
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Delivery details</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            id="checkout-form"
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4"
          >
            {formError && (
              <div
                role="alert"
                className="rounded-md border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive"
              >
                {formError}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                label="Full name"
                htmlFor="fullName"
                error={errors.fullName}
              >
                <Input
                  id="fullName"
                  name="fullName"
                  autoComplete="name"
                  value={values.fullName}
                  onChange={handleChange}
                  aria-invalid={!!errors.fullName}
                />
              </FormField>
              <FormField
                label="Mobile number"
                htmlFor="phone"
                error={errors.phone}
              >
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  autoComplete="tel"
                  value={values.phone}
                  onChange={handleChange}
                  aria-invalid={!!errors.phone}
                />
              </FormField>
            </div>

            <FormField label="Email" htmlFor="email" error={errors.email}>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={handleChange}
                aria-invalid={!!errors.email}
              />
            </FormField>

            <FormField
              label="Address line 1"
              htmlFor="addressLine1"
              error={errors.addressLine1}
            >
              <Input
                id="addressLine1"
                name="addressLine1"
                autoComplete="address-line1"
                placeholder="House no., building, street"
                value={values.addressLine1}
                onChange={handleChange}
                aria-invalid={!!errors.addressLine1}
              />
            </FormField>

            <FormField
              label="Address line 2 (optional)"
              htmlFor="addressLine2"
              error={errors.addressLine2}
            >
              <Input
                id="addressLine2"
                name="addressLine2"
                autoComplete="address-line2"
                placeholder="Landmark, area"
                value={values.addressLine2}
                onChange={handleChange}
                aria-invalid={!!errors.addressLine2}
              />
            </FormField>

            <div className="grid gap-4 sm:grid-cols-3">
              <FormField label="City" htmlFor="city" error={errors.city}>
                <Input
                  id="city"
                  name="city"
                  autoComplete="address-level2"
                  value={values.city}
                  onChange={handleChange}
                  aria-invalid={!!errors.city}
                />
              </FormField>

              <FormField label="State" htmlFor="state" error={errors.state}>
                <Select
                  value={values.state}
                  onValueChange={(v) => setField("state", v)}
                  disabled={!states.data}
                >
                  <SelectTrigger
                    id="state"
                    className="w-full"
                    aria-invalid={!!errors.state}
                  >
                    <SelectValue
                      placeholder={
                        states.isPending ? "Loading..." : "Select state"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {states.data?.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {states.isError && (
                  <p className="text-sm text-destructive">
                    Couldn't load states.{" "}
                    <button
                      type="button"
                      className="underline"
                      onClick={() => states.refetch()}
                    >
                      Retry
                    </button>
                  </p>
                )}
              </FormField>

              <FormField
                label="Pincode"
                htmlFor="pincode"
                error={errors.pincode}
              >
                <Input
                  id="pincode"
                  name="pincode"
                  inputMode="numeric"
                  maxLength={6}
                  autoComplete="postal-code"
                  value={values.pincode}
                  onChange={handleChange}
                  aria-invalid={!!errors.pincode}
                />
              </FormField>
            </div>

            <FormField
              label="Delivery notes (optional)"
              htmlFor="deliveryNotes"
              error={errors.deliveryNotes}
            >
              <Textarea
                id="deliveryNotes"
                name="deliveryNotes"
                rows={3}
                maxLength={200}
                placeholder="e.g. Call before delivery"
                value={values.deliveryNotes}
                onChange={handleChange}
                aria-invalid={!!errors.deliveryNotes}
              />
            </FormField>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4 lg:sticky lg:top-24">
        <Card>
          <CardHeader>
            <CardTitle>Your items</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {cart.items.map(({ product, quantity, lineTotal }) => (
                <li
                  key={product.id}
                  className="flex items-center gap-3 text-sm"
                >
                  <img
                    src={product.image}
                    alt=""
                    className="h-12 w-12 rounded-md object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{product.name}</p>
                    <p className="text-muted-foreground">Qty {quantity}</p>
                  </div>
                  <span>{formatPrice(lineTotal)}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <OrderSummary subtotal={cart.subtotal}>
          {/* Outside the <form>, but linked to it by id */}
          <Button
            type="submit"
            form="checkout-form"
            className="mx-auto mt-6 flex max-w-xl min-w-[min(24rem,100%)] lg:min-w-64 h-8 card-hover"
            disabled={placeOrder.isPending}
          >
            {placeOrder.isPending && <Loader2 className="animate-spin" />}
            {placeOrder.isPending ? "Placing order..." : "Place order"}
          </Button>
        </OrderSummary>
      </div>
    </div>
  );
}
