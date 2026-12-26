import { ListLink } from "@/components/ListLink";
import { PlainTitle } from "@/components/PlainTitle";

export default function NotFound() {
  return <><PlainTitle title="Bu sayfa yok" /><main id="main" className="wrap"><div className="card pad text"><ListLink className="link">Listeye dön</ListLink></div></main></>;
}
