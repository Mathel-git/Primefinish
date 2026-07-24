"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface WebsiteData {
  _id?: string;

  companyName: string;
  companyTagline: string;
  logo: string;
  favicon: string;

  hero: {
    badge: string;
    title: string;
    description: string;
    image: string;
    primaryButtonText: string;
    primaryButtonLink: string;
    secondaryButtonText: string;
    secondaryButtonLink: string;
    projectsCompleted: number;
    clientSatisfaction: string;
    floatingTitle: string;
    floatingDescription: string;
  };

  about: {
    image: string;
    title: string;
    heading: string;
    paragraphOne: string;
    paragraphTwo: string;
    mission: string;
    vision: string;
    values: string[];
    successfulProjects: number;
  };

  contact: {
    phone: string;
    email: string;
    whatsapp: string;
    address: string;
  };

  social: {
    facebook: string;
    instagram: string;
    linkedin: string;
    twitter: string;
    tiktok: string;
  };

  footer: {
    description: string;
    copyright: string;
    openingHours: string;
  };

  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string;
    ogImage: string;
  };
}

const defaultData: WebsiteData = {
  companyName: "",
  companyTagline: "",
  logo: "",
  favicon: "",

  hero: {
    badge: "",
    title: "",
    description: "",
    image: "",
    primaryButtonText: "",
    primaryButtonLink: "",
    secondaryButtonText: "",
    secondaryButtonLink: "",
    projectsCompleted: 0,
    clientSatisfaction: "",
    floatingTitle: "",
    floatingDescription: "",
  },

  about: {
    image: "",
    title: "",
    heading: "",
    paragraphOne: "",
    paragraphTwo: "",
    mission: "",
    vision: "",
    values: [],
    successfulProjects: 0,
  },

  contact: {
    phone: "",
    email: "",
    whatsapp: "",
    address: "",
  },

  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    twitter: "",
    tiktok: "",
  },

  footer: {
    description: "",
    copyright: "",
    openingHours: "",
  },

  seo: {
    metaTitle: "",
    metaDescription: "",
    keywords: "",
    ogImage: "",
  },
};

