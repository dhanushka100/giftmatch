"use client";

import { useState } from "react";

function clean(value: string) {
  return value.replace(/\\/g,"\\\\").replace(/[\r\n]+/g," ").replace(/,/g,"\\,").replace(/;/g,"\\;");
}

export function ReminderForm() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [days, setDays] = useState("7");
  const [annual, setAnnual] = useState(true);
  const [status, setStatus] = useState("");
  function download() {
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) { setStatus("Choose a valid birthday date."); return; }
    const start = new Date(date+"T00:00:00Z");
    if (Number.isNaN(start.getTime()) || start.toISOString().slice(0,10)!==date) { setStatus("Choose a valid birthday date."); return; }
    const end = new Date(start);
    end.setUTCDate(end.getUTCDate()+1);
    const label = name.trim() ? name.trim()+"’s birthday" : "Birthday";
    const stamp = new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z");
    const lines = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Giftly//Birthday Reminder//EN","CALSCALE:GREGORIAN","BEGIN:VEVENT","UID:"+crypto.randomUUID()+"@giftly.site","DTSTAMP:"+stamp,"DTSTART;VALUE=DATE:"+date.replace(/-/g,""),"DTEND;VALUE=DATE:"+end.toISOString().slice(0,10).replace(/-/g,""),"SUMMARY:"+clean(label),"DESCRIPTION:Plan a thoughtful gift.","TRANSP:TRANSPARENT"];
    if (annual) lines.push("RRULE:FREQ=YEARLY");
    lines.push("BEGIN:VALARM","TRIGGER:-P"+days+"D","ACTION:DISPLAY","DESCRIPTION:Time to plan a birthday gift.","END:VALARM","END:VEVENT","END:VCALENDAR");
    const blob = new Blob([lines.join("\r\n")+"\r\n"], {type:"text/calendar;charset=utf-8"});
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a"); anchor.href=url; anchor.download="giftly-birthday.ics"; document.body.append(anchor); anchor.click(); anchor.remove();
    window.setTimeout(()=>URL.revokeObjectURL(url),1000);
    setStatus("Calendar file created. Import it and verify your reminder settings.");
  }
  const field="mt-2 block w-full rounded-xl border border-[#dedbd2] bg-white p-3 text-base text-[#292d28] focus:outline-2 focus:outline-[#224b40]";
  return <form onSubmit={event=>{event.preventDefault();download();}} className="space-y-5 rounded-2xl border border-[#dedbd2] bg-white p-6">
    <label className="block font-semibold">Recipient name (optional)<input value={name} onChange={event=>setName(event.target.value)} maxLength={40} className={field} placeholder="e.g. Mom" /></label>
    <label className="block font-semibold">Next birthday<input type="date" required value={date} onChange={event=>setDate(event.target.value)} className={field} /></label>
    <label className="block font-semibold">Remind me before<select value={days} onChange={event=>setDays(event.target.value)} className={field}><option value="1">1 day</option><option value="3">3 days</option><option value="7">7 days</option><option value="14">14 days</option><option value="30">30 days</option></select></label>
    <label className="flex items-center gap-3"><input type="checkbox" checked={annual} onChange={event=>setAnnual(event.target.checked)} className="h-5 w-5 accent-[#224b40]" /> Repeat each year</label>
    <button type="submit" className="w-full rounded-xl bg-[#224b40] px-5 py-3 font-bold text-white">Download calendar reminder</button>
    {status && <p role="status" className="text-sm text-[#224b40]">{status}</p>}
  </form>;
}
