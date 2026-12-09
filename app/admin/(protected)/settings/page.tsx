import { getSettings } from "@/lib/data";
import SettingsForm from "./SettingsForm";

export default async function AdminSettingsPage() {
  const settings = await getSettings();
  return (
    <div>
      <h1 className="font-display text-4xl font-bold">Restaurant Settings</h1>
      <p className="mt-2 text-sm text-muted">
        Yahan ki har cheez public website par foran update hoti hai.
      </p>
      <SettingsForm settings={settings} />
    </div>
  );
}
