import { profile } from "./data";
export default function Avatar() {
  return (
    <img
      className="avatar"
      width="120"
      height="120"
      src="/yug.png"
      fetchPriority="high"
      alt={profile.name + " illustrated portrait"}
    />
  );
}
