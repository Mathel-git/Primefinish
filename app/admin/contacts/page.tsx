"use client";

import { useEffect, useState } from "react";
import {
  Eye,
  Trash2,
  Search,
  X,
  Mail,
  Phone,
  Calendar,
} from "lucide-react";

interface Contact {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  createdAt: string;
}

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [filtered, setFiltered] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [selected, setSelected] =
    useState<Contact | null>(null);

  const loadContacts = async () => {
    try {
      const res = await fetch("/api/contacts");
      const data = await res.json();

      if (data.success) {
        setContacts(data.data);
        setFiltered(data.data);
      }
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadContacts();
  }, []);

  useEffect(() => {
    const value = search.toLowerCase();

    setFiltered(
      contacts.filter(
        (contact) =>
          contact.name.toLowerCase().includes(value) ||
          contact.email.toLowerCase().includes(value) ||
          contact.phone?.toLowerCase().includes(value) ||
          contact.message.toLowerCase().includes(value)
      )
    );
  }, [search, contacts]);

  async function deleteContact(id: string) {
    const ok = window.confirm(
      "Delete this contact request?"
    );

    if (!ok) return;

    const res = await fetch(`/api/contacts?id=${id}`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (data.success) {
      loadContacts();
      alert("Deleted successfully.");
    } else {
      alert("Unable to delete.");
    }
  }

  return (
    <main>

      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-10">

          <div>

            <h1 className="text-4xl font-bold">
              Contact Requests
            </h1>

            <p className="text-gray-500 mt-2">
              Manage enquiries submitted from your website.
            </p>

          </div>

        </div>

        {/* Search */}

        <div className="relative mb-8">

          <Search
            className="absolute left-5 top-4 text-gray-400"
            size={20}
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search contacts..."
            className="w-full rounded-2xl border bg-white py-4 pl-14 pr-5 outline-none focus:border-[#B08D57]"
          />

        </div>

        {/* Table */}

        <div className="bg-white rounded-3xl shadow overflow-hidden">

          <table className="w-full">

            <thead className="bg-[#1C1C1C] text-white">

              <tr>

                <th className="text-left p-5">
                  Name
                </th>

                <th className="text-left p-5">
                  Email
                </th>

                <th className="text-left p-5">
                  Phone
                </th>

                <th className="text-left p-5">
                  Date
                </th>

                <th className="text-center p-5">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {loading ? (

                <tr>

                  <td
                    colSpan={5}
                    className="text-center p-10"
                  >
                    Loading...
                  </td>

                </tr>

              ) : filtered.length === 0 ? (

                <tr>

                  <td
                    colSpan={5}
                    className="text-center p-10"
                  >
                    No contacts found.
                  </td>

                </tr>

              ) : (

                filtered.map((contact) => (

                  <tr
                    key={contact._id}
                    className="border-t hover:bg-gray-50"
                  >

                    <td className="p-5 font-medium">
                      {contact.name}
                    </td>

                    <td className="p-5">
                      {contact.email}
                    </td>

                    <td className="p-5">
                      {contact.phone || "-"}
                    </td>

                    <td className="p-5">
                      {new Date(
                        contact.createdAt
                      ).toLocaleDateString()}
                    </td>

                    <td className="p-5">

                      <div className="flex justify-center gap-3">

                        <button
                          onClick={() =>
                            setSelected(contact)
                          }
                          className="p-2 rounded-lg bg-blue-100 hover:bg-blue-200"
                        >
                          <Eye size={18} />
                        </button>

                        <button
                          onClick={() =>
                            deleteContact(contact._id)
                          }
                          className="p-2 rounded-lg bg-red-100 hover:bg-red-200"
                        >
                          <Trash2 size={18} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* View Modal */}

      {selected && (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-6">

          <div className="bg-white rounded-3xl max-w-xl w-full p-8 relative">

            <button
              onClick={() => setSelected(null)}
              className="absolute right-6 top-6"
            >
              <X />
            </button>

            <h2 className="text-3xl font-bold mb-8">
              Contact Details
            </h2>

            <div className="space-y-6">

              <div className="flex items-center gap-3">

                <Mail className="text-[#B08D57]" />

                <div>

                  <p className="text-sm text-gray-500">
                    Email
                  </p>

                  <p>{selected.email}</p>

                </div>

              </div>

              <div className="flex items-center gap-3">

                <Phone className="text-[#B08D57]" />

                <div>

                  <p className="text-sm text-gray-500">
                    Phone
                  </p>

                  <p>{selected.phone || "-"}</p>

                </div>

              </div>

              <div className="flex items-center gap-3">

                <Calendar className="text-[#B08D57]" />

                <div>

                  <p className="text-sm text-gray-500">
                    Received
                  </p>

                  <p>
                    {new Date(
                      selected.createdAt
                    ).toLocaleString()}
                  </p>

                </div>

              </div>

              <div>

                <p className="text-sm text-gray-500 mb-2">
                  Message
                </p>

                <div className="rounded-xl bg-gray-100 p-5 leading-7">
                  {selected.message}
                </div>

              </div>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}