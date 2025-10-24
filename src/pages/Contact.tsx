import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: hook this up to your backend/email later
    alert("Thanks! We’ll be in touch.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-8 text-center">Contact Us</h1>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Contact Form */}
        <div className="rounded-xl border p-6 bg-white">
          <h2 className="text-2xl font-semibold mb-4">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Name *</Label>
              <Input id="name" name="name" value={formData.name} onChange={handleChange} required />
            </div>

            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <Label htmlFor="message">Message *</Label>
              <Textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <Button type="submit" className="w-full">Send</Button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="rounded-xl border p-6 bg-white">
          <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>

          <div className="space-y-6">
            {/* Lindsay first */}
            <div>
              <h3 className="text-lg font-medium">Lindsay Leeds</h3>
              <div className="mt-2 flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <a className="text-blue-600 hover:underline" href="mailto:lindsayleeds@gmail.com">
                  lindsayleeds@gmail.com
                </a>
              </div>
              <div className="mt-1 flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <a className="text-blue-600 hover:underline" href="tel:+14236659277">
                  (423) 665-9277
                </a>
              </div>
            </div>

            {/* Jonathan */}
            <div>
              <h3 className="text-lg font-medium">Jonathan Douglas</h3>
              <div className="mt-2 flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <a className="text-blue-600 hover:underline" href="mailto:jpdouglas915@gmail.com">
                  jpdouglas915@gmail.com
                </a>
              </div>
              <div className="mt-1 flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <a className="text-blue-600 hover:underline" href="tel:+14237156300">
                  (423) 715-6300
                </a>
              </div>
            </div>

            {/* Optional location block (leave as-is or edit/remove) */}
            <div className="pt-2">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-primary" />
                <span>Chattanooga, TN</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
