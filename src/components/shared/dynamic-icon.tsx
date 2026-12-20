import {
  Bike,
  Car,
  Compass,
  Droplets,
  FileSearch,
  History,
  IndianRupee,
  Laptop,
  MessagesSquare,
  Package,
  RefreshCcw,
  Refrigerator,
  Scale,
  ShieldCheck,
  Smartphone,
  Tv,
  WashingMachine,
  Wind,
  Zap,
  type LucideProps,
} from "lucide-react";

const iconMap = {
  Compass,
  Scale,
  FileSearch,
  IndianRupee,
  RefreshCcw,
  ShieldCheck,
  MessagesSquare,
  History,
  Smartphone,
  Laptop,
  Tv,
  Wind,
  Refrigerator,
  WashingMachine,
  Droplets,
  Car,
  Bike,
  Zap,
  Package,
};

export function DynamicIcon({
  name,
  ...props
}: { name: string } & LucideProps) {
  const Icon = iconMap[name as keyof typeof iconMap] ?? Compass;
  return <Icon {...props} />;
}
