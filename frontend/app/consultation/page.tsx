import { PublicSite } from "../../components/public-site";
import { Consultation } from "./consultation";

export const metadata = { title: "Request a consultation | Northline Studio" };

export default function Page() {
  const url = process.env.BOOKING_URL?.trim();
  const bookingUrl = url && /^https:\/\/(www\.)?(calendly\.com|tidycal\.com)\/[^/?#]/i.test(url) ? url : null;
  return <PublicSite><Consultation bookingUrl={bookingUrl}/></PublicSite>;
}
