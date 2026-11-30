"use client";

import React from "react";
import QRCode from "react-qr-code";

export default function QuickAccess() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="glass-card glass-card-hover p-5 text-center">
        <h3 className="mb-4 text-sm font-semibold text-white">Resume PDF</h3>
        <div className="inline-block rounded-2xl bg-white p-2 shadow-lg">
          <QRCode value="https://manideeppippari.com/Manideep_Resume.pdf" size={110} />
        </div>
        <a
          href="/Manideep_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 block text-xs font-semibold text-sky-300 hover:text-sky-200"
        >
          Open resume directly
        </a>
      </div>

      <div className="glass-card glass-card-hover p-5 text-center">
        <h3 className="mb-4 text-sm font-semibold text-white">LinkedIn Profile</h3>
        <div className="inline-block rounded-2xl bg-white p-2 shadow-lg">
          <QRCode value="https://www.linkedin.com/in/manideep-pippari/" size={110} />
        </div>
        <a
          href="https://www.linkedin.com/in/manideep-pippari/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 block text-xs font-semibold text-sky-300 hover:text-sky-200"
        >
          Open LinkedIn directly
        </a>
      </div>
    </div>
  );
}
