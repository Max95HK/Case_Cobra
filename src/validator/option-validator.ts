import { PRODUCTS_PRICES } from "@/config/products";

export const COLORS = [
  {
    label: "Black",
    value: "black",
    style: {
      bg: "bg-zinc-900",
      border: "border-zinc-900",
    },
  },
  {
    label: "Blue",
    value: "blue",
    style: {
      bg: "bg-blue-950",
      border: "border-blue-950",
    },
  },
  {
    label: "Rose",
    value: "rose",
    style: {
      bg: "bg-rose-900",
      border: "border-rose-900",
    },
  },
] as const;

export const MODELS = {
  name: "model",
  options: [
    {
      label: "iPhone X",
      value: "iphonex",
    },
    {
      label: "iPhone 11",
      value: "iphone11",
    },
    {
      label: "iPhone 12",
      value: "iphone12",
    },
    {
      label: "iPhone 13",
      value: "iphone13",
    },
    {
      label: "iPhone 14",
      value: "iphone14",
    },
    {
      label: "iPhone 15",
      value: "iphone15",
    },
  ],
} as const;

export const MATERIALS = {
  name: "material",
  options: [
    {
      label: "Silocone",
      value: "silicone",
      description: undefined,
      price: PRODUCTS_PRICES.material.silicone,
    },
    {
      label: "Soft Polycarbonate",
      value: "polycarbonate",
      description: "Scratch-resistant coating",
      price: PRODUCTS_PRICES.material.polycarbonate,
    },
  ],
} as const;

export const FINISHES = {
  name: "finish",
  options: [
    {
      label: "Smooth Finish",
      value: "smooth",
      description: undefined,
      price: PRODUCTS_PRICES.finish.smooth,
    },
    {
      label: "Textured Finish",
      value: "textured",
      description: "Soft grippy texture",
      price: PRODUCTS_PRICES.finish.textured,
    },
  ],
} as const;
