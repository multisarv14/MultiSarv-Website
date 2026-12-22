// Turns a Firestore document change into an audit entry. No Firebase imports, so
// it can be tested without installing the functions dependencies.

const MAX_SUMMARY = 500;
const RETENTION_DAYS = 365;

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const short = (v) => (v === null ? null : JSON.stringify(v).slice(0, MAX_SUMMARY));

// Only the fields that changed, as a short before/after pair.
function changes(before, after) {
  const keys = Object.keys({ ...before, ...after }).filter((k) => !same(before?.[k], after?.[k]));
  const pick = (d) => (d ? Object.fromEntries(keys.filter((k) => k in d).map((k) => [k, d[k]])) : null);
  return { before: short(pick(before)), after: short(pick(after)) };
}

// Leads hold personal data: keep only the status, never name, email or message.
const leadSummary = (d) => (d ? short({ status: d.status ?? null }) : null);

// Returns { action, before, after }, or null when the change is not audited.
// `before` is null for a create, `after` is null for a delete.
export function describeChange(collection, before, after) {
  if (before && after && same(before, after)) return null;
  switch (collection) {
    case "users": {
      // A new or removed ordinary profile is not a permission change.
      const from = before?.role ?? "user";
      const to = after?.role ?? "user";
      if (from === to) return null;
      return { action: "permission.change", before: short({ role: from }), after: short({ role: to }) };
    }
    case "leads":
    case "contactForms":
      if (!before) return null; // public form submissions are not admin actions
      return { action: after ? "lead.update" : "lead.delete", before: leadSummary(before), after: leadSummary(after) };
    case "siteSettings":
    case "navigation":
      // These documents hold the published site shell, so writing one publishes it.
      return { action: after ? "publish" : "delete", ...changes(before, after) };
    case "settings":
      return { action: "settings.change", ...changes(before, after) };
    case "blogs": {
      const was = before?.published === true;
      const is = after?.published === true;
      const action = !after ? "blog.delete" : is ? "publish" : was ? "unpublish" : null;
      return action && { action, ...changes(before, after) };
    }
    default:
      return null;
  }
}

export function buildEntry({ eventId, collection, documentId, change, actor, now }) {
  return {
    logId: eventId,
    userId: actor.id,
    userName: actor.name,
    userRole: actor.role,
    authType: actor.authType,
    action: change.action,
    module: collection,
    documentId,
    before: change.before,
    after: change.after,
    timestamp: now,
    expireAt: new Date(now.getTime() + RETENTION_DAYS * 24 * 60 * 60 * 1000),
  };
}
