export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alltopets-web.vercel.app";

export const BIZ = {
  name: "Veterinaria Alltopets",
  street: "Jr. Ignacio Álvarez Thomas 1463",
  locality: "Breña",
  city: "Lima",
  country: "PE",
  phoneDisplay: "+51 971 415 855",
  phoneTel: "+51971415855",
  rating: 4.6,
  reviews: 211,
  lat: -12.0513578,
  lng: -77.0610656,
  maps:
    "https://www.google.com/maps/place/Veterinaria+Alltopets/data=!4m7!3m6!1s0x9105c928c36e17d3:0x1f7d185b1eb0edb6!8m2!3d-12.0513578!4d-77.0610656!16s%2Fg%2F11f00b8s2l",
  mapsEmbed: "https://www.google.com/maps?q=-12.0513578,-77.0610656&z=17&output=embed",
};

export const WA_NUMBER = "51971415855";
export const WA_MESSAGE = "Hola Alltopets, quisiera agendar una cita para mi mascota";

export function waLink(message: string = WA_MESSAGE) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WA_URL = waLink();
