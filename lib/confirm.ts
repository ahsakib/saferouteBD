"use client"

import Swal from "sweetalert2"
import "sweetalert2/dist/sweetalert2.min.css"

export async function confirmDelete(
  title = "Delete this item?",
  text = "This action cannot be undone."
): Promise<boolean> {
  const res = await Swal.fire({
    title,
    text,
    icon: "warning",
    showCancelButton: true,
    focusCancel: true,
    reverseButtons: true,
    confirmButtonText: "Delete",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#ef4444", // red-500
    cancelButtonColor: "#6b7280", // gray-500
  })
  return res.isConfirmed
}

export async function notifySuccess(
  title = "Deleted!",
  text = "The item was removed successfully."
) {
  await Swal.fire({
    title,
    text,
    icon: "success",
    timer: 1400,
    showConfirmButton: false,
  })
}
