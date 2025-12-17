import Link from "next/link";
import { notFound } from "next/navigation";
import { mockItems } from "../../mockData";

interface ItemDetailsPageProps {
  params: { id: string };
}

export default function ItemDetailsPage({ params }: ItemDetailsPageProps) {
  const item = mockItems.find((it) => it.id === params.id);

  if (!item) {
    return notFound();
  }

  const isClaimable = item.state === "listed" || item.state === "found";

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h1 className="jk-section-title">Item details</h1>
        <p className="jk-section-subtitle">
          Review non-sensitive details of this item before submitting a claim
          at the JKUSA office.
        </p>
      </header>

      <section className="jk-card">
        <div className="jk-card-inner space-y-4">
          <div className="flex flex-col gap-1">
            <span className="jk-badge-blue text-[11px] uppercase tracking-[0.16em]">
              {item.category.replace("-", " ")}
            </span>
            <h2 className="text-lg font-semibold text-slate-900">
              {item.title}
            </h2>
            <p className="text-sm text-slate-700">{item.description}</p>
          </div>

          <dl className="grid gap-4 sm:grid-cols-2 text-sm text-slate-700">
            <div>
              <dt className="font-semibold text-slate-800">Owner (initials)</dt>
              <dd>{item.ownerName ?? "Not displayed"}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-800">
                Reference / masked number
              </dt>
              <dd>{item.idNumberMasked ?? "Not displayed"}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-800">Location found</dt>
              <dd>{item.locationFound}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-800">Date found</dt>
              <dd>
                {new Date(item.dateFound).toLocaleDateString("en-KE", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </dd>
            </div>
          </dl>

          <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-3 text-xs sm:text-sm text-slate-700 space-y-1">
            <p>
              <span className="font-semibold">Important:</span> Exact ID
              numbers, card numbers and sensitive data are not shown here. Final
              verification is done physically at the JKUSA office.
            </p>
            <p>
              Retrieval fee is <span className="font-semibold">KES 200</span>.
              The finder receives a <span className="font-semibold">KES 50</span>{" "}
              coupon per item delivered.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {isClaimable ? (
              <Link
                href={`/claims/new?itemId=${item.id}`}
                className="inline-flex items-center justify-center rounded-full bg-sky-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-sky-900"
              >
                Start claim for this item
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex items-center justify-center rounded-full bg-slate-400 px-5 py-2.5 text-sm font-semibold text-white cursor-not-allowed"
              >
                Not available for new claims
              </button>
            )}
            <Link
              href="/search"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Back to search
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}


