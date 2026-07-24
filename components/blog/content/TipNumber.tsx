import RichText from "../../ui/RichText";

export default function TipNumber({ number, title, text }: { number: number; title: string; text: string }) {
  return (
    <div className="tip-number">
      <div className="tip-num-badge">{number}</div>
      <div className="tip-body">
        <h4>{title}</h4>
        <p><RichText text={text} /></p>
      </div>
    </div>
  );
}
