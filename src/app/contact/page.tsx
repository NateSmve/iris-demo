"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      service: (form.elements.namedItem("service") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? "Something went wrong");
      }
      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Unknown error");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="max-w-xl mx-auto px-6 py-32 text-center">
        <div className="text-5xl mb-4">&#10003;</div>
        <h1 className="text-2xl font-bold text-white mb-4">Thank you!</h1>
        <p className="text-gray-400">
          I&apos;ve received your message and will be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-6 py-20">
      <h1 className="text-3xl font-extrabold text-white mb-2 text-center">
        Get in Touch
      </h1>
      <p className="text-gray-400 text-center mb-10">
        Tell me about your project and I&apos;ll get back to you within 48
        hours.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Field label="Name" name="name" type="text" required />
        <Field label="Email" name="email" type="email" required />
        <div>
          <label htmlFor="service" className="block text-sm text-gray-400 mb-1.5">
            Service interested in
          </label>
          <select
            id="service"
            name="service"
            className="w-full rounded-lg bg-gray-900 border border-gray-700 px-4 py-2.5 text-sm text-gray-100 focus:border-amber-500 focus:ring-0"
          >
            <option value="portrait">Portrait Session</option>
            <option value="editorial">Editorial / Commercial</option>
            <option value="wedding">Wedding Photography</option>
            <option value="landscape">Landscape / Prints</option>
            <option value="other">Other / Not sure</option>
          </select>
        </div>
        <div>
          <label htmlFor="message" className="block text-sm text-gray-400 mb-1.5">
            Tell me about your project
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Share any details — dates, location, vision, budget, etc."
            className="w-full rounded-lg bg-gray-900 border border-gray-700 px-4 py-2.5 text-sm text-gray-100 placeholder:text-gray-600 focus:border-amber-500 focus:ring-0 resize-y"
          />
        </div>

        {status === "error" && (
          <p className="text-red-400 text-sm">{errorMsg}</p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full py-3 rounded-lg bg-amber-600 text-white font-semibold hover:bg-amber-500 transition-colors disabled:opacity-50"
        >
          {status === "submitting" ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm text-gray-400 mb-1.5">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg bg-gray-900 border border-gray-700 px-4 py-2.5 text-sm text-gray-100 focus:border-amber-500 focus:ring-0"
      />
    </div>
  );
}
