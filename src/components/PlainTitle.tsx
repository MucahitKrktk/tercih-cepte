import { Header } from "./Header";
import { ListLink } from "./ListLink";

export const PlainTitle = ({ title, back }: { title: string; back?: boolean }) => (
  <div className="band">
    <Header />
    <div className="title wrap">
      {back && <ListLink className="link back">Listeye dön</ListLink>}
      <h1>{title}</h1>
    </div>
  </div>
);
