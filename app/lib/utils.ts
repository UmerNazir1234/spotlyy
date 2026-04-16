import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { Language } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const menu = [
  {
    title: "Discover",
    icon: "discover",
    link: "/",
  },
  {
    title: "Wallets",
    icon: "wallet",
    link: "/wallets",
  },
  {
    title: "Requests",
    icon: "list",
    link: "/requests",
  },
  {
    title: "Messages",
    icon: "message",
    link: "/messages",
  },
  {
    title: "Settings",
    icon: "settings",
    link: "/settings",
  }
];


export const languages: Language[] = [
  {
    code: "en",
    name: "English",
    nativeName: "English",
    shortCode: "ENG",
    dir: "ltr", // Left to right
  },
  // {
  //   code: "de",
  //   name: "German",
  //   nativeName: "Deutsch",
  //   shortCode: "GER",
  //   dir: "ltr",
  // },
  // {
  //   code: "hi",
  //   name: "Hindi",
  //   nativeName: "हिंदी",
  //   shortCode: "HIN",
  //   dir: "ltr",
  // },
  {
    code: "ur",
    name: "Urdu",
    nativeName: "اردو",
    shortCode: "URD",
    dir: "rtl", // Right to left
  },
  // {
  //   code: "es",
  //   name: "Spanish",
  //   nativeName: "Español",
  //   shortCode: "ESP",
  //   dir: "ltr",
  // },
  // {
  //   code: "bn",
  //   name: "Bengali",
  //   nativeName: "বাংলা",
  //   shortCode: "BEN",
  //   dir: "ltr",
  // },
  // {
  //   code: "zh",
  //   name: "Chinese",
  //   nativeName: "中文",
  //   shortCode: "CHI",
  //   dir: "ltr",
  // },
];


// get current language direction 
export const getDirectionByLanguage = (lang: string) => languages.find((l) => l.code === lang)?.dir || "ltr";