import { Mail, Phone, MapPin } from "lucide-react";

export function ContactSection() {
  const contacts = [
    { icon: Mail, label: "Email", value: "azriansyah1501@gmail.com" },
    { icon: Phone, label: "Telepon", value: "0895600181792" },
    { icon: MapPin, label: "Lokasi", value: "Aceh, Indonesia" },
  ];

  return (
    <section className="mt-6">
      <h2 className="text-xl font-bold text-black mb-2">Kontak</h2>
      <div className="space-y-2 text-gray-700">
        {contacts.map((contact, index) => (
          <p key={index} className="flex items-center gap-2">
            <contact.icon className="w-4 h-4 text-[#556378]" />
            <span className="font-medium">{contact.label}:</span> {contact.value}
          </p>
        ))}
      </div>
    </section>
  );
}
