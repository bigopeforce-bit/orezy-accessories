import { SettingsForm } from "@/components/admin/settings-form";
import { PasswordForm } from "@/components/admin/password-form";
import { getSettings } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Site Settings" };

export default function AdminSettings() {
  return (
    <>
      <div className="mb-9"><span className="eyebrow">Boutique Configuration</span><h1 className="font-serif text-4xl sm:text-5xl mt-3">Site <span className="gold-gradient">Settings.</span></h1></div>
      <SettingsForm initial={getSettings()} />
      <PasswordForm />
    </>
  );
}