export default function WebsiteForm() {

  const [form, setForm] =
    useState<WebsiteData>(defaultData);

  const [loading, setLoading] =
    useState(false);

  const [saving, setSaving] =
    useState(false);

  useEffect(() => {
    loadWebsite();
  }, []);

  async function loadWebsite() {

    try {

      setLoading(true);

      const res =
        await fetch("/api/website");

      const data =
        await res.json();

      if (data.success) {
        setForm(data.data);
      }

    } catch (err) {

      console.error(err);

    } finally {

      setLoading(false);

    }
  }

  async function saveWebsite(
    e: React.FormEvent
  ) {

    e.preventDefault();

    try {

      setSaving(true);

      const res = await fetch(
        "/api/website",
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(form),
        }
      );

      const data =
        await res.json();

      if (data.success) {
        alert(
          "Website updated successfully."
        );
      }

    } catch (err) {

      console.error(err);

      alert("Something went wrong.");

    } finally {

      setSaving(false);

    }

  }

  if (loading) {

    return (

      <div className="py-24 text-center">

        Loading Website Settings...

      </div>

    );

  }

  return (

    <form
      onSubmit={saveWebsite}
      className="space-y-10"
    >
      {/* ================= COMPANY INFORMATION ================= */}

      <div className="border rounded-2xl p-8 bg-white space-y-6">

        <h2 className="text-2xl font-bold">
          Company Information
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label className="font-medium">
              Company Name
            </label>

            <input
              className="w-full border rounded-xl p-3 mt-2"
              value={form.companyName}
              onChange={(e) =>
                setForm({
                  ...form,
                  companyName: e.target.value,
                })
              }
            />
          </div>

          <div>
            <label className="font-medium">
              Company Tagline
            </label>

            <input
              className="w-full border rounded-xl p-3 mt-2"
              value={form.companyTagline}
              onChange={(e) =>
                setForm({
                  ...form,
                  companyTagline: e.target.value,
                })
              }
            />
          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <label className="font-medium">
              Logo URL
            </label>

            <input
              className="w-full border rounded-xl p-3 mt-2"
              value={form.logo}
              onChange={(e) =>
                setForm({
                  ...form,
                  logo: e.target.value,
                })
              }
            />

            {form.logo && (

              <div className="mt-4">

                <Image
                  src={form.logo}
                  alt="Logo"
                  width={180}
                  height={70}
                  className="object-contain border rounded-lg"
                />

              </div>

            )}

          </div>

          <div>

            <label className="font-medium">
              Favicon URL
            </label>

            <input
              className="w-full border rounded-xl p-3 mt-2"
              value={form.favicon}
              onChange={(e) =>
                setForm({
                  ...form,
                  favicon: e.target.value,
                })
              }
            />

          </div>

        </div>

      </div>

      {/* ================= HERO SECTION ================= */}

      <div className="border rounded-2xl p-8 bg-white space-y-6">

        <h2 className="text-2xl font-bold">
          Hero Section
        </h2>

        <input
          className="w-full border rounded-xl p-3"
          placeholder="Hero Badge"
          value={form.hero.badge}
          onChange={(e)=>
            setForm({
              ...form,
              hero:{
                ...form.hero,
                badge:e.target.value,
              },
            })
          }
        />

        <input
          className="w-full border rounded-xl p-3"
          placeholder="Hero Title"
          value={form.hero.title}
          onChange={(e)=>
            setForm({
              ...form,
              hero:{
                ...form.hero,
                title:e.target.value,
              },
            })
          }
        />

        <textarea
          rows={4}
          className="w-full border rounded-xl p-3"
          placeholder="Hero Description"
          value={form.hero.description}
          onChange={(e)=>
            setForm({
              ...form,
              hero:{
                ...form.hero,
                description:e.target.value,
              },
            })
          }
        />

        <input
          className="w-full border rounded-xl p-3"
          placeholder="Hero Image URL"
          value={form.hero.image}
          onChange={(e)=>
            setForm({
              ...form,
              hero:{
                ...form.hero,
                image:e.target.value,
              },
            })
          }
        />

        {form.hero.image && (

          <Image
            src={form.hero.image}
            alt="Hero"
            width={900}
            height={450}
            className="rounded-2xl object-cover w-full h-auto"
          />

        )}

        <div className="grid md:grid-cols-2 gap-6">

          <input
            className="border rounded-xl p-3"
            placeholder="Primary Button Text"
            value={form.hero.primaryButtonText}
            onChange={(e)=>
              setForm({
                ...form,
                hero:{
                  ...form.hero,
                  primaryButtonText:e.target.value,
                },
              })
            }
          />

          <input
            className="border rounded-xl p-3"
            placeholder="Primary Button Link"
            value={form.hero.primaryButtonLink}
            onChange={(e)=>
              setForm({
                ...form,
                hero:{
                  ...form.hero,
                  primaryButtonLink:e.target.value,
                },
              })
            }
          />

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <input
            className="border rounded-xl p-3"
            placeholder="Secondary Button Text"
            value={form.hero.secondaryButtonText}
            onChange={(e)=>
              setForm({
                ...form,
                hero:{
                  ...form.hero,
                  secondaryButtonText:e.target.value,
                },
              })
            }
          />

          <input
            className="border rounded-xl p-3"
            placeholder="Secondary Button Link"
            value={form.hero.secondaryButtonLink}
            onChange={(e)=>
              setForm({
                ...form,
                hero:{
                  ...form.hero,
                  secondaryButtonLink:e.target.value,
                },
              })
            }
          />

        </div>

      </div>
            {/* ================= ABOUT SECTION ================= */}

      <div className="border rounded-2xl p-8 bg-white space-y-6">

        <h2 className="text-2xl font-bold">
          About Section
        </h2>

        <input
          className="w-full border rounded-xl p-3"
          placeholder="About Image URL"
          value={form.about.image}
          onChange={(e) =>
            setForm({
              ...form,
              about: {
                ...form.about,
                image: e.target.value,
              },
            })
          }
        />

        {form.about.image && (
          <Image
            src={form.about.image}
            alt="About"
            width={900}
            height={500}
            className="rounded-2xl object-cover w-full h-auto"
          />
        )}

        <input
          className="w-full border rounded-xl p-3"
          placeholder="About Title"
          value={form.about.title}
          onChange={(e) =>
            setForm({
              ...form,
              about: {
                ...form.about,
                title: e.target.value,
              },
            })
          }
        />

        <input
          className="w-full border rounded-xl p-3"
          placeholder="Heading"
          value={form.about.heading}
          onChange={(e) =>
            setForm({
              ...form,
              about: {
                ...form.about,
                heading: e.target.value,
              },
            })
          }
        />

        <textarea
          rows={4}
          className="w-full border rounded-xl p-3"
          placeholder="Paragraph One"
          value={form.about.paragraphOne}
          onChange={(e) =>
            setForm({
              ...form,
              about: {
                ...form.about,
                paragraphOne: e.target.value,
              },
            })
          }
        />

        <textarea
          rows={4}
          className="w-full border rounded-xl p-3"
          placeholder="Paragraph Two"
          value={form.about.paragraphTwo}
          onChange={(e) =>
            setForm({
              ...form,
              about: {
                ...form.about,
                paragraphTwo: e.target.value,
              },
            })
          }
        />

        <textarea
          rows={3}
          className="w-full border rounded-xl p-3"
          placeholder="Mission"
          value={form.about.mission}
          onChange={(e) =>
            setForm({
              ...form,
              about: {
                ...form.about,
                mission: e.target.value,
              },
            })
          }
        />

        <textarea
          rows={3}
          className="w-full border rounded-xl p-3"
          placeholder="Vision"
          value={form.about.vision}
          onChange={(e) =>
            setForm({
              ...form,
              about: {
                ...form.about,
                vision: e.target.value,
              },
            })
          }
        />

      </div>

      {/* ================= CONTACT ================= */}

      <div className="border rounded-2xl p-8 bg-white space-y-6">

        <h2 className="text-2xl font-bold">
          Contact Information
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <input
            className="border rounded-xl p-3"
            placeholder="Phone"
            value={form.contact.phone}
            onChange={(e)=>
              setForm({
                ...form,
                contact:{
                  ...form.contact,
                  phone:e.target.value,
                },
              })
            }
          />

          <input
            className="border rounded-xl p-3"
            placeholder="Email"
            value={form.contact.email}
            onChange={(e)=>
              setForm({
                ...form,
                contact:{
                  ...form.contact,
                  email:e.target.value,
                },
              })
            }
          />

          <input
            className="border rounded-xl p-3"
            placeholder="WhatsApp"
            value={form.contact.whatsapp}
            onChange={(e)=>
              setForm({
                ...form,
                contact:{
                  ...form.contact,
                  whatsapp:e.target.value,
                },
              })
            }
          />

          <input
            className="border rounded-xl p-3"
            placeholder="Address"
            value={form.contact.address}
            onChange={(e)=>
              setForm({
                ...form,
                contact:{
                  ...form.contact,
                  address:e.target.value,
                },
              })
            }
          />

        </div>

      </div>

      {/* ================= SOCIAL LINKS ================= */}

      <div className="border rounded-2xl p-8 bg-white space-y-6">

        <h2 className="text-2xl font-bold">
          Social Media
        </h2>

        {Object.entries(form.social).map(([key, value]) => (

          <input
            key={key}
            className="w-full border rounded-xl p-3"
            placeholder={key}
            value={value}
            onChange={(e)=>
              setForm({
                ...form,
                social:{
                  ...form.social,
                  [key]:e.target.value,
                },
              })
            }
          />

        ))}

      </div>

      {/* ================= FOOTER ================= */}

      <div className="border rounded-2xl p-8 bg-white space-y-6">

        <h2 className="text-2xl font-bold">
          Footer
        </h2>

        <textarea
          rows={4}
          className="w-full border rounded-xl p-3"
          placeholder="Footer Description"
          value={form.footer.description}
          onChange={(e)=>
            setForm({
              ...form,
              footer:{
                ...form.footer,
                description:e.target.value,
              },
            })
          }
        />

        <input
          className="w-full border rounded-xl p-3"
          placeholder="Opening Hours"
          value={form.footer.openingHours}
          onChange={(e)=>
            setForm({
              ...form,
              footer:{
                ...form.footer,
                openingHours:e.target.value,
              },
            })
          }
        />

        <input
          className="w-full border rounded-xl p-3"
          placeholder="Copyright"
          value={form.footer.copyright}
          onChange={(e)=>
            setForm({
              ...form,
              footer:{
                ...form.footer,
                copyright:e.target.value,
              },
            })
          }
        />

      </div>
            {/* ================= HERO STATS ================= */}

      <div className="border rounded-2xl p-8 bg-white space-y-6">

        <h2 className="text-2xl font-bold">
          Hero Statistics
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label className="font-medium">
              Projects Completed
            </label>

            <input
              type="number"
              className="w-full border rounded-xl p-3 mt-2"
              value={form.hero.projectsCompleted}
              onChange={(e) =>
                setForm({
                  ...form,
                  hero: {
                    ...form.hero,
                    projectsCompleted: Number(e.target.value),
                  },
                })
              }
            />
          </div>

          <div>
            <label className="font-medium">
              Client Satisfaction
            </label>

            <input
              className="w-full border rounded-xl p-3 mt-2"
              value={form.hero.clientSatisfaction}
              onChange={(e) =>
                setForm({
                  ...form,
                  hero: {
                    ...form.hero,
                    clientSatisfaction: e.target.value,
                  },
                })
              }
            />
          </div>

        </div>

        <input
          className="w-full border rounded-xl p-3"
          placeholder="Floating Card Title"
          value={form.hero.floatingTitle}
          onChange={(e) =>
            setForm({
              ...form,
              hero: {
                ...form.hero,
                floatingTitle: e.target.value,
              },
            })
          }
        />

        <textarea
          rows={3}
          className="w-full border rounded-xl p-3"
          placeholder="Floating Card Description"
          value={form.hero.floatingDescription}
          onChange={(e) =>
            setForm({
              ...form,
              hero: {
                ...form.hero,
                floatingDescription: e.target.value,
              },
            })
          }
        />

      </div>

      {/* ================= ABOUT VALUES ================= */}

      <div className="border rounded-2xl p-8 bg-white space-y-6">

        <h2 className="text-2xl font-bold">
          About Values
        </h2>

        <textarea
          rows={4}
          className="w-full border rounded-xl p-3"
          placeholder="Separate values with commas"
          value={form.about.values.join(", ")}
          onChange={(e) =>
            setForm({
              ...form,
              about: {
                ...form.about,
                values: e.target.value
                  .split(",")
                  .map((v) => v.trim())
                  .filter(Boolean),
              },
            })
          }
        />

        <input
          type="number"
          className="w-full border rounded-xl p-3"
          placeholder="Successful Projects"
          value={form.about.successfulProjects}
          onChange={(e) =>
            setForm({
              ...form,
              about: {
                ...form.about,
                successfulProjects: Number(e.target.value),
              },
            })
          }
        />

      </div>

      {/* ================= SEO ================= */}

      <div className="border rounded-2xl p-8 bg-white space-y-6">

        <h2 className="text-2xl font-bold">
          SEO
        </h2>

        <input
          className="w-full border rounded-xl p-3"
          placeholder="Meta Title"
          value={form.seo.metaTitle}
          onChange={(e) =>
            setForm({
              ...form,
              seo: {
                ...form.seo,
                metaTitle: e.target.value,
              },
            })
          }
        />

        <textarea
          rows={4}
          className="w-full border rounded-xl p-3"
          placeholder="Meta Description"
          value={form.seo.metaDescription}
          onChange={(e) =>
            setForm({
              ...form,
              seo: {
                ...form.seo,
                metaDescription: e.target.value,
              },
            })
          }
        />

        <input
          className="w-full border rounded-xl p-3"
          placeholder="Keywords"
          value={form.seo.keywords}
          onChange={(e) =>
            setForm({
              ...form,
              seo: {
                ...form.seo,
                keywords: e.target.value,
              },
            })
          }
        />

        <input
          className="w-full border rounded-xl p-3"
          placeholder="Open Graph Image URL"
          value={form.seo.ogImage}
          onChange={(e) =>
            setForm({
              ...form,
              seo: {
                ...form.seo,
                ogImage: e.target.value,
              },
            })
          }
        />

      </div>

      {/* ================= SAVE ================= */}

      <div className="flex justify-end pt-6">

        <button
          type="submit"
          disabled={saving}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-8 py-4 rounded-xl font-semibold transition"
        >
          {saving
            ? "Saving..."
            : "Save Website Settings"}
        </button>

      </div>
    </form>

  );
}