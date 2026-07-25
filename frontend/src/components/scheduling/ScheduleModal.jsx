import { useState } from "react";

function ScheduleModal({
  draftId,
  onSchedule,
  onClose,
}) {
  const [platform, setPlatform] =
    useState("linkedin");

  const [dateTime, setDateTime] =
    useState("");

  const submit = () => {
    onSchedule({
      draft_id: draftId,
      platform,
      scheduled_time: dateTime,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

      <div className="bg-white rounded-xl p-6 w-[450px]">

        <h2 className="text-2xl font-bold mb-6">
          Schedule Post
        </h2>

        <label className="block mb-2">
          Platform
        </label>

        <select
          className="w-full border rounded p-3 mb-4"
          value={platform}
          onChange={(e) =>
            setPlatform(e.target.value)
          }
        >
          <option value="linkedin">
            LinkedIn
          </option>

          <option value="twitter">
            Twitter
          </option>

        </select>

        <label className="block mb-2">
          Date & Time
        </label>

        <input
          type="datetime-local"
          className="w-full border rounded p-3"
          value={dateTime}
          onChange={(e) =>
            setDateTime(e.target.value)
          }
        />

        <div className="flex justify-end gap-3 mt-8">

          <button
            onClick={onClose}
            className="px-5 py-2 border rounded"
          >
            Cancel
          </button>

          <button
            onClick={submit}
            className="bg-indigo-600 text-white px-5 py-2 rounded"
          >
            Schedule
          </button>

        </div>

      </div>

    </div>
  );
}

export default ScheduleModal;