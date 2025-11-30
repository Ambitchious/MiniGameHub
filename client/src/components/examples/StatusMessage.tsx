import { StatusMessage } from "../StatusMessage";

export default function StatusMessageExample() {
  return (
    <div className="flex flex-col gap-3">
      <StatusMessage status="idle" />
      <StatusMessage status="watching" />
      <StatusMessage status="playing" />
      <StatusMessage status="success" level={3} />
      <StatusMessage status="error" isStrict={false} />
      <StatusMessage status="gameover" level={8} />
    </div>
  );
}
