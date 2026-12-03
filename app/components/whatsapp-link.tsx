import { business } from "../lib/business";

export const whatsappHref = business.phoneInternational ? `https://wa.me/${business.phoneInternational.replace("+", "")}` : "/contact#contactopties";
