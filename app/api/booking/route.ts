import { forwardBooking } from "../../lib/embudo-booking";
export async function POST(request: Request) {
  return forwardBooking(request);
}
