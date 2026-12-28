import TransferLanding from "../components/TransferLanding";
import { routes, routeMetadata } from "../lib/transfer-routes";

const route = routes[1];
export const metadata = routeMetadata(route);

export default function Page() {
  return <TransferLanding route={route} />;
}
