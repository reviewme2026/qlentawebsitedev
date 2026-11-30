import React from "react";
import {
  Building2,
  CalendarCheck,
  GraduationCap,
  Headphones,
  HeartPulse,
  Landmark,
  PhoneIncoming,
  PhoneOutgoing,
  Repeat,
  ShoppingBag,
  UserCheck,
  Hotel,
} from "lucide-react";
import type { IndustryItem, ServiceItem } from "@/data/site-content";

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  switch (name) {
    case "phone-incoming":
      return <PhoneIncoming className={className} />;
    case "phone-outgoing":
      return <PhoneOutgoing className={className} />;
    case "user-check":
      return <UserCheck className={className} />;
    case "calendar-check":
      return <CalendarCheck className={className} />;
    case "headphones":
      return <Headphones className={className} />;
    case "repeat":
      return <Repeat className={className} />;
  }
}

export function IndustryIcon({
  name,
  className = "h-6 w-6",
}: {
  name: IndustryItem["iconName"];
  className?: string;
}) {
  switch (name) {
    case "building-2":
      return <Building2 className={className} />;
    case "heart-pulse":
      return <HeartPulse className={className} />;
    case "graduation-cap":
      return <GraduationCap className={className} />;
    case "shopping-bag":
      return <ShoppingBag className={className} />;
    case "hotel":
      return <Hotel className={className} />;
    case "landmark":
      return <Landmark className={className} />;
  }
}
