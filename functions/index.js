// Cloud Function behind Firebase Hosting rewrites for /robots.txt and /sitemap.xml.
// Reads siteSettings/main.indexingEnabled live, so the owner's switch in core takes
// effect within the cache window (5 minutes) with no rebuild or redeploy.
"use strict";

const { onRequest } = require("firebase-functions/v2/https");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { handleSeoRequest } = require("./seo");
const routes = require("./routes.json");
const config = require("../firebase-applet-config.json");

initializeApp({ projectId: config.projectId });
const db = getFirestore(config.firestoreDatabaseId);

const store = {
  getIndexingEnabled: async () => (await db.doc("siteSettings/main").get()).get("indexingEnabled") === true,
  getPublishedBlogIds: async () => {
    const snap = await db.collection("blogs").get();
    return snap.docs.filter((d) => d.get("published") !== false && /^[A-Za-z0-9_-]{1,64}$/.test(d.id)).map((d) => d.id);
  },
  getNoindexKeys: async () => {
    const snap = await db.collection("pageSeo").where("noindex", "==", true).get();
    return new Set(snap.docs.map((d) => d.id));
  },
};

exports.seo = onRequest({ region: "us-central1", maxInstances: 3 }, async (req, res) => {
  const out = await handleSeoRequest(req.path, store, routes);
  res.status(out.status).set(out.headers).send(out.body);
});
