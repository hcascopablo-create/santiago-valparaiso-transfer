import TransferLanding from "../components/TransferLanding";
import { routes, routeMetadata } from "../lib/transfer-routes";

const route = routes.find((item) => item.slug === "santiago-to-valparaiso-cruise-port")!;
export const metadata = routeMetadata(route);

export default function Page() {
  return <TransferLanding route={route} />;
}
