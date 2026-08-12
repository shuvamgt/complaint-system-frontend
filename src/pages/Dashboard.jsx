import OverviewCard from "../components/OverviewCard";
import { useContext, useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCheck,
  CircleDashed,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import userContext from "../context/UserContext";
import ComposeComplain from "../components/ComposeComplain";
import { getComplainCounts } from "../api/complain";

const Dashboard = () => {
  const [complainCount, setComplainCount] = useState({
    NOfTotal: 0,
    NOfPending: 0,
    NOfActive: 0,
    NOfFulfilled: 0,
  });
  const { user } = useContext(userContext);

  const getComplainCount = async () => {
    const counts = await getComplainCounts();
    if (!counts) {
      console.log("Failed to fetch complain counts.");
      return;
    }
    setComplainCount(counts);
  };

  useEffect(() => {
    getComplainCount();
  }, []);

  if (!user) {
    return null;
  }

  const overviewCards = [
    {
      number: complainCount.NOfTotal,
      heading: "Total Complaints",
      color: "indigo",
      icon: <MessageSquareText size={22} />,
    },
    {
      number: complainCount.NOfActive,
      heading: "In Progress",
      color: "yellow",
      icon: <CircleDashed size={22} />,
    },
    {
      number: complainCount.NOfPending,
      heading: "Pending Review",
      color: "red",
      icon: <AlertTriangle size={22} />,
    },
    {
      number: complainCount.NOfFulfilled,
      heading: "Resolved",
      color: "green",
      icon: <CheckCheck size={22} />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f8fd] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="overflow-hidden rounded-[26px] border border-[#0b1f3a]/10 bg-[#0b1f3a] p-6 text-white shadow-sm shadow-[#0b1f3a]/15 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/90 ring-1 ring-white/15">
                <Sparkles size={12} />
                Welcome back
              </div>

              <div>
                <p className="text-sm text-slate-300">Complaint portal</p>
                <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {user?.firstName} {user?.lastName}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-4 self-start rounded-2xl border border-white/10 bg-white/5 p-3 text-white">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-lg font-semibold text-[#0b1f3a] shadow-sm">
                {user?.firstName?.[0] || "U"}
                {user?.lastName?.[0] || "S"}
              </div>

              <div>
                <p className="text-sm text-slate-300">Profile</p>
                <p className="font-semibold text-white">{user?.role}</p>
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {overviewCards.map((card, index) => (
            <OverviewCard
              key={index}
              number={card.number}
              heading={card.heading}
              color={card.color}
              icon={card.icon}
            />
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-[28px] border border-sky-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-500">Status overview</p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">Complaint health</h2>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-[#edf5ff] px-3 py-1.5 text-sm font-medium text-[#0b1f3a]">
                <ShieldCheck size={16} />
                All systems active
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-sky-100 bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Action needed</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">{complainCount.NOfPending}</p>
              </div>

              <div className="rounded-2xl border border-sky-100 bg-slate-50 p-4">
                <p className="text-sm text-slate-500">In progress</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">{complainCount.NOfActive}</p>
              </div>

              <div className="rounded-2xl border border-sky-100 bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Resolved</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">{complainCount.NOfFulfilled}</p>
              </div>

              <div className="rounded-2xl border border-sky-100 bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Submitted</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">{complainCount.NOfTotal}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-sky-100 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Quick actions</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Need help?</h2>

            <div className="mt-6 space-y-3">
              <div className="rounded-2xl bg-[#edf5ff] p-4 text-[#0b1f3a]">
                <p className="text-sm font-semibold">Report a new issue</p>
                <p className="mt-1 text-sm text-[#234373]">Submit your complaint in a few seconds.</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 text-slate-700">
                <p className="text-sm font-semibold">Track progress</p>
                <p className="mt-1 text-sm text-slate-600">Monitor the status of active complaints.</p>
              </div>
              <div className="rounded-2xl bg-emerald-50 p-4 text-emerald-700">
                <p className="text-sm font-semibold">Resolved tickets</p>
                <p className="mt-1 text-sm text-emerald-600">Review fulfilled complaints and outcomes.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="w-full">
          <ComposeComplain />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
