import { useState, useEffect } from "react";

export default function InvoiceModal() {
  const [open, setOpen] = useState(false);

  // 🔒 Disable background scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  return (
    <>
      {/* Open Button */}
      <div className="text-center">
        <button
          onClick={() => setOpen(true)}
          className="py-3 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          Open Invoice
        </button>
      </div>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60"
          onClick={() => setOpen(false)} // backdrop click
        >
          {/* Stop closing when clicking inside modal */}
          <div
            className="relative bg-white rounded-xl shadow-xl w-full max-w-lg mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative min-h-[120px] bg-gray-900 rounded-t-xl flex justify-end p-3">
              <button
                onClick={() => setOpen(false)}
                className="size-8 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                ✕
              </button>
            </div>

            {/* Icon */}
            <div className="-mt-10 flex justify-center">
              <div className="size-14 rounded-full bg-white border flex items-center justify-center shadow">
                🧾
              </div>
            </div>

            {/* Body */}
            <div className="p-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-800">
                  Invoice from Home Mart
                </h3>
                <p className="text-sm text-gray-500">Invoice #3682303</p>
              </div>

              {/* Details */}
              <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500 uppercase text-xs">Amount paid</p>
                  <p className="font-medium">₹316.80</p>
                </div>
                <div>
                  <p className="text-gray-500 uppercase text-xs">Date paid</p>
                  <p className="font-medium">22 April 2025</p>
                </div>
              </div>

              {/* Summary */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase text-gray-700">
                  Summary
                </h4>
                <ul className="mt-3 border rounded-lg divide-y">
                  <li className="flex justify-between px-4 py-3 text-sm">
                    <span>Products</span>
                    <span>₹264.00</span>
                  </li>
                  <li className="flex justify-between px-4 py-3 text-sm">
                    <span>Tax</span>
                    <span>₹52.80</span>
                  </li>
                  <li className="flex justify-between px-4 py-3 text-sm font-semibold bg-gray-50">
                    <span>Total</span>
                    <span>₹316.80</span>
                  </li>
                </ul>
              </div>

              {/* Actions */}
              <div className="mt-6 flex justify-end gap-3">
                <button className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50">
                  Download PDF
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
                  Print
                </button>
              </div>

              {/* Footer */}
              <p className="mt-6 text-xs text-gray-500 text-center">
                Need help? Contact{" "}
                <span className="text-blue-600">support@homemart.com</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
