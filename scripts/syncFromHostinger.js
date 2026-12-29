import "dotenv/config";

/**
 * Pulls published questions from Hostinger MySQL (export-questions.php)
 * and pushes them into MongoDB via POST /api/questions/sync-from-hostinger.
 * Zero extra npm dependencies (uses Node 18+ built-in fetch).
 *
 * Env vars required:
 *   HOSTINGER_EXPORT_URL=https://sabjab.com/export-questions.php
 *   EDU_API_URL=https://api.sabjab.com
 *   EDU_SYNC_KEY=your-shared-secret
 */
const exportUrl = process.env.HOSTINGER_EXPORT_URL || "https://sabjab.com/export-questions.php";
const apiUrl = (process.env.EDU_API_URL || "https://api.sabjab.com").replace(/\/$/, "");
const syncKey = process.env.EDU_SYNC_KEY || "";
const updatedSince = process.env.SYNC_UPDATED_SINCE || "";

if (!syncKey) {
  console.error("EDU_SYNC_KEY is required.");
  process.exit(1);
}

const run = async () => {
  let page = 1;
  let totalPages = 1;
  let totalSynced = 0;

  while (page <= totalPages) {
    const url = new URL(exportUrl);
    url.searchParams.set("page", String(page));
    url.searchParams.set("limit", "100");
    url.searchParams.set("key", syncKey);
    if (updatedSince) url.searchParams.set("updatedSince", updatedSince);

    const res = await fetch(url.toString());
    if (!res.ok) throw new Error(`Hostinger export failed (${res.status})`);
    const data = await res.json();
    const questions = Array.isArray(data?.questions) ? data.questions : [];
    totalPages = Number(data?.totalPages) || 1;

    if (questions.length > 0) {
      const pushRes = await fetch(`${apiUrl}/api/questions/sync-from-hostinger`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-sync-key": syncKey,
        },
        body: JSON.stringify({ questions }),
      });
      if (!pushRes.ok) {
        const text = await pushRes.text();
        throw new Error(`Mongo sync failed (${pushRes.status}): ${text}`);
      }
      const pushed = await pushRes.json();
      totalSynced += Number(pushed?.upserted) || 0;
    }
    page += 1;
  }

  console.log(`✅ Synced ${totalSynced} questions from Hostinger MySQL -> MongoDB.`);
};

run().catch((err) => {
  console.error("Sync failed:", err.message);
  process.exit(1);
});
