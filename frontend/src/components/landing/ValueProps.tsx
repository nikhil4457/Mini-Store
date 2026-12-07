import {
  Banknote,
  PackageCheck,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

interface Prop {
  icon: LucideIcon;
  title: string;
  text: string;
}

const PROPS: Prop[] = [
  {
    icon: Truck,
    title: "Free shipping",
    text: `On every order over ${formatPrice(FREE_SHIPPING_THRESHOLD)}.`,
  },
  {
    icon: Banknote,
    title: "Cash on delivery",
    text: "Pay when your order arrives. No card needed.",
  },
  {
    icon: PackageCheck,
    title: "Live stock",
    text: "What you see is what's available, updated with every order.",
  },
  {
    icon: ShieldCheck,
    title: "Curated range",
    text: "Fewer products, each one chosen with care.",
  },
];

export default function ValueProps() {
  return (
    <section className="grid gap-6 rounded-2xl bg-muted px-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
      {PROPS.map(({ icon: Icon, title, text }) => (
        <div
          key={title}
          className="flex flex-col gap-2 items-center text-center"
        >
          <div className="flex gap-2">
            <Icon className="h-6 w-6 shrink-0 text-primary" />
            <h3 className="font-medium">{title}</h3>
          </div>

          <p className="text-sm text-muted-foreground">{text}</p>
        </div>
      ))}
    </section>
  );
}
