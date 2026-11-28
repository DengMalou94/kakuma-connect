
"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import {
  deleteScholarship,
  updateScholarshipStatus,
} from "./actions";

type ScholarshipStatus = "draft" | "published" | "archived";

type Props = {
  id: string;
  status: string;
};

type StatusFormProps = {
  id: string;
  nextStatus: ScholarshipStatus;
  label: string;
  className: string;
};

function StatusForm({
  id,
  nextStatus,
  label,
  className,
}: StatusFormProps) {
  return (
    <form action={updateScholarshipStatus}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={nextStatus} />

      <button
        type="submit"
        className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${className}`}
      >
        {label}
      </button>
    </form>
  );
}

export function ScholarshipRowActions({ id, status }: Props) {
  function confirmDelete(event: FormEvent<HTMLFormElement>) {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this scholarship?\n\nThis action cannot be undone."
    );

    if (!confirmed) {
      event.preventDefault();
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* EDIT */}
      <Link
        href={`/admin/scholarships/${id}/edit`}
        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-[#142B45] transition hover:border-[#159C91] hover:bg-gray-50"
      >
        Edit
      </Link>

      {/* PUBLISH */}
      {status === "draft" && (
        <StatusForm
          id={id}
          nextStatus="published"
          label="Publish"
          className="border-green-200 bg-green-50 text-green-700 hover:bg-green-100"
        />
      )}

      {/* UNPUBLISH */}
      {status === "published" && (
        <StatusForm
          id={id}
          nextStatus="draft"
          label="Unpublish"
          className="border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
        />
      )}

      {/* ARCHIVE */}
      {status !== "archived" && (
        <StatusForm
          id={id}
          nextStatus="archived"
          label="Archive"
          className="border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100"
        />
      )}

      {/* RESTORE */}
      {status === "archived" && (
        <StatusForm
          id={id}
          nextStatus="draft"
          label="Restore"
          className="border-teal-200 bg-teal-50 text-teal-700 hover:bg-teal-100"
        />
      )}

      {/* DELETE */}
      <form action={deleteScholarship} onSubmit={confirmDelete}>
        <input type="hidden" name="id" value={id} />

        <button
          type="submit"
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100"
        >
          Delete
        </button>
      </form>
    </div>
  );
}
