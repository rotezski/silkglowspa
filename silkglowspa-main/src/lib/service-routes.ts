import { spaServices } from "./spa-services";

export function serviceSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getSpaService(slug: string) {
  return spaServices.find((service) => serviceSlug(service.name) === slug);
}
