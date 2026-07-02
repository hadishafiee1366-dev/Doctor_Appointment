"use client";

import { useEffect, useState } from "react";

const weekDays = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
];

interface WorkingHour {
  day: string;
  startTime: string;
  endTime: string;
}

export default function WorkingHoursPage() {
  const [items, setItems] = useState<WorkingHour[]>([
    {
      day: "شنبه",
      startTime: "",
      endTime: "",
    },
  ]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchWorkingHours();
  }, []);

  async function fetchWorkingHours() {
    try {
      const res = await fetch("/api/doctors/working-hours");

      if (!res.ok) return;

      const data = await res.json();

      if (data.length > 0) {
        setItems(data);
      }
    } catch {}
  }

  function addRow() {
    setItems([
      ...items,
      {
        day: "شنبه",
        startTime: "",
        endTime: "",
      },
    ]);
  }

  function removeRow(index: number) {
    setItems(items.filter((_, i) => i !== index));
  }

  function updateItem(
    index: number,
    field: keyof WorkingHour,
    value: string
  ) {
    const copy = [...items];
    copy[index][field] = value;
    setItems(copy);
  }

  async function save() {
    setLoading(true);

    try {
      const res = await fetch("/api/doctors/working-hours", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(items),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error);
        return;
      }

      alert("ساعات کاری ذخیره شد.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">

      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow border p-6">

        <h1 className="text-2xl font-bold mb-8">
          ثبت ساعات کاری
        </h1>

        <div className="space-y-4">

          {items.map((item, index) => (

            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-4 gap-4 border rounded-xl p-4"
            >

              <select
                value={item.day}
                onChange={(e) =>
                  updateItem(index, "day", e.target.value)
                }
                className="border rounded-lg p-3"
              >
                {weekDays.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>

              <input
                type="time"
                value={item.startTime}
                onChange={(e) =>
                  updateItem(index, "startTime", e.target.value)
                }
                className="border rounded-lg p-3"
              />

              <input
                type="time"
                value={item.endTime}
                onChange={(e) =>
                  updateItem(index, "endTime", e.target.value)
                }
                className="border rounded-lg p-3"
              />

              <button
                onClick={() => removeRow(index)}
                className="bg-red-500 text-white rounded-lg"
              >
                حذف
              </button>

            </div>

          ))}

        </div>

        <div className="flex flex-col md:flex-row gap-4 mt-8">

          <button
            onClick={addRow}
            className="bg-slate-800 text-white rounded-xl px-6 py-3"
          >
            افزودن روز
          </button>

          <button
            disabled={loading}
            onClick={save}
            className="bg-blue-600 text-white rounded-xl px-6 py-3"
          >
            {loading ? "درحال ذخیره..." : "ذخیره ساعات کاری"}
          </button>

        </div>

      </div>

    </div>
  );
}