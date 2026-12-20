var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// worker.mjs
import crypto from "node:crypto";
import path from "node:path";
import { Buffer as Buffer2 } from "node:buffer";
var modules = {
  "./seed": /* @__PURE__ */ __name(function(module, exports, require3) {
    const courses = [
      ["COMP10001", "Foundations of Computing", "Computing and Information Systems"],
      ["COMP10002", "Foundations of Algorithms", "Computing and Information Systems"],
      ["COMP10003", "Media Computation", "Computing and Information Systems"],
      ["MATH10005", "Calculus 1", "Mathematics and Statistics"],
      ["MATH10006", "Calculus 2", "Mathematics and Statistics"],
      ["ECON10004", "Introductory Microeconomics", "Economics"],
      ["ECON10003", "Introductory Macroeconomics", "Economics"],
      ["PSYC10003", "Mind, Brain & Behaviour 1", "Psychology"],
      ["BLAW10001", "Principles of Business Law", "Law"]
    ].map(([code, name, discipline]) => ({ code, name, discipline, url: "https://handbook.unimelb.edu.au/subjects/" + code.toLowerCase() }));
    const buildings = [
      ["177", "Baillieu Library"],
      ["148a", "Arts West \u2013 North Wing"],
      ["148b", "Arts West \u2013 West Wing"],
      ["105", "FBE Building"],
      ["110", "The Spot"],
      ["144", "Kenneth Myer Building"],
      ["168", "Building 168"],
      ["189", "Building 189"],
      ["192", "David Caro Building"],
      ["290", "Melbourne Connect"]
    ].map(([id, name]) => ({ id, name, url: "https://maps.unimelb.edu.au/parkville/building/" + id }));
    const posts = [
      { id: "s1", code: "COMP10001", type: "Question", title: "How do you practise recursion effectively?", body: "I understand the examples in class but find it hard to trace recursive calls. What study methods helped you?", author: "Sample \xB7 Jamie", created: "2026-12-12T09:00:00Z", replies: [] },
      { id: "s2", code: "MATH10005", type: "Study buddy", title: "Online calculus revision group", body: "Looking for a few students to review concepts together online. Share your preferred times in a reply.", author: "Sample \xB7 Riley", created: "2026-12-11T09:00:00Z", replies: [] },
      { id: "s3", code: "ECON10004", type: "Study advice", title: "Tips for understanding supply and demand graphs", body: "Try explaining each shift in your own words before drawing the graph.", author: "Sample \xB7 Morgan", created: "2026-12-10T09:00:00Z", replies: [] }
    ];
    const resources = [
      { id: "r1", code: "COMP10001", type: "Cheatsheet", title: "Python practice checklist", body: "Review variables, loops and functions. Write a small program and explain each step in your own words.", author: "Sample \xB7 MelbSync", created: "2026-12-10T09:00:00Z", url: "https://docs.python.org/3/tutorial/" },
      { id: "r2", code: "MATH10005", type: "External link", title: "Khan Academy calculus", body: "Supplementary explanations for independent revision. Check your subject outline for scope.", author: "Sample \xB7 MelbSync", created: "2026-12-09T09:00:00Z", url: "https://www.khanacademy.org/math/calculus-1" }
    ];
    module.exports = { courses, buildings, posts, resources };
    const coordinates = { "177": [-37.7983, 144.9594], "148a": [-37.7976, 144.9594], "148b": [-37.7986, 144.9602], "105": [-37.80136, 144.95928], "110": [-37.8016, 144.9587], "192": [-37.7969, 144.964], "290": [-37.8002, 144.9648], "189": [-37.79932, 144.96332] };
    for (const b of buildings) if (coordinates[b.id]) {
      b.lat = coordinates[b.id][0];
      b.lon = coordinates[b.id][1];
    }
    for (const b of buildings) {
      if (b.id === "144") {
        b.lat = -37.7982;
        b.lon = 144.9584;
      }
      if (b.id === "168") {
        b.lat = -37.799;
        b.lon = 144.9628;
      }
    }
    for (const c of require3("./commerce").courses) {
      const existing = courses.find((x) => x.code === c.code);
      if (existing) Object.assign(existing, c);
      else courses.push(c);
    }
    const commerceExamples = {
      posts: [
        { id: "demo-commerce-1", code: "ACCT10001", type: "Question", title: "How do you link the three financial statements?", body: "I can follow individual entries. What practice method helps you see how a transaction affects multiple statements?", author: "Sample \xB7 Casey", created: "2026-12-13T09:00:00Z", replies: [] },
        { id: "demo-commerce-2", code: "ECON10004", type: "Study buddy", title: "Online microeconomics revision group", body: "Looking for a small online group to practise drawing market diagrams and explain our reasoning.", author: "Sample \xB7 Taylor", created: "2026-12-14T09:00:00Z", replies: [] }
      ],
      resources: [
        { id: "demo-commerce-r1", code: "ECON10004", type: "Cheatsheet", title: "Market diagram revision checklist", body: "Draw supply and demand. Label the equilibrium. Change one determinant, redraw the affected curve, and explain the new equilibrium.", author: "Sample \xB7 MelbSync", created: "2026-12-13T09:00:00Z" },
        { id: "demo-commerce-r2", code: "ACCT10001", type: "Student notes", title: "Accounting equation practice", body: "Invent a transaction for a small business. Identify the affected accounts and check that assets equal liabilities plus equity.", author: "Sample \xB7 MelbSync", created: "2026-12-12T09:00:00Z" }
      ]
    };
    module.exports.commerceExamples = commerceExamples;
  }, "./seed"),
  "./commerce": /* @__PURE__ */ __name(function(module, exports, require3) {
    const disciplines = ["Accounting", "Finance", "Economics", "Business Analytics", "Actuarial Studies", "Management", "Marketing", "Business Law", "International Business", "Commerce Core"];
    const courses = require3("./commerce-catalogue.json").map((c) => ({
      ...c,
      url: "https://handbook.unimelb.edu.au/2027/subjects/" + c.code.toLowerCase()
    }));
    module.exports = { disciplines, courses };
  }, "./commerce"),
  "./subject-catalogue": /* @__PURE__ */ __name(function(module, exports, require3) {
    const catalogue = require3("./subject-overviews.json");
    function validOverride(info, code) {
      return !!catalogue[code] && !!info && /\b2027\b/.test(info.term || "") && info.source === "https://handbook.unimelb.edu.au/2027/subjects/" + code.toLowerCase();
    }
    __name(validOverride, "validOverride");
    function withOverrides(overrides = {}) {
      const result = { ...catalogue };
      for (const [code, info] of Object.entries(overrides)) {
        if (!catalogue[code] || !validOverride(info, code)) continue;
        result[code] = { ...catalogue[code], ...info, components: info.assessment ? [] : catalogue[code].components };
      }
      return result;
    }
    __name(withOverrides, "withOverrides");
    module.exports = { withOverrides, validOverride };
  }, "./subject-catalogue"),
  "./archive": /* @__PURE__ */ __name(function(module, exports, require3) {
    module.exports = {
      COMP10001: { year: 2016, coordinators: "Christopher Leckie, Tim Baldwin", overview: "Introduction to programming and basic algorithmic problem solving.", assessment: [["Project", 30], ["Mid-semester test", 10], ["Workshop assignment", 10], ["Final exam", 50]] },
      ECON10004: { year: 2016, coordinators: "Nahid Khan, Nisvan Erkal", overview: "Introduction to microeconomic theory and policy, including markets and welfare.", assessment: [["Final exam", 60], ["Multiple-choice test", 5], ["Assignments", 25], ["Tutorial participation", 10]] }
    };
  }, "./archive"),
  "./opportunities": /* @__PURE__ */ __name(function(module, exports, require3) {
    module.exports = [
      { id: "club-css", type: "Clubs", title: "Commerce Students Society", organiser: "Commerce Students Society", area: "Commerce", description: "A commerce student society connecting students and industry.", url: "https://umsu.unimelb.edu.au/buddy-up/clubs/clubs-listing/join/6501/", kind: "Club directory", checked: "2026-12-15" },
      { id: "club-bass", type: "Clubs", title: "Business Analytics Students Society", organiser: "BASS", area: "Business Analytics", description: "A student society focused on business analytics and related learning opportunities.", url: "https://umsu.unimelb.edu.au/oweek/join/group/10450/", kind: "Club directory", checked: "2026-12-15" },
      { id: "club-asa", type: "Clubs", title: "Accounting Students Association", organiser: "Accounting Students Association", area: "Accounting", description: "Accounting-related student society. Check UMSU for membership and current activities.", url: "https://umsu.unimelb.edu.au/buddy-up/clubs/clubs-listing/", kind: "Club directory", checked: "2026-12-15" },
      { id: "jobs-careers", type: "Jobs", title: "Careers Online \xB7 Jobs Board", organiser: "University of Melbourne", area: "All commerce", description: "Official entry point for internships, graduate programs and other jobs. Sign in to check current listings and eligibility.", url: "https://students.unimelb.edu.au/careers/find-a-job", kind: "Official directory", checked: "2026-12-15" },
      { id: "events-internships", type: "Events", title: "Internships and Jobs Series", organiser: "University of Melbourne", area: "All commerce", description: "Explore the university\u2019s careers workshops and employer events. Check the official page for dates and registration.", url: "https://students.unimelb.edu.au/careers/internships-and-jobs-series", kind: "Official series", checked: "2026-12-15" }
    ];
  }, "./opportunities"),
  "./community": /* @__PURE__ */ __name(function(module, exports, require3) {
    const crypto2 = require3("node:crypto");
    const commerce = require3("./commerce");
    const catalogue = require3("./subject-catalogue");
    const newId = /* @__PURE__ */ __name(() => crypto2.randomUUID(), "newId");
    const now = /* @__PURE__ */ __name(() => (/* @__PURE__ */ new Date()).toISOString(), "now");
    function initialise(db) {
      if (!db.subjectInfo) db.subjectInfo = {};
      if (!Array.isArray(db.groups)) db.groups = [];
      if (!Array.isArray(db.groupApplications)) db.groupApplications = [];
      if (!Array.isArray(db.educatorApplications)) db.educatorApplications = [];
      if (!db.groupModelVersion) {
        for (const g of db.groups) {
          g.id = g.id || g.code || newId();
          g.codes = g.codes || [g.code].filter(Boolean);
          g.legacy = true;
          const c = commerce.courses.find((c2) => c2.code === g.code);
          const joined = db.users.some((u) => (u.joined || []).includes(g.id));
          const standard = c && !g.announcement && (g.title === c.name + " Community" || g.title?.endsWith(" Community") && g.description === "A student space for questions, notes and study discussion about " + g.code + ".");
          if (standard && !joined) {
            g.autoArchived = true;
            g.archived = true;
          } else if (!g.archived) {
            for (const item of [...db.posts, ...db.resources]) if (!item.groupId && item.code === g.code) item.groupId = g.id;
          }
        }
        db.groupModelVersion = 1;
      }
    }
    __name(initialise, "initialise");
    function isCommerce(c) {
      return commerce.disciplines.includes(c.discipline);
    }
    __name(isCommerce, "isCommerce");
    function canManage(u, g) {
      return !!u && (!!u.isAdmin || g.ownerId === u.id);
    }
    __name(canManage, "canManage");
    function publicWorkspace(db, u) {
      const joined = /* @__PURE__ */ __name((x) => x.joined || [], "joined");
      return {
        profiles: db.users.map((x) => ({ id: x.id, name: x.name, major: x.shareProfile === true ? x.major : "", secondMajor: x.shareProfile === true ? x.secondMajor || "" : "", interests: x.shareCareerInterests === true ? x.interests || [] : [], courses: x.shareCourses === true ? x.courses || [] : [], headline: x.shareProfile === true ? x.headline || "" : "", bio: x.shareProfile === true ? x.bio || "" : "", shareCommunityAvatar:!!x.shareCommunityAvatar, avatar: x.shareCommunityAvatar === true || x.shareProfile === true ? x.avatar || "" : "", cover: x.shareProfile === true ? x.cover || "" : "", educator: !!x.educator })),
        disciplines: commerce.disciplines,
        subjectInfo: catalogue.withOverrides(db.subjectInfo),
        groups: db.groups.filter((g) => !g.archived || u?.isAdmin || canManage(u, g)).map((g) => ({
          id: g.id,
          code: g.code || "",
          codes: g.codes || [],
          title: g.title,
          description: g.description,
          announcement: g.announcement || "",
          archived: !!g.archived,
          ownerId: g.ownerId || "",
          ownerName: db.users.find((x) => x.id === g.ownerId)?.name || "Site administration",
          legacy: !!g.legacy,
          canManage: canManage(u, g),
          memberCount: db.users.filter((x) => joined(x).includes(g.id)).length,
          members: db.users.filter((x) => joined(x).includes(g.id)).map((x) => ({ id: x.id, name: x.name, major: x.shareProfile === true ? x.major : "" })),
          ...canManage(u, g) ? { managerMembers: db.users.filter((x) => joined(x).includes(g.id)).map((x) => ({ id: x.id, name: x.name })) } : {}
        })),
        posts: db.posts.filter((p) => !p.hidden),
        resources: db.resources.filter((r) => !r.hidden).map((r) => r.type === "Cheat list" ? { ...r, type: "Cheatsheet" } : r.type === "Study guide" ? { ...r, type: ["r1", "demo-commerce-r1"].includes(r.id) ? "Cheatsheet" : "Other" } : r),
        groupApplications: db.groupApplications.filter((a) => u && (u.isAdmin || a.uid === u.id)).map((a) => ({ ...a, applicant: db.users.find((x) => x.id === a.uid)?.name || "Student" })),
        educatorApplications: db.educatorApplications.filter((a) => u && (u.isAdmin || a.uid === u.id)).map((a) => ({ ...a, applicant: db.users.find((x) => x.id === a.uid)?.name || "Applicant" })),
        ...u?.isAdmin ? { educators: db.users.filter((x) => x.educator).map((x) => ({ id: x.id, name: x.name })), moderation: (db.reports || []).map((r) => {
          const target = [...db.posts, ...db.resources].find((x) => x.id === r.target);
          return {
            ...r,
            preview: r.target?.startsWith("contact:") ? "Private contact \xB7 " + (db.users.find((x) => x.id === r.target.slice(8))?.name || "Account") : target?.title || "Content unavailable",
            targetKind: db.posts.some((x) => x.id === r.target) ? "post" : db.resources.some((x) => x.id === r.target) ? "resource" : r.target?.startsWith("contact:") ? "contact" : "unknown",
            excerpt: target?.body?.slice(0, 500) || "",
            hidden: !!target?.hidden,
            reviewer: db.users.find((x) => x.id === r.resolvedBy)?.name || ""
          };
        }) } : {}
      };
    }
    __name(publicWorkspace, "publicWorkspace");
    function groupFields(b, { text, validCode }) {
      const title = text(b.title, 120), description = text(b.description, 1e3), announcement = text(b.announcement, 3e3);
      const codes = [...new Set((Array.isArray(b.codes) ? b.codes : []).map((c) => text(c, 12).toUpperCase()))];
      if (!title || !description || !codes.length || codes.length > 12 || codes.some((c) => !validCode(c))) throw Error("Enter a name, description and 1\u201312 valid course codes");
      return { title, description, announcement, codes };
    }
    __name(groupFields, "groupFields");
    function createGroup(db, uid, fields) {
      const g = { id: newId(), ...fields, ownerId: uid, archived: false, created: now() };
      db.groups.unshift(g);
      const owner = db.users.find((x) => x.id === uid);
      if (owner) owner.joined = [.../* @__PURE__ */ new Set([...owner.joined || [], g.id])];
      return g;
    }
    __name(createGroup, "createGroup");
    function handle(db, u, b, helpers) {
      const { text, validCode } = helpers, a = b.action;
      if (a === "joinGroup") {
        const g = db.groups.find((g2) => g2.id === b.id && !g2.archived);
        if (!g) throw Error("Group unavailable");
        const joined = u.joined || [];
        if (joined.includes(g.id) && g.ownerId === u.id) throw Error("Group owners cannot leave their own group");
        u.joined = joined.includes(g.id) ? joined.filter((x) => x !== g.id) : [...joined, g.id];
        return true;
      }
      if (a === "applyEducator") {
        const reason = text(b.reason, 1e3);
        if (u.educator || !reason) throw Error("Enter your teaching background");
        if (db.educatorApplications.some((x) => x.uid === u.id && x.status === "pending")) throw Error("Application already pending");
        db.educatorApplications.unshift({ id: newId(), uid: u.id, reason, status: "pending", created: now() });
        return true;
      }
      if (a === "createGroup" || a === "applyGroup") {
        const fields = groupFields(b, helpers);
        if (a === "createGroup") {
          if (!u.isAdmin && !u.educator) throw Error("Apply for a group first");
          createGroup(db, u.id, fields);
        } else {
          if (db.groupApplications.some((x) => x.uid === u.id && x.status === "pending" && x.title.toLowerCase() === fields.title.toLowerCase())) throw Error("Application already pending");
          db.groupApplications.unshift({ id: newId(), uid: u.id, ...fields, status: "pending", created: now() });
        }
        return true;
      }
      if (a === "reviewGroupApplication" || a === "reviewEducatorApplication" || a === "setEducator") {
        if (!u.isAdmin) throw Error("Administrator access required");
        if (a === "setEducator") {
          const target = db.users.find((x) => x.id === b.uid);
          if (!target) throw Error("User not found");
          target.educator = !!b.enabled;
          return true;
        }
        const list = a === "reviewGroupApplication" ? db.groupApplications : db.educatorApplications;
        const req = list.find((x) => x.id === b.id && x.status === "pending");
        if (!req) throw Error("Application unavailable");
        if (!["approved", "rejected"].includes(b.status)) throw Error("Invalid decision");
        if (b.status === "approved") {
          const target = db.users.find((x) => x.id === req.uid);
          if (!target) throw Error("Applicant unavailable");
          if (a === "reviewGroupApplication") createGroup(db, req.uid, { title: req.title, description: req.description, announcement: req.announcement, codes: req.codes });
          else target.educator = true;
        }
        req.status = b.status;
        req.reviewed = now();
        return true;
      }
      if (a === "manageGroup" || a === "removeGroupMember") {
        const g = db.groups.find((x) => x.id === b.id);
        if (!g || !canManage(u, g)) throw Error("Group manager access required");
        if (a === "manageGroup") {
          Object.assign(g, groupFields(b, helpers));
          if (u.isAdmin && typeof b.archived === "boolean") g.archived = b.archived;
        } else {
          const target = db.users.find((x) => x.id === b.uid);
          if (!target || target.id === g.ownerId) throw Error("Member cannot be removed");
          target.joined = (target.joined || []).filter((id) => id !== g.id);
        }
        return true;
      }
      if (!["editGroup", "editSubjectInfo", "resolveReport", "restoreReportedContent"].includes(a)) return false;
      if (!u.isAdmin && !(a === "editSubjectInfo" && helpers.canEditSubject)) throw Error("Administrator access required");
      if (a === "editSubjectInfo") {
        const info = { term: text(b.term, 40), overview: text(b.overview, 3e3), overviewZh: text(b.overviewZh, 3e3), teaching: text(b.teaching, 500), assessment: text(b.assessment, 2e3), source: text(b.source, 1e3), checked: text(b.checked, 10) };
        if (!validCode(b.code) || !catalogue.validOverride(info, b.code)) throw Error("Use the matching 2027 University Handbook subject URL and year");
        db.subjectInfo[b.code] = info;
      }
      if (a === "editGroup") throw Error("Use group management");
      if (a === "restoreReportedContent") {
        const report = (db.reports || []).find((r) => r.id === b.id && r.decision === "hidden");
        const target = report && [...db.posts, ...db.resources].find((x) => x.id === report.target);
        if (!target) throw Error("Content unavailable");
        target.hidden = false;
        report.decision = "restored";
        report.restoredAt = now();
        report.restoredBy = u.id;
      }
      if (a === "resolveReport") {
        const report = (db.reports || []).find((r) => r.id === b.id);
        if (!report || report.resolved) throw Error("Report unavailable or already resolved");
        if (b.hide) {
          if (report.target?.startsWith("contact:")) {
            const u2 = db.users.find((x) => x.id === report.target.slice(8));
            if (u2) u2.contactSuspended = true;
            else throw Error("Contact unavailable");
          } else {
            const target = [...db.posts, ...db.resources].find((x) => x.id === report.target);
            if (target) target.hidden = true;
            else throw Error("Content unavailable");
          }
        }
        report.resolved = true;
        report.resolvedAt = now();
        report.resolvedBy = u.id;
        report.decision = b.hide ? report.target?.startsWith("contact:") ? "restricted" : "hidden" : "dismissed";
      }
      return true;
    }
    __name(handle, "handle");
    module.exports = { initialise, publicWorkspace, handle, isCommerce, canManage };
  }, "./community"),
  "./social": /* @__PURE__ */ __name(function(module, exports, require3) {
    const crypto2 = require3("node:crypto");
    function createSocial(db, key) {
      const state = /* @__PURE__ */ __name(() => db.social ||= { requests: [], friends: [], threads: [], blocks: [] }, "state");
      const uid = /* @__PURE__ */ __name(() => crypto2.randomUUID(), "uid"), now = /* @__PURE__ */ __name(() => (/* @__PURE__ */ new Date()).toISOString(), "now");
      const digest2 = /* @__PURE__ */ __name((purpose, id) => crypto2.createHmac("sha256", key).update("melbsync-social:" + purpose + ":" + id).digest("hex"), "digest");
      const handle = /* @__PURE__ */ __name((id, anon) => (anon ? "a_" : "p_") + digest2(anon ? "anonymous-contact" : "public-contact", id), "handle");
      const alias = /* @__PURE__ */ __name((id) => "Anonymous " + digest2("alias", id).slice(0, 8).toUpperCase(), "alias");
      const user = /* @__PURE__ */ __name((id) => db.users.find((u) => u.id === id), "user");
      const identity = /* @__PURE__ */ __name((id, anon = false) => {
        const u = user(id);
        return u ? { name: anon ? alias(id) : u.name, handle: handle(id, anon), anonymous: !!anon } : null;
      }, "identity");
      function resolve(h) {
        if (typeof h !== "string" || !/^[ap]_[a-f0-9]{64}$/.test(h)) return null;
        for (const u of db.users) for (const anon of [false, true]) if (handle(u.id, anon) === h) return { id: u.id, anon };
        return null;
      }
      __name(resolve, "resolve");
      const blocked = /* @__PURE__ */ __name((a, b) => !!user(a)?.contactSuspended || !!user(b)?.contactSuspended || state().blocks.some((x) => x.by === a && x.target === b || x.by === b && x.target === a), "blocked");
      const friend = /* @__PURE__ */ __name((a, b) => state().friends.find((x) => x.a === a && x.b === b || x.a === b && x.b === a), "friend");
      const thread = /* @__PURE__ */ __name((a, b) => state().threads.find((x) => x.a === a && x.b === b || x.a === b && x.b === a), "thread");
      const privacy = /* @__PURE__ */ __name((u) => ({ friendPolicy: u.friendPolicy === "none" ? "none" : "everyone", dmPolicy: ["requests", "friends", "none"].includes(u.dmPolicy) ? u.dmPolicy : "requests", allowAnonymous: u.allowAnonymous !== false }), "privacy");
      function allowed(from, to, fromAnon, kind) {
        const p = privacy(user(to));
        return !blocked(from, to) && (!fromAnon || p.allowAnonymous) && (kind === "friend" ? p.friendPolicy === "everyone" : p.dmPolicy === "requests" || p.dmPolicy === "friends" && !!friend(from, to));
      }
      __name(allowed, "allowed");
      function target(u, h) {
        const t = resolve(h);
        if (!t || t.id === u.id || blocked(u.id, t.id)) throw Error("Contact unavailable");
        return t;
      }
      __name(target, "target");
      function card(u, h) {
        const t = target(u, h), raw = friend(u.id, t.id), rawThread = thread(u.id, t.id);
        const f = raw && (raw.a === t.id ? raw.aAnon : raw.bAnon) === t.anon ? raw : null;
        const th = rawThread && (rawThread.a === t.id ? rawThread.aAnon : rawThread.bAnon) === t.anon ? rawThread : null;
        return {
          ...identity(t.id, t.anon),
          profileId: !t.anon ? t.id : "",
          isFriend: !!f,
          threadId: th?.id || "",
          canFriend: !raw && allowed(u.id, t.id, false, "friend"),
          canMessage: !!th || !rawThread && allowed(u.id, t.id, false, "dm"),
          pending: state().requests.some((r) => r.status === "pending" && (r.from === u.id && r.to === t.id || r.from === t.id && r.to === u.id))
        };
      }
      __name(card, "card");
      function authored(item, viewer) {
        const { uid: authorId, ...rest } = item;
        if (!authorId) return rest;
        const who = identity(authorId, !!item.anonymous);
        return {
          ...rest,
          author: who?.name || item.author,
          authorHandle: who?.handle || "",
          mine: authorId === viewer?.id,
          ...!item.anonymous && user(authorId) ? { authorId } : {}
        };
      }
      __name(authored, "authored");
      function snapshot(u) {
        const s = state(), id = u.id;
        const req = s.requests.filter((r) => r.status === "pending" && (r.from === id || r.to === id) && !blocked(r.from, r.to)).map((r) => ({
          id: r.id,
          kind: r.kind,
          incoming: r.to === id,
          created: r.created,
          person: identity(r.from === id ? r.to : r.from, r.from === id ? r.toAnon : r.fromAnon),
          ...r.kind === "dm" ? { message: r.message } : {}
        }));
        const friends = s.friends.filter((f) => (f.a === id || f.b === id) && !blocked(f.a, f.b)).map((f) => ({
          id: f.id,
          person: identity(f.a === id ? f.b : f.a, f.a === id ? f.bAnon : f.aAnon),
          myAnonymous: f.a === id ? f.aAnon : f.bAnon
        }));
        const threads = s.threads.filter((t) => (t.a === id || t.b === id) && !blocked(t.a, t.b)).map((t) => ({
          id: t.id,
          person: identity(t.a === id ? t.b : t.a, t.a === id ? t.bAnon : t.aAnon),
          myAnonymous: t.a === id ? t.aAnon : t.bAnon,
          unread: t.messages.slice(t.read?.[id] || 0).filter((m) => m.from !== id).length,
          messages: t.messages.map((m) => ({ id: m.id, own: m.from === id, body: m.body, created: m.created })),
          updated: t.updated
        }));
        return { requests: req, friends, threads, blocks: s.blocks.filter((b) => b.by === id).map((b) => ({ id: b.id, person: identity(b.target, !!b.targetAnon) })), privacy: privacy(u) };
      }
      __name(snapshot, "snapshot");
      function handleAction(u, b, text, rate) {
        const a = b.action;
        if (!a.startsWith("social")) return false;
        const s = state();
        if (a === "socialPrivacy") {
          if (!["everyone", "none"].includes(b.friendPolicy) || !["requests", "friends", "none"].includes(b.dmPolicy)) throw Error("Invalid privacy settings");
          u.friendPolicy = b.friendPolicy;
          u.dmPolicy = b.dmPolicy;
          u.allowAnonymous = b.allowAnonymous === true;
          return true;
        }
        if (a === "socialUnblock") {
          const block = s.blocks.find((x) => x.id === b.id && x.by === u.id);
          if (!block) throw Error("Contact unavailable");
          s.blocks = s.blocks.filter((x) => x !== block);
          return true;
        }
        if (a === "socialBlock") {
          const t = target(u, b.handle);
          s.blocks.push({ id: uid(), by: u.id, target: t.id, targetAnon: t.anon });
          for (const r of s.requests) if (r.status === "pending" && (r.from === u.id && r.to === t.id || r.from === t.id && r.to === u.id)) r.status = "closed";
          return true;
        }
        if (a === "socialReport") {
          const t = target(u, b.handle), reason = text(b.reason, 500);
          if (!reason) throw Error("Enter a reason");
          (db.reports ||= []).push({ id: uid(), target: "contact:" + t.id, reason, uid: u.id, created: now(), resolved: false });
          return true;
        }
        if (a === "socialRequest") {
          const t = target(u, b.handle), kind = b.kind, fromAnon = b.anonymous === true;
          if (!["friend", "dm"].includes(kind) || !allowed(u.id, t.id, fromAnon, kind)) throw Error("Contact requests are disabled");
          if (!rate("social-request:" + u.id, 15, 36e5)) throw Error("Too many requests. Try again later");
          if (kind === "friend" && friend(u.id, t.id)) throw Error("Already friends");
          if (kind === "dm" && thread(u.id, t.id)) throw Error("Conversation already exists");
          if (s.requests.some((r) => r.status === "pending" && r.kind === kind && (r.from === u.id && r.to === t.id || r.from === t.id && r.to === u.id))) throw Error("Request already pending");
          const message = kind === "dm" ? text(b.message, 2e3) : "";
          if (kind === "dm" && !message) throw Error("Enter a message");
          s.requests.push({ id: uid(), kind, from: u.id, to: t.id, fromAnon, toAnon: t.anon, message, status: "pending", created: now() });
          return true;
        }
        if (a === "socialRespond") {
          const r = s.requests.find((x) => x.id === b.id && x.to === u.id && x.status === "pending");
          if (!r || blocked(r.from, r.to) || typeof b.accept !== "boolean") throw Error("Request unavailable");
          r.status = b.accept ? "accepted" : "declined";
          if (b.accept && r.kind === "friend" && !friend(r.from, r.to)) s.friends.push({ id: uid(), a: r.from, b: r.to, aAnon: r.fromAnon, bAnon: r.toAnon });
          if (b.accept && r.kind === "dm" && !thread(r.from, r.to)) s.threads.push({ id: uid(), a: r.from, b: r.to, aAnon: r.fromAnon, bAnon: r.toAnon, messages: [{ id: uid(), from: r.from, body: r.message, created: r.created }], updated: now() });
          return true;
        }
        if (a === "socialCancel") {
          const r = s.requests.find((x) => x.id === b.id && x.from === u.id && x.status === "pending");
          if (!r) throw Error("Request unavailable");
          r.status = "cancelled";
          return true;
        }
        if (a === "socialUnfriend") {
          const f = s.friends.find((x) => (x.a === u.id || x.b === u.id) && x.id === b.id);
          if (!f) throw Error("Contact unavailable");
          s.friends = s.friends.filter((x) => x !== f);
          return true;
        }
        if (a === "socialReveal") {
          const t = s.threads.find((x) => x.id === b.id && (x.a === u.id || x.b === u.id));
          const f = b.handle ? friend(u.id, target(u, b.handle).id) : t && friend(t.a, t.b);
          if (!t && !f) throw Error("Contact unavailable");
          if (t && blocked(t.a, t.b)) throw Error("Contact unavailable");
          if (t) {
            if (t.a === u.id) t.aAnon = false;
            else t.bAnon = false;
          }
          if (f) {
            if (f.a === u.id) f.aAnon = false;
            else f.bAnon = false;
            const related = thread(f.a, f.b);
            if (related) {
              if (related.a === u.id) related.aAnon = false;
              else related.bAnon = false;
            }
          }
          return true;
        }
        if (a === "socialRead") {
          const t = s.threads.find((x) => x.id === b.id && (x.a === u.id || x.b === u.id));
          if (!t || blocked(t.a, t.b)) throw Error("Conversation unavailable");
          const index = t.messages.findIndex((m) => m.id === b.messageId);
          if (index < 0) throw Error("Message unavailable");
          t.read ||= {};
          t.read[u.id] = Math.max(t.read[u.id] || 0, index + 1);
          return true;
        }
        if (a === "socialMessage") {
          const t = s.threads.find((x) => x.id === b.id && (x.a === u.id || x.b === u.id)), body = text(b.message, 2e3);
          if (!t || !body || blocked(t.a, t.b)) throw Error("Conversation unavailable");
          if (!rate("social-message:" + u.id, 60, 6e4)) throw Error("Too many messages. Try again later");
          t.messages.push({ id: uid(), from: u.id, body, created: now() });
          t.updated = now();
          return true;
        }
        if (a === "socialFriendMessage") {
          const t = target(u, b.handle), f = friend(u.id, t.id), body = text(b.message, 2e3);
          if (!f || (f.a === t.id ? f.aAnon : f.bAnon) !== t.anon || !body || !allowed(u.id, t.id, f.a === u.id ? f.aAnon : f.bAnon, "dm")) throw Error("Conversation unavailable");
          if (!rate("social-message:" + u.id, 60, 6e4)) throw Error("Too many messages. Try again later");
          let th = thread(u.id, t.id);
          if (!th) {
            th = { id: uid(), a: f.a, b: f.b, aAnon: f.aAnon, bAnon: f.bAnon, messages: [], updated: now() };
            s.threads.push(th);
          }
          th.messages.push({ id: uid(), from: u.id, body, created: now() });
          th.updated = now();
          return true;
        }
        throw Error("Unknown social action");
      }
      __name(handleAction, "handleAction");
      return { identity, authored, snapshot, card, handle, alias, handleAction, privacy };
    }
    __name(createSocial, "createSocial");
    module.exports = { createSocial };
  }, "./social"),
  "./polls": /* @__PURE__ */ __name(function(module, exports, require3) {
    const crypto2 = require3("node:crypto");
    const now = /* @__PURE__ */ __name(() => (/* @__PURE__ */ new Date()).toISOString(), "now");
    function voterToken(key, pid, uid) {
      return crypto2.createHmac("sha256", key).update(pid + ":" + uid).digest("hex");
    }
    __name(voterToken, "voterToken");
    function publicPoll(p, u, key) {
      const counts = p.options.map((_, i) => Object.values(p.votes || {}).filter((v) => v === i).length);
      const total = counts.reduce((a, b) => a + b, 0);
      return {
        id: p.id,
        code: p.code,
        title: p.title,
        description: p.description,
        options: p.options,
        author: p.author,
        created: p.created,
        closes: p.closes || "",
        closed: !!p.closes && Date.now() >= Date.parse(p.closes),
        myVote: u && Object.hasOwn(p.votes || {}, voterToken(key, p.id, u.id)) ? p.votes[voterToken(key, p.id, u.id)] : null,
        results: total >= 3 ? { counts, total } : null,
        canDelete: !!u && (u.id === p.uid || u.isAdmin)
      };
    }
    __name(publicPoll, "publicPoll");
    function handle(db, u, b, { text, validCode, pollKey }) {
      if (!["createPoll", "votePoll", "deletePoll"].includes(b.action)) return false;
      db.polls ||= [];
      if (b.action === "createPoll") {
        const title = text(b.title, 120), description = text(b.description, 1e3);
        const options = Array.isArray(b.options) ? b.options.map((x) => text(x, 80)).filter(Boolean) : [];
        if (!validCode(b.code) || !title || options.length < 2 || options.length > 10 || new Set(options.map((x) => x.toLowerCase())).size !== options.length) throw Error("Enter a course, question and 2\u201310 unique options");
        let closes = "";
        if (b.closes) {
          const t = Date.parse(b.closes);
          if (!Number.isFinite(t) || t <= Date.now()) throw Error("Choose a future closing time");
          closes = new Date(t).toISOString();
        }
        db.polls.unshift({ id: crypto2.randomUUID(), uid: u.id, author: u.name, code: b.code, title, description, options, closes, created: now(), votes: {} });
      } else {
        const p = db.polls.find((x) => x.id === b.id);
        if (!p) throw Error("Poll not found");
        if (b.action === "deletePoll") {
          if (p.uid !== u.id && !u.isAdmin) throw Error("Permission denied");
          db.polls = db.polls.filter((x) => x.id !== p.id);
        } else {
          if (p.closes && Date.now() >= Date.parse(p.closes)) throw Error("Voting has closed");
          if (!Number.isInteger(b.option) || b.option < 0 || b.option >= p.options.length) throw Error("Invalid option");
          p.votes ||= {};
          p.votes[voterToken(pollKey, p.id, u.id)] = b.option;
        }
      }
      return true;
    }
    __name(handle, "handle");
    module.exports = { publicPoll, handle };
  }, "./polls"),
  "./reactions": /* @__PURE__ */ __name(function(module, exports, require3) {
    const crypto2 = require3("node:crypto");
    function reactionTarget(db, kind, id) {
      if (kind === "post") return db.posts.find((x) => x.id === id && !x.hidden);
      if (kind === "reply") return db.posts.filter((x) => !x.hidden).flatMap((x) => x.replies || []).find((x) => x.id === id);
      if (kind === "resource") return db.resources.find((x) => x.id === id && !x.hidden);
      if (kind === "review") return db.reviews.find((x) => x.id === id);
      if (kind === "guide") return db.guides?.[id];
    }
    __name(reactionTarget, "reactionTarget");
    function createReactions(db) {
      const targets = /* @__PURE__ */ __name((kind, id) => reactionTarget(db, kind, id), "targets");
      function summary(kind, id, user) {
        const voters = db.reactions?.[kind + ":" + id] || [];
        return { count: voters.length, active: !!user && voters.includes(user.id) };
      }
      __name(summary, "summary");
      function toggle(kind, id, user) {
        if (!user || typeof id !== "string" || !targets(kind, id)) throw Error("Content unavailable");
        const key = kind + ":" + id, all = db.reactions ||= {}, voters = all[key] || [];
        const removing = voters.includes(user.id), target = targets(kind, id);
        all[key] = removing ? voters.filter((x) => x !== user.id) : [...voters, user.id];
        db.reactionEvents ||= [];
        if (removing) db.reactionEvents = db.reactionEvents.filter((e) => !(e.kind === kind && e.target === id && e.actor === user.id));
        else if (target.uid && target.uid !== user.id) db.reactionEvents.push({ id: crypto2.randomUUID(), kind, target: id, actor: user.id, created: (/* @__PURE__ */ new Date()).toISOString() });
        if (!all[key].length) delete all[key];
        return summary(kind, id, user);
      }
      __name(toggle, "toggle");
      return { summary, toggle };
    }
    __name(createReactions, "createReactions");
    module.exports = { createReactions, reactionTarget };
  }, "./reactions"),
  "./notifications": /* @__PURE__ */ __name(function(module, exports, require3) {
    const crypto2 = require3("node:crypto");
    const { reactionTarget } = require3("./reactions");
    const HOUR = 36e5, DAY = 24 * HOUR;
    const digest2 = /* @__PURE__ */ __name((s) => crypto2.createHash("sha256").update(s).digest("hex").slice(0, 32), "digest");
    function melbourneStamp(value) {
      if (typeof value !== "string") return NaN;
      if (value.length !== 10 && value.length !== 16) return Date.parse(value);
      const m = /^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)$/.exec(value.length === 10 ? value + "T09:00" : value);
      if (!m) return NaN;
      const target = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
      let stamp = target;
      const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Australia/Melbourne", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
      for (let i = 0; i < 3; i++) {
        const p = Object.fromEntries(fmt.formatToParts(new Date(stamp)).filter((x) => x.type !== "literal").map((x) => [x.type, Number(x.value)]));
        stamp += target - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
      }
      return stamp;
    }
    __name(melbourneStamp, "melbourneStamp");
    function melbourneDay(stamp) {
      return new Intl.DateTimeFormat("sv-SE", { timeZone: "Australia/Melbourne", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(stamp));
    }
    __name(melbourneDay, "melbourneDay");
    function list(db, u, clock = Date.now()) {
      if (!u) return [];
      const items = [], read = new Set(u.notificationReadIds || []);
      if (u.replyNotifications !== false) {
        for (const p of db.posts || []) {
          if (p.hidden) continue;
          let participated = p.uid === u.id;
          for (const r of p.replies || []) {
            if (r.uid === u.id) {
              participated = true;
              continue;
            }
            if (participated) items.push({
              id: "reply:" + r.id,
              kind: "reply",
              title: p.title,
              actor: r.author || "Student",
              detail: String(r.body || "").slice(0, 240),
              created: r.created,
              target: p.id,
              replyId: r.id
            });
          }
        }
      }
      for (const e of db.reactionEvents || []) {
        const t = reactionTarget(db, e.kind, e.target);
        if (!t || t.uid !== u.id || e.actor === u.id || !(db.reactions?.[e.kind + ":" + e.target] || []).includes(e.actor)) continue;
        const parent = e.kind === "reply" ? (db.posts || []).find((p) => !p.hidden && (p.replies || []).some((r) => r.id === e.target)) : null;
        if (e.kind === "reply" && !parent) continue;
        const actor = (db.users || []).find((x) => x.id === e.actor)?.name || "Student";
        items.push({
          id: "like:" + e.id,
          kind: "like",
          actor,
          title: parent?.title || t.title || (e.kind === "review" ? t.code + " review" : "Your contribution"),
          detail: String(t.body || "").slice(0, 160),
          created: e.created,
          targetKind: e.kind,
          target: parent?.id || t.id,
          ...parent ? { replyId: e.target } : {},
          ...e.kind === "review" ? { code: t.code } : {}
        });
      }
      for (const e of [...u.canvas?.events || [], ...u.examEvents || [], ...u.deadlines || []]) {
        const due = melbourneStamp(e.date), left = due - clock;
        if (!Number.isFinite(due) || left > DAY || left < -7 * DAY) continue;
        const tier = left <= HOUR ? "1h" : "24h", created = due - (tier === "1h" ? HOUR : DAY);
        items.push({
          id: "deadline:" + digest2(e.id + "|" + e.date + "|" + tier),
          kind: "deadline",
          title: e.title,
          detail: left <= 0 ? "Deadline passed" : tier === "1h" ? "Due within 1 hour" : "Due within 24 hours",
          created: new Date(created).toISOString(),
          day: melbourneDay(due),
          date: e.date
        });
      }
      for (const c of u.canvas?.changes || []) {
        const created = c.changedAt || u.canvas.lastSynced;
        if (!created) continue;
        const stamp = melbourneStamp(c.date);
        items.push({
          id: "change:" + digest2(c.id + "|" + c.previous + "|" + c.date),
          kind: "change",
          title: c.title + " \xB7 deadline changed",
          detail: c.previous + " \u2192 " + c.date,
          created,
          day: Number.isFinite(stamp) ? melbourneDay(stamp) : ""
        });
      }
      const unique = /* @__PURE__ */ new Map();
      for (const item of items) {
        if (!item.created || !Number.isFinite(Date.parse(item.created))) continue;
        item.read = read.has(item.id) || item.kind === "reply" && !!u.notificationsRead && item.created <= u.notificationsRead;
        unique.set(item.id, item);
      }
      return [...unique.values()].sort((a, b) => b.created.localeCompare(a.created)).slice(0, 100);
    }
    __name(list, "list");
    function markRead(db, u, id) {
      const items = list(db, u);
      if (id && !items.some((n) => n.id === id)) throw Error("Notification unavailable");
      const ids = id ? [id] : items.map((n) => n.id);
      u.notificationReadIds = [.../* @__PURE__ */ new Set([...u.notificationReadIds || [], ...ids])].slice(-5e3);
      if (!id) u.notificationsRead = (/* @__PURE__ */ new Date()).toISOString();
    }
    __name(markRead, "markRead");
    module.exports = { list, markRead, melbourneStamp };
  }, "./notifications"),
  "./auth-mail": /* @__PURE__ */ __name(function(module, exports, require3) {
    const crypto2 = require3("node:crypto");
    function emailPolicy(env) {
      const restricted = env.NODE_ENV === "production" || env.UNIMELB_ONLY === "true";
      const exceptions = new Set(String(env.TEACHER_ALLOWED_EMAILS || "").split(/[,\n]/).map((x) => x.trim().toLowerCase()).filter((x) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x)));
      return { restricted, allowsEmail(value) {
        if (typeof value !== "string" || value.length > 254) return false;
        const email = value.trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false;
        return !restricted || email.split("@")[1] === "student.unimelb.edu.au" || exceptions.has(email);
      } };
    }
    __name(emailPolicy, "emailPolicy");
    function authConfig(env = process.env) {
      const production = env.NODE_ENV === "production", key = env.RESEND_API_KEY || "", from = env.MAIL_FROM || "";
      if (!!key !== !!from) throw Error("Set both RESEND_API_KEY and MAIL_FROM");
      let origin = "";
      if (env.PUBLIC_ORIGIN) {
        const u = new URL(env.PUBLIC_ORIGIN);
        if (!["http:", "https:"].includes(u.protocol) || u.username || u.password || u.pathname !== "/" || u.search || u.hash) throw Error("PUBLIC_ORIGIN must be an origin");
        origin = u.origin;
      }
      if (key && !origin) throw Error("PUBLIC_ORIGIN is required for email links");
      if (production && (!key || !origin.startsWith("https://"))) throw Error("Production requires HTTPS PUBLIC_ORIGIN and email configuration");
      return { production, enabled: !!key, origin, key, from, ...emailPolicy(env) };
    }
    __name(authConfig, "authConfig");
    const tokenHash = /* @__PURE__ */ __name((t) => crypto2.createHash("sha256").update(t).digest("hex"), "tokenHash");
    function codeHash(key, userId, code) {
      return crypto2.createHmac("sha256", key).update("melbsync-email-code:" + userId + ":" + code).digest("hex");
    }
    __name(codeHash, "codeHash");
    function issueCode(db, userId, key, now = Date.now()) {
      if (!key) throw Error("Email service is not configured");
      db.emailCodes = (db.emailCodes || []).filter((x) => x.windowEnd > now);
      let item = db.emailCodes.find((x) => x.id === userId);
      if (item && (now - item.sentAt < 6e4 || item.sends >= 5)) return null;
      const code = String(crypto2.randomInt(1e6)).padStart(6, "0");
      if (!item) {
        item = { id: userId, windowEnd: now + 15 * 6e4, sends: 0 };
        db.emailCodes.push(item);
      }
      Object.assign(item, { hash: codeHash(key, userId, code), expires: now + 10 * 6e4, attempts: 0, sentAt: now, sends: item.sends + 1 });
      return code;
    }
    __name(issueCode, "issueCode");
    function checkCode(db, userId, key, code, now = Date.now()) {
      const item = (db.emailCodes || []).find((x) => x.id === userId);
      if (!item || !key || typeof code !== "string" || !/^\d{6}$/.test(code) || item.expires <= now || item.attempts >= 5) return false;
      item.attempts++;
      const valid = crypto2.timingSafeEqual(Buffer2.from(item.hash, "hex"), Buffer2.from(codeHash(key, userId, code), "hex"));
      if (valid) db.emailCodes = db.emailCodes.filter((x) => x !== item);
      return valid;
    }
    __name(checkCode, "checkCode");
    function issueToken(db, userId, purpose) {
      const token = crypto2.randomBytes(32).toString("hex"), now = Date.now();
      db.authTokens = (db.authTokens || []).filter((t) => t.expires > now && !(t.userId === userId && t.purpose === purpose));
      db.authTokens.push({ hash: tokenHash(token), userId, purpose, expires: now + (purpose === "verify" ? 864e5 : 36e5) });
      return token;
    }
    __name(issueToken, "issueToken");
    function consumeToken(db, token, purpose) {
      if (typeof token !== "string" || !/^[a-f0-9]{64}$/.test(token)) throw Error("Invalid or expired link");
      const hash = tokenHash(token), item = (db.authTokens || []).find((t) => t.hash === hash && t.purpose === purpose && t.expires > Date.now());
      if (!item) throw Error("Invalid or expired link");
      db.authTokens = db.authTokens.filter((t) => t !== item);
      return item.userId;
    }
    __name(consumeToken, "consumeToken");
    async function sendLink(config, email, purpose, token) {
      const url = config.origin + "/#" + purpose + "=" + token;
      const subject = purpose === "verifyCode" ? "Your MelbSync verification code" : purpose === "verify" ? "Verify your MelbSync email" : "Reset your MelbSync password";
      const message = purpose === "verifyCode" ? subject + "\n\n" + token + "\n\nThis code expires in 10 minutes." : subject + "\n\n" + url;
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: "Bearer " + config.key, "Content-Type": "application/json" },
        body: JSON.stringify({ from: config.from, to: [email], subject, text: message + "\n\nIf you did not request this, ignore this email." }),
        signal: AbortSignal.timeout(15e3)
      });
      if (!response.ok) throw Error("Email delivery is temporarily unavailable");
    }
    __name(sendLink, "sendLink");
    module.exports = { authConfig, emailPolicy, issueToken, consumeToken, issueCode, checkCode, sendLink };
  }, "./auth-mail"),
  "./canvas-calendar": /* @__PURE__ */ __name(function(module, exports, require3) {
    const crypto2 = require3("node:crypto");
    const HOST = "canvas.lms.unimelb.edu.au", INTERVAL = 30 * 60 * 1e3, MAX_BYTES = 5 * 1024 * 1024;
    function validateFeed(value) {
      let url;
      try {
        url = new URL(String(value || "").replace(/^webcal:/i, "https:"));
      } catch {
        throw Error("Enter a valid Canvas iCal subscription URL");
      }
      if (url.protocol !== "https:" || url.hostname !== HOST || url.port || url.username || url.password || url.hash || !/^\/feeds\/calendars\/[A-Za-z0-9_-]+\.ics$/.test(url.pathname) || url.href.length > 1500)
        throw Error("Use the University of Melbourne Canvas Calendar Feed URL");
      return url.href;
    }
    __name(validateFeed, "validateFeed");
    function seal(value, key) {
      const iv = crypto2.randomBytes(12), cipher = crypto2.createCipheriv("aes-256-gcm", key, iv);
      const body = Buffer2.concat([cipher.update(value, "utf8"), cipher.final()]);
      return [iv, cipher.getAuthTag(), body].map((b) => b.toString("base64")).join(".");
    }
    __name(seal, "seal");
    function unseal(value, key) {
      const [iv, tag, body] = value.split(".").map((s) => Buffer2.from(s, "base64"));
      const cipher = crypto2.createDecipheriv("aes-256-gcm", key, iv);
      cipher.setAuthTag(tag);
      return Buffer2.concat([cipher.update(body), cipher.final()]).toString("utf8");
    }
    __name(unseal, "unseal");
    function publicCalendar(c) {
      return c ? { connected: true, lastSynced: c.lastSynced || "", error: c.error || "", events: c.events || [], changes: c.changes || [] } : { connected: false, events: [], changes: [] };
    }
    __name(publicCalendar, "publicCalendar");
    function publicIPv4(ip) {
      const n = ip.split(".").map(Number), [a, b, c] = n;
      return n.length === 4 && n.every((x) => Number.isInteger(x) && x >= 0 && x <= 255) && a !== 0 && a !== 10 && a !== 127 && a < 224 && !(a === 100 && b >= 64 && b <= 127) && !(a === 169 && b === 254) && !(a === 172 && b >= 16 && b <= 31) && !(a === 192 && (b === 168 || b === 0 || b === 2)) && !(a === 198 && (b === 18 || b === 19 || b === 51)) && !(a === 203 && b === 0 && c === 113);
    }
    __name(publicIPv4, "publicIPv4");
    async function fetchFeed(value) {
      const url = validateFeed(value);
      const response = await fetch(url, { redirect: "manual", headers: { Accept: "text/calendar, text/plain;q=0.8" }, signal: AbortSignal.timeout(15e3) });
      if (response.status !== 200 || !response.body) throw Error("Canvas feed is unavailable. Check the subscription link.");
      const reader = response.body.getReader(), chunks = [];
      let size = 0;
      for (; ; ) {
        const { done, value: value2 } = await reader.read();
        if (done) break;
        size += value2.length;
        if (size > MAX_BYTES) {
          await reader.cancel();
          throw Error("Calendar feed is too large");
        }
        chunks.push(Buffer2.from(value2));
      }
      return Buffer2.concat(chunks).toString("utf8");
    }
    __name(fetchFeed, "fetchFeed");
    function unescapeText(s) {
      return (s || "").replace(/\\([nN,;\\])/g, (_, c) => c.toLowerCase() === "n" ? "\n" : c);
    }
    __name(unescapeText, "unescapeText");
    function zoneParts(date, zone) {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(date);
      return Object.fromEntries(parts.filter((p) => p.type !== "literal").map((p) => [p.type, Number(p.value)]));
    }
    __name(zoneParts, "zoneParts");
    function dateValue(value, params) {
      const m = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?$/.exec(value || "");
      if (!m) return null;
      const [, y, mo, d, h, mi, s, z] = m;
      if (h == null) return { date: y + "-" + mo + "-" + d, allDay: true };
      let stamp = Date.UTC(+y, +mo - 1, +d, +h, +mi, +(s || 0));
      if (!z) {
        const zone = (/TZID=([^;]+)/i.exec(params) || [])[1] || "Australia/Melbourne";
        try {
          const target = stamp;
          for (let i = 0; i < 3; i++) {
            const p = zoneParts(new Date(stamp), zone);
            stamp += target - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
          }
        } catch {
          return null;
        }
      }
      if (!Number.isFinite(stamp)) return null;
      return { date: new Date(stamp).toISOString(), allDay: false };
    }
    __name(dateValue, "dateValue");
    function parseCalendar(raw) {
      if (!/^\s*(?:\uFEFF)?BEGIN:VCALENDAR/m.test(raw) || !/END:VCALENDAR/.test(raw)) throw Error("Invalid iCalendar file");
      const lines = raw.replace(/\r\n/g, "\n").replace(/\n[ \t]/g, "").split("\n");
      let block = null;
      const events = /* @__PURE__ */ new Map();
      for (const line of lines) {
        if (line === "BEGIN:VEVENT") {
          block = {};
          continue;
        }
        if (line === "END:VEVENT" && block) {
          const start = block.DTSTART || block.DUE, parsed = start && dateValue(start.value, start.params);
          if (parsed && block.SUMMARY && block.STATUS?.value !== "CANCELLED") {
            const title = unescapeText(block.SUMMARY.value).slice(0, 200), sourceUrl = block.URL?.value || "";
            let url = "";
            try {
              const x = new URL(sourceUrl);
              if (x.protocol === "https:" && x.hostname === HOST && !x.username && !x.password) url = x.href;
            } catch {
            }
            const uid = crypto2.createHash("sha256").update(block.UID?.value || title + "|" + start.value).digest("hex").slice(0, 32);
            const code = (title + " " + (block.CATEGORIES?.value || "")).match(/\b[A-Z]{4}\d{5}\b/i)?.[0]?.toUpperCase() || "";
            const kind = /quiz/i.test(title + " " + url) ? "Quiz" : /exam|test/i.test(title) ? "Exam / test" : /assignment/i.test(url + " " + title) ? "Assignment" : "Event";
            events.set(uid, { id: "canvas:" + uid, title, code, kind, ...parsed, url, location: unescapeText(block.LOCATION?.value).slice(0, 250) });
          }
          block = null;
          continue;
        }
        if (!block) continue;
        const i = line.indexOf(":");
        if (i < 0) continue;
        const [name, ...params] = line.slice(0, i).split(";");
        if (["UID", "SUMMARY", "DTSTART", "DUE", "URL", "STATUS", "CATEGORIES", "LOCATION"].includes(name.toUpperCase()))
          block[name.toUpperCase()] = { params: params.join(";"), value: line.slice(i + 1).trim() };
      }
      return [...events.values()].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 1e3);
    }
    __name(parseCalendar, "parseCalendar");
    async function sync(calendar, key) {
      const events = parseCalendar(await fetchFeed(unseal(calendar.feed, key)));
      const previous = new Map((calendar.events || []).map((e) => [e.id, e]));
      const changes = calendar.lastSynced ? events.filter((e) => previous.has(e.id) && previous.get(e.id).date !== e.date).map((e) => ({ id: e.id, title: e.title, previous: previous.get(e.id).date, date: e.date })).slice(0, 30) : [];
      const pending = new Map((calendar.changes || []).map((c) => [c.id, { ...c, changedAt: c.changedAt || calendar.lastSynced }]));
      for (const c of changes) {
        const prior = pending.get(c.id);
        pending.set(c.id, { ...c, previous: prior?.previous || c.previous, changedAt: (/* @__PURE__ */ new Date()).toISOString() });
      }
      return { events, changes: [...pending.values()].slice(-30), lastSynced: (/* @__PURE__ */ new Date()).toISOString(), error: "" };
    }
    __name(sync, "sync");
    function importExams(raw) {
      if (typeof raw !== "string" || Buffer2.byteLength(raw, "utf8") > 1024 * 1024) throw Error("Use an iCalendar file under 1 MB");
      const parsed = parseCalendar(raw);
      if (!parsed.length) throw Error("No dated events found in the calendar file");
      return parsed.map((e) => ({ id: e.id.replace("canvas:", "exam:"), title: e.title, code: e.code, kind: "Exam / test", date: e.date, allDay: e.allDay, location: e.location }));
    }
    __name(importExams, "importExams");
    module.exports = { INTERVAL, validateFeed, seal, publicCalendar, sync, importExams };
  }, "./canvas-calendar"),
  "./public/resource-types": /* @__PURE__ */ __name(function(module, exports, require3) {
    const RESOURCE_TYPES = ["Student notes", "Lecture", "Tutorial", "Sample / exam", "Cheatsheet", "Practice material", "External link", "Other"];
    if (typeof module !== "undefined" && module.exports) module.exports = RESOURCE_TYPES;
  }, "./public/resource-types"),
  "./commerce-catalogue.json": /* @__PURE__ */ __name(function(module) {
    module.exports = [
      {
        "code": "ACCT10001",
        "name": "Accounting Reports and Analysis",
        "discipline": "Accounting",
        "level": 1,
        "sourceYear": 2027
      },
      {
        "code": "ACCT10002",
        "name": "Introductory Financial Accounting",
        "discipline": "Accounting",
        "level": 1,
        "sourceYear": 2027
      },
      {
        "code": "ACCT20001",
        "name": "Accounting for Management Decisions",
        "discipline": "Accounting",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ACCT20002",
        "name": "Intermediate Financial Accounting",
        "discipline": "Accounting",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ACCT20004",
        "name": "Accounting for Corporate Entities",
        "discipline": "Accounting",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ACCT20007",
        "name": "Accounting Information: Risks & Controls",
        "discipline": "Accounting",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ACCT20008",
        "name": "Accounting Information for Reporting",
        "discipline": "Accounting",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ACCT30001",
        "name": "Analysis of Firms & Financial Statements",
        "discipline": "Accounting",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACCT30002",
        "name": "Organisational Performance Management",
        "discipline": "Accounting",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACCT30004",
        "name": "Assurance, Risk and Control",
        "discipline": "Accounting",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACCT30006",
        "name": "Financial Analysis and Valuation",
        "discipline": "Accounting",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACCT30007",
        "name": "Special Topics in Accounting",
        "discipline": "Accounting",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACCT30011",
        "name": "International Accounting Study Program",
        "discipline": "Accounting",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACCT30012",
        "name": "Reporting for Sustainability",
        "discipline": "Accounting",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACCT30013",
        "name": "Contemporary Issues in Reporting",
        "discipline": "Accounting",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACCT30014",
        "name": "Business Forensics and Fraud",
        "discipline": "Accounting",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACCT30015",
        "name": "Accounting Information: Risks & Controls",
        "discipline": "Accounting",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACTL10001",
        "name": "Introduction to Actuarial Studies",
        "discipline": "Actuarial Studies",
        "level": 1,
        "sourceYear": 2027
      },
      {
        "code": "ACTL20001",
        "name": "Introductory Financial Mathematics",
        "discipline": "Actuarial Studies",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ACTL20003",
        "name": "Stochastic Techniques in Insurance",
        "discipline": "Actuarial Studies",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ACTL20004",
        "name": "Topics in Actuarial Studies",
        "discipline": "Actuarial Studies",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ACTL20005",
        "name": "Intermediate Financial Mathematics",
        "discipline": "Actuarial Studies",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ACTL20006",
        "name": "Survival Models",
        "discipline": "Actuarial Studies",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ACTL30001",
        "name": "Actuarial Modelling I",
        "discipline": "Actuarial Studies",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACTL30002",
        "name": "Actuarial Modelling II",
        "discipline": "Actuarial Studies",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACTL30003",
        "name": "Contingencies",
        "discipline": "Actuarial Studies",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACTL30004",
        "name": "Actuarial Statistics",
        "discipline": "Actuarial Studies",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACTL30006",
        "name": "Intermediate Financial Mathematics",
        "discipline": "Actuarial Studies",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACTL30007",
        "name": "Actuarial Modelling III",
        "discipline": "Actuarial Studies",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACTL30008",
        "name": "Actuarial Analytics and Data I",
        "discipline": "Actuarial Studies",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACTL30009",
        "name": "Advanced Financial Mathematics",
        "discipline": "Actuarial Studies",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACTL30010",
        "name": "Actuarial Analytics and Data II",
        "discipline": "Actuarial Studies",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACTL30011",
        "name": "Actuarial Practice and Control I",
        "discipline": "Actuarial Studies",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ACTL30012",
        "name": "Actuarial Practice and Control II",
        "discipline": "Actuarial Studies",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "BLAW10001",
        "name": "Principles of Business Law",
        "discipline": "Business Law",
        "level": 1,
        "sourceYear": 2027
      },
      {
        "code": "BLAW10002",
        "name": "Free Speech and Media Law",
        "discipline": "Business Law",
        "level": 1,
        "sourceYear": 2027
      },
      {
        "code": "BLAW20001",
        "name": "Principles of Company Law",
        "discipline": "Business Law",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "BLAW20002",
        "name": "Digital Platform Regulation",
        "discipline": "Business Law",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "BLAW20003",
        "name": "Consumer Protection Law",
        "discipline": "Business Law",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "BLAW30002",
        "name": "Principles of Taxation Law I",
        "discipline": "Business Law",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "BLAW30003",
        "name": "Principles of Taxation Law II",
        "discipline": "Business Law",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "BUSA20001",
        "name": "Visualisation and Data Wrangling",
        "discipline": "Business Analytics",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "BUSA30000",
        "name": "Business Judgement",
        "discipline": "Business Analytics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "BUSA30001",
        "name": "Business Case Analysis",
        "discipline": "Business Analytics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "CMCE10002",
        "name": "Foundations of Business Analytics",
        "discipline": "Business Analytics",
        "level": 1,
        "sourceYear": 2027
      },
      {
        "code": "CMCE20001",
        "name": "Commerce Internship",
        "discipline": "Commerce Core",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "CMCE30002",
        "name": "Business Data Governance and Ethics",
        "discipline": "Business Analytics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "CMCE30003",
        "name": "Machine Learning & AI for Business",
        "discipline": "Business Analytics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "CMCE30004",
        "name": "Unstructured Data Analytics for Business",
        "discipline": "Business Analytics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "CMCE30005",
        "name": "Business Analytics Challenge",
        "discipline": "Business Analytics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECOM20001",
        "name": "Econometrics 1",
        "discipline": "Economics",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ECOM30001",
        "name": "Basic Econometrics",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECOM30002",
        "name": "Econometrics 2",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECOM30003",
        "name": "Applied Microeconometric Modelling",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECOM30004",
        "name": "Time Series Analysis and Forecasting",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON10003",
        "name": "Introductory Macroeconomics",
        "discipline": "Economics",
        "level": 1,
        "sourceYear": 2027
      },
      {
        "code": "ECON10004",
        "name": "Introductory Microeconomics",
        "discipline": "Economics",
        "level": 1,
        "sourceYear": 2027
      },
      {
        "code": "ECON10005",
        "name": "Quantitative Methods 1",
        "discipline": "Business Analytics",
        "level": 1,
        "sourceYear": 2027
      },
      {
        "code": "ECON10006",
        "name": "Introductory Economics",
        "discipline": "Economics",
        "level": 1,
        "sourceYear": 2027
      },
      {
        "code": "ECON20001",
        "name": "Intermediate Macroeconomics",
        "discipline": "Economics",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ECON20002",
        "name": "Intermediate Microeconomics",
        "discipline": "Economics",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ECON20003",
        "name": "Quantitative Methods 2",
        "discipline": "Business Analytics",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ECON20004",
        "name": "Environmental Economics and Policy",
        "discipline": "Economics",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ECON20005",
        "name": "Competition and Strategy",
        "discipline": "Economics",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ECON20006",
        "name": "Business Economics and e-Commerce",
        "discipline": "Economics",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ECON20007",
        "name": "Globalisation and the World Economy",
        "discipline": "Economics",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ECON20008",
        "name": "Australian Economic History",
        "discipline": "Economics",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ECON20011",
        "name": "Sports Economics",
        "discipline": "Economics",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ECON20013",
        "name": "Generating the Wealth of Nations",
        "discipline": "Economics",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ECON20014",
        "name": "Seminar in Economics and Commerce A",
        "discipline": "Economics",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "ECON30001",
        "name": "International Trade Policy",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30002",
        "name": "Economic Development",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30003",
        "name": "Industrial Economics",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30005",
        "name": "Money and Banking",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30006",
        "name": "Labour Economics",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30007",
        "name": "Economics of Food Markets",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30008",
        "name": "History of Economic Thought",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30009",
        "name": "Macroeconomics",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30010",
        "name": "Microeconomics",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30011",
        "name": "Economics of Energy & Transport Systems",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30013",
        "name": "Economic Analysis and Policy",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30016",
        "name": "The Economics of Taxation",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30017",
        "name": "Organisations, Economics and Incentives",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30018",
        "name": "Economics of the Law",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30019",
        "name": "Behavioural Economics",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30020",
        "name": "Mathematical Economics",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30022",
        "name": "Experimental Economics",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30023",
        "name": "Health Economics",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30024",
        "name": "Economics of Financial Markets",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30025",
        "name": "Computational Economics and Business",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30029",
        "name": "International Macroeconomics",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30030",
        "name": "Topics in Asian Economic History",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "ECON30031",
        "name": "Agriculture, Water & Forestry Economics",
        "discipline": "Economics",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "FNCE10002",
        "name": "Principles of Finance",
        "discipline": "Finance",
        "level": 1,
        "sourceYear": 2027
      },
      {
        "code": "FNCE20002",
        "name": "Management of Financial Institutions",
        "discipline": "Finance",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "FNCE20003",
        "name": "Introductory Personal Finance",
        "discipline": "Finance",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "FNCE20005",
        "name": "Corporate Financial Decision Making",
        "discipline": "Finance",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "FNCE20006",
        "name": "Financial Markets and Institutions",
        "discipline": "Finance",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "FNCE30001",
        "name": "Investments",
        "discipline": "Finance",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "FNCE30003",
        "name": "International Finance",
        "discipline": "Finance",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "FNCE30006",
        "name": "Entrepreneurial Finance",
        "discipline": "Finance",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "FNCE30007",
        "name": "Derivative Securities",
        "discipline": "Finance",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "FNCE30008",
        "name": "Street Finance",
        "discipline": "Finance",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "FNCE30009",
        "name": "Ethics in Finance",
        "discipline": "Finance",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "FNCE30010",
        "name": "Algorithmic Trading",
        "discipline": "Finance",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "FNCE30011",
        "name": "Essentials of Corporate Valuation",
        "discipline": "Finance",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "FNCE30013",
        "name": "Essentials of Sustainable Investing",
        "discipline": "Finance",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "FNCE30014",
        "name": "Machine Learning in Finance",
        "discipline": "Finance",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "FNCE30015",
        "name": "Behavioural Finance",
        "discipline": "Finance",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "IBUS20006",
        "name": "Doing Business in the Asia-Pacific",
        "discipline": "International Business",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "IBUS20007",
        "name": "International Business Experience",
        "discipline": "International Business",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "IBUS30002",
        "name": "International Corporate Governance",
        "discipline": "International Business",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MGMT10002",
        "name": "Principles of Management",
        "discipline": "Management",
        "level": 1,
        "sourceYear": 2027
      },
      {
        "code": "MGMT10003",
        "name": "Organisation and Management",
        "discipline": "Management",
        "level": 1,
        "sourceYear": 2027
      },
      {
        "code": "MGMT20001",
        "name": "Organisational Behaviour",
        "discipline": "Management",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "MGMT20002",
        "name": "Managing Processes and Projects",
        "discipline": "Management",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "MGMT20004",
        "name": "Managing People at Work",
        "discipline": "Management",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "MGMT20005",
        "name": "Business Decision Analysis",
        "discipline": "Management",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "MGMT20009",
        "name": "Managing Employee Relations",
        "discipline": "Management",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "MGMT20012",
        "name": "Business Case Analysis",
        "discipline": "Management",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "MGMT30004",
        "name": "Managing Globally",
        "discipline": "Management",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MGMT30006",
        "name": "Managing Entrepreneurship and Innovation",
        "discipline": "Management",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MGMT30008",
        "name": "Managing Sustainably",
        "discipline": "Management",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MGMT30011",
        "name": "Managing Supply Chain Networks",
        "discipline": "Management",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MGMT30012",
        "name": "Management Consulting",
        "discipline": "Management",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MGMT30013",
        "name": "Managing for Competitive Advantage",
        "discipline": "Management",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MGMT30015",
        "name": "Managing Work and Your Career",
        "discipline": "Management",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MGMT30017",
        "name": "Global Management Consulting",
        "discipline": "Management",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MGMT30019",
        "name": "The Future of Work",
        "discipline": "Management",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MGMT30020",
        "name": "Analytics for Supply Chain & Operations",
        "discipline": "Management",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MGMT30021",
        "name": "Human Resource Analytics",
        "discipline": "Management",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MGMT30022",
        "name": "Business Negotiations",
        "discipline": "Management",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MGMT30023",
        "name": "Managing Employee Relations",
        "discipline": "Management",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MKTG10001",
        "name": "Principles of Marketing",
        "discipline": "Marketing",
        "level": 1,
        "sourceYear": 2027
      },
      {
        "code": "MKTG20001",
        "name": "Consumer Behaviour",
        "discipline": "Marketing",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "MKTG20004",
        "name": "Market and Business Research",
        "discipline": "Marketing",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "MKTG20006",
        "name": "Brand Management",
        "discipline": "Marketing",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "MKTG20007",
        "name": "Entrepreneurship and Product Innovation",
        "discipline": "Marketing",
        "level": 2,
        "sourceYear": 2027
      },
      {
        "code": "MKTG30003",
        "name": "Service and Relationship Marketing",
        "discipline": "Marketing",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MKTG30006",
        "name": "Retailing",
        "discipline": "Marketing",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MKTG30007",
        "name": "Marketing and Society",
        "discipline": "Marketing",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MKTG30008",
        "name": "Neuromarketing",
        "discipline": "Marketing",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MKTG30009",
        "name": "Digital Marketing",
        "discipline": "Marketing",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MKTG30010",
        "name": "Advertising and Promotions",
        "discipline": "Marketing",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MKTG30012",
        "name": "Business and Marketing Ethics",
        "discipline": "Marketing",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MKTG30013",
        "name": "Strategic Marketing",
        "discipline": "Marketing",
        "level": 3,
        "sourceYear": 2027
      },
      {
        "code": "MKTG30014",
        "name": "Data Driven Marketing",
        "discipline": "Marketing",
        "level": 3,
        "sourceYear": 2027
      }
    ];
  }, "./commerce-catalogue.json"),
  "./subject-overviews.json": /* @__PURE__ */ __name(function(module) {
    module.exports = {
      "ACCT10001": {
        "term": "2027",
        "overview": "Introduces how businesses record transactions, prepare financial statements and use accounting information in decisions.",
        "overviewZh": "\u4ECB\u7ECD\u4F01\u4E1A\u5982\u4F55\u8BB0\u5F55\u4EA4\u6613\u3001\u7F16\u5236\u8D22\u52A1\u62A5\u8868\uFF0C\u5E76\u5229\u7528\u4F1A\u8BA1\u4FE1\u606F\u505A\u51B3\u7B56\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct10001",
        "reference": "https://pickmysubjects.github.io/subject/ACCT10001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 3,
              "to": 5
            }
          },
          {
            "kind": "assignment",
            "weight": 25,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9,
              "to": 11
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACCT10002": {
        "term": "2027",
        "overview": "Introduces financial accounting concepts and the preparation of reports for external users.",
        "overviewZh": "\u4ECB\u7ECD\u8D22\u52A1\u4F1A\u8BA1\u6982\u5FF5\u53CA\u9762\u5411\u5916\u90E8\u4F7F\u7528\u8005\u7684\u62A5\u8868\u7F16\u5236\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct10002",
        "reference": "https://pickmysubjects.github.io/subject/ACCT10002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "ACCT10001",
          "zh": "ACCT10001"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 2,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "quiz",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6,
              "to": 11
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACCT20001": {
        "term": "2027",
        "overview": "Examines how cost and management accounting information supports planning, control and business decisions.",
        "overviewZh": "\u5206\u6790\u6210\u672C\u4E0E\u7BA1\u7406\u4F1A\u8BA1\u4FE1\u606F\u5982\u4F55\u652F\u6301\u89C4\u5212\u3001\u63A7\u5236\u548C\u7ECF\u8425\u51B3\u7B56\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct20001",
        "reference": "https://pickmysubjects.github.io/subject/ACCT20001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "ACCT10001",
          "zh": "ACCT10001"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 2.5,
        "passFail": false,
        "components": [
          {
            "kind": "quiz",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "test",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "mid"
            }
          },
          {
            "kind": "exam",
            "weight": 65,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACCT20002": {
        "term": "2027",
        "overview": "Develops financial reporting skills through accounting treatments for more complex transactions.",
        "overviewZh": "\u901A\u8FC7\u8F83\u590D\u6742\u4EA4\u6613\u7684\u4F1A\u8BA1\u5904\u7406\u6DF1\u5316\u8D22\u52A1\u62A5\u544A\u80FD\u529B\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct20002",
        "reference": "https://pickmysubjects.github.io/subject/ACCT20002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "ACCT10002",
          "zh": "ACCT10002"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 1,
              "to": 11
            }
          },
          {
            "kind": "quiz",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 2,
              "to": 11
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACCT20004": {
        "term": "2027",
        "overview": "Focuses on accounting and reporting issues for corporate entities.",
        "overviewZh": "\u805A\u7126\u516C\u53F8\u5B9E\u4F53\u7684\u4F1A\u8BA1\u5904\u7406\u4E0E\u62A5\u544A\u95EE\u9898\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct20004",
        "reference": "https://pickmysubjects.github.io/subject/ACCT20004/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "ACCT20002",
          "zh": "ACCT20002"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ACCT20007": {
        "term": "2027",
        "overview": "Examines risks in accounting information systems and the controls used to manage them.",
        "overviewZh": "\u5206\u6790\u4F1A\u8BA1\u4FE1\u606F\u7CFB\u7EDF\u7684\u98CE\u9669\u53CA\u76F8\u5E94\u63A7\u5236\u63AA\u65BD\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct20007",
        "reference": "https://pickmysubjects.github.io/subject/ACCT20007/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ACCT10001 AND ACCT10002)",
          "zh": "\uFF08ACCT10001 \u4E14 ACCT10002\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 4,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 7,
              "to": 9
            }
          },
          {
            "kind": "presentation",
            "weight": 30,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10,
              "to": 11
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACCT20008": {
        "term": "2027",
        "overview": "Explores how accounting information is prepared and used for reporting purposes.",
        "overviewZh": "\u63A2\u8BA8\u4F1A\u8BA1\u4FE1\u606F\u5982\u4F55\u7F16\u5236\u5E76\u7528\u4E8E\u62A5\u544A\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct20008",
        "reference": "https://pickmysubjects.github.io/subject/ACCT20008/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "ACCT10001",
          "zh": "ACCT10001"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 2,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "quiz",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6,
              "to": 11
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACCT30001": {
        "term": "2027",
        "overview": "Uses financial statements to analyse firms and assess their performance and position.",
        "overviewZh": "\u8FD0\u7528\u8D22\u52A1\u62A5\u8868\u5206\u6790\u4F01\u4E1A\u7684\u4E1A\u7EE9\u4E0E\u8D22\u52A1\u72B6\u51B5\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct30001",
        "reference": "https://pickmysubjects.github.io/subject/ACCT30001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ACCT20008 AND (FNCE10002 OR FNCE20001 OR ACCT20002) AND (FNCE10002 OR FNCE20001))",
          "zh": "\uFF08ACCT20008 \u4E14 \uFF08FNCE10002 \u6216 FNCE20001 \u6216 ACCT20002\uFF09 \u4E14 \uFF08FNCE10002 \u6216 FNCE20001\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 2,
        "passFail": false,
        "components": [
          {
            "kind": "test",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "mid"
            }
          },
          {
            "kind": "assignment",
            "weight": 25,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9,
              "to": 12
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACCT30002": {
        "term": "2027",
        "overview": "Examines how organisations measure and manage performance using financial and nonfinancial information.",
        "overviewZh": "\u5206\u6790\u7EC4\u7EC7\u5982\u4F55\u5229\u7528\u8D22\u52A1\u548C\u975E\u8D22\u52A1\u4FE1\u606F\u8861\u91CF\u4E0E\u7BA1\u7406\u7EE9\u6548\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct30002",
        "reference": "https://pickmysubjects.github.io/subject/ACCT30002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "ACCT20001",
          "zh": "ACCT20001"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": [
          {
            "kind": "test",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "mid"
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9,
              "to": 11
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACCT30004": {
        "term": "2027",
        "overview": "Explores assurance engagements, risk assessment and the role of internal controls.",
        "overviewZh": "\u63A2\u8BA8\u9274\u8BC1\u4E1A\u52A1\u3001\u98CE\u9669\u8BC4\u4F30\u53CA\u5185\u90E8\u63A7\u5236\u7684\u4F5C\u7528\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct30004",
        "reference": "https://pickmysubjects.github.io/subject/ACCT30004/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((ACCT20001 AND ACCT30001 (concurrent study allowed)) OR ((ACCT20007 OR ACCT10003) AND ACCT30001 (concurrent study allowed)))",
          "zh": "\uFF08\uFF08ACCT20001 \u4E14 ACCT30001\uFF08\u53EF\u540C\u65F6\u4FEE\u8BFB\uFF09\uFF09 \u6216 \uFF08\uFF08ACCT20007 \u6216 ACCT10003\uFF09 \u4E14 ACCT30001\uFF08\u53EF\u540C\u65F6\u4FEE\u8BFB\uFF09\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": [
          {
            "kind": "test",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "mid"
            }
          },
          {
            "kind": "assignment",
            "weight": 25,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9,
              "to": 12
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACCT30006": {
        "term": "2027",
        "overview": "Examines financial statement analysis and valuation approaches for assessing firms.",
        "overviewZh": "\u7814\u7A76\u8D22\u52A1\u62A5\u8868\u5206\u6790\u548C\u4F01\u4E1A\u4F30\u503C\u65B9\u6CD5\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct30006",
        "reference": "https://pickmysubjects.github.io/subject/ACCT30006/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "((ACCT20002 AND FNCE20001) AND FNCE10002)",
          "zh": "\uFF08\uFF08ACCT20002 \u4E14 FNCE20001\uFF09 \u4E14 FNCE10002\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ACCT30007": {
        "term": "2027",
        "overview": "Investigates selected accounting topics in depth; the specific focus depends on the offering.",
        "overviewZh": "\u6DF1\u5165\u7814\u7A76\u7279\u5B9A\u4F1A\u8BA1\u4E13\u9898\uFF0C\u5177\u4F53\u4E3B\u9898\u53D6\u51B3\u4E8E\u5F00\u8BFE\u5B89\u6392\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct30007",
        "reference": "https://pickmysubjects.github.io/subject/ACCT30007/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "Coordinator permission",
          "zh": "\u8BFE\u7A0B\u534F\u8C03\u5458\u8BB8\u53EF"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ACCT30011": {
        "term": "2027",
        "overview": "Examines accounting in an international setting through a study program.",
        "overviewZh": "\u901A\u8FC7\u56FD\u9645\u5B66\u4E60\u9879\u76EE\u8003\u5BDF\u4E0D\u540C\u73AF\u5883\u4E0B\u7684\u4F1A\u8BA1\u5B9E\u8DF5\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct30011",
        "reference": "https://pickmysubjects.github.io/subject/ACCT30011/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "((ACCT20001 OR ACCT20002) AND Coordinator permission)",
          "zh": "\uFF08\uFF08ACCT20001 \u6216 ACCT20002\uFF09 \u4E14 \u8BFE\u7A0B\u534F\u8C03\u5458\u8BB8\u53EF\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ACCT30012": {
        "term": "2027",
        "overview": "Explores sustainability reporting and the communication of environmental and social performance.",
        "overviewZh": "\u63A2\u8BA8\u53EF\u6301\u7EED\u53D1\u5C55\u62A5\u544A\u53CA\u73AF\u5883\u4E0E\u793E\u4F1A\u7EE9\u6548\u62AB\u9732\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct30012",
        "reference": "https://pickmysubjects.github.io/subject/ACCT30012/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "At least 100 credit points",
          "zh": "\u81F3\u5C11 100 \u5B66\u5206"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 2,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10,
              "to": 12
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACCT30013": {
        "term": "2027",
        "overview": "Examines contemporary questions and debates in financial reporting.",
        "overviewZh": "\u7814\u7A76\u8D22\u52A1\u62A5\u544A\u9886\u57DF\u7684\u5F53\u4EE3\u95EE\u9898\u4E0E\u4E89\u8BAE\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct30013",
        "reference": "https://pickmysubjects.github.io/subject/ACCT30013/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "ACCT20008",
          "zh": "ACCT20008"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ACCT30014": {
        "term": "2027",
        "overview": "Explores how accounting evidence can be used to investigate business fraud.",
        "overviewZh": "\u63A2\u8BA8\u5982\u4F55\u5229\u7528\u4F1A\u8BA1\u8BC1\u636E\u8C03\u67E5\u5546\u4E1A\u821E\u5F0A\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct30014",
        "reference": "https://pickmysubjects.github.io/subject/ACCT30014/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "ACCT20008",
          "zh": "ACCT20008"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ACCT30015": {
        "term": "2027",
        "overview": "Examines accounting information, business risks and controls in organisational settings.",
        "overviewZh": "\u7814\u7A76\u7EC4\u7EC7\u4E2D\u7684\u4F1A\u8BA1\u4FE1\u606F\u3001\u7ECF\u8425\u98CE\u9669\u4E0E\u63A7\u5236\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/acct30015",
        "reference": "https://pickmysubjects.github.io/subject/ACCT30015/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "ACCT20001",
          "zh": "ACCT20001"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ACTL10001": {
        "term": "2027",
        "overview": "Introduces actuarial work and the use of probability and financial models in risk decisions.",
        "overviewZh": "\u4ECB\u7ECD\u7CBE\u7B97\u5DE5\u4F5C\u4EE5\u53CA\u6982\u7387\u4E0E\u91D1\u878D\u6A21\u578B\u5728\u98CE\u9669\u51B3\u7B56\u4E2D\u7684\u5E94\u7528\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl10001",
        "reference": "https://pickmysubjects.github.io/subject/ACTL10001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(MAST10007 OR MAST10008 OR MAST10021 OR MAST10022 OR MAST10018 OR MAST10019 OR MAST10006 OR MAST10009)",
          "zh": "\uFF08MAST10007 \u6216 MAST10008 \u6216 MAST10021 \u6216 MAST10022 \u6216 MAST10018 \u6216 MAST10019 \u6216 MAST10006 \u6216 MAST10009\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 1,
              "to": 10
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 8,
              "to": 11
            }
          },
          {
            "kind": "test",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "mid"
            }
          },
          {
            "kind": "exam",
            "weight": 70,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACTL20001": {
        "term": "2027",
        "overview": "Introduces mathematical tools for valuing cash flows and financial contracts over time.",
        "overviewZh": "\u4ECB\u7ECD\u73B0\u91D1\u6D41\u4E0E\u91D1\u878D\u5408\u7EA6\u8DE8\u671F\u4F30\u503C\u7684\u6570\u5B66\u5DE5\u5177\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl20001",
        "reference": "https://pickmysubjects.github.io/subject/ACTL20001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(((MAST10006 OR MAST10021) AND (MAST10007 OR MAST10022)) OR (MAST10008 AND MAST10009) OR ((MAST10007 OR MAST10022) AND MAST10009) OR (MAST10008 AND (MAST10006 OR MAST10021)) OR (MAST10019 AND MAST10018 AND MAST20026) OR (MAST10019 AND (MAST10007 OR MAST10022) AND MAST20026) OR (MAST10018 AND MAST10009) OR (MAST10018 AND MAST10019) OR (MAST10018 AND (MAST10006 OR MAST10021)) OR (MAST10013 AND MAST10009))",
          "zh": "\uFF08\uFF08\uFF08MAST10006 \u6216 MAST10021\uFF09 \u4E14 \uFF08MAST10007 \u6216 MAST10022\uFF09\uFF09 \u6216 \uFF08MAST10008 \u4E14 MAST10009\uFF09 \u6216 \uFF08\uFF08MAST10007 \u6216 MAST10022\uFF09 \u4E14 MAST10009\uFF09 \u6216 \uFF08MAST10008 \u4E14 \uFF08MAST10006 \u6216 MAST10021\uFF09\uFF09 \u6216 \uFF08MAST10019 \u4E14 MAST10018 \u4E14 MAST20026\uFF09 \u6216 \uFF08MAST10019 \u4E14 \uFF08MAST10007 \u6216 MAST10022\uFF09 \u4E14 MAST20026\uFF09 \u6216 \uFF08MAST10018 \u4E14 MAST10009\uFF09 \u6216 \uFF08MAST10018 \u4E14 MAST10019\uFF09 \u6216 \uFF08MAST10018 \u4E14 \uFF08MAST10006 \u6216 MAST10021\uFF09\uFF09 \u6216 \uFF08MAST10013 \u4E14 MAST10009\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "early"
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "late"
            }
          },
          {
            "kind": "test",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "mid"
            }
          },
          {
            "kind": "exam",
            "weight": 70,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACTL20003": {
        "term": "2027",
        "overview": "Examines stochastic methods for modelling uncertainty in insurance.",
        "overviewZh": "\u7814\u7A76\u4FDD\u9669\u4E0D\u786E\u5B9A\u6027\u5EFA\u6A21\u4E2D\u7684\u968F\u673A\u65B9\u6CD5\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl20003",
        "reference": "https://pickmysubjects.github.io/subject/ACTL20003/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ACTL20001 AND MAST20004)",
          "zh": "\uFF08ACTL20001 \u4E14 MAST20004\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 3,
              "to": 10
            }
          },
          {
            "kind": "test",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "test",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          },
          {
            "kind": "presentation",
            "weight": 5,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 3,
              "to": 10
            }
          },
          {
            "kind": "exam",
            "weight": 70,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACTL20004": {
        "term": "2027",
        "overview": "Explores selected actuarial topics; the focus depends on the offering.",
        "overviewZh": "\u7814\u7A76\u7279\u5B9A\u7CBE\u7B97\u4E13\u9898\uFF0C\u5177\u4F53\u5185\u5BB9\u53D6\u51B3\u4E8E\u5F00\u8BFE\u5B89\u6392\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl20004",
        "reference": "https://pickmysubjects.github.io/subject/ACTL20004/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "(MAST20004 AND ACTL20001)",
          "zh": "\uFF08MAST20004 \u4E14 ACTL20001\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": []
      },
      "ACTL20005": {
        "term": "2027",
        "overview": "Extends financial mathematics to more advanced valuation and cash flow problems.",
        "overviewZh": "\u5C06\u91D1\u878D\u6570\u5B66\u62D3\u5C55\u81F3\u66F4\u590D\u6742\u7684\u4F30\u503C\u4E0E\u73B0\u91D1\u6D41\u95EE\u9898\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl20005",
        "reference": "https://pickmysubjects.github.io/subject/ACTL20005/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ACTL20001 AND MAST20004)",
          "zh": "\uFF08ACTL20001 \u4E14 MAST20004\uFF09"
        },
        "corequisites": {
          "en": "MAST20005",
          "zh": "MAST20005"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "test",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACTL20006": {
        "term": "2027",
        "overview": "Examines models of survival times and their use in actuarial calculations.",
        "overviewZh": "\u7814\u7A76\u751F\u5B58\u65F6\u95F4\u6A21\u578B\u53CA\u5176\u5728\u7CBE\u7B97\u8BA1\u7B97\u4E2D\u7684\u5E94\u7528\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl20006",
        "reference": "https://pickmysubjects.github.io/subject/ACTL20006/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "MAST20004",
          "zh": "MAST20004"
        },
        "corequisites": {
          "en": "MAST20005",
          "zh": "MAST20005"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "early"
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "late"
            }
          },
          {
            "kind": "exam",
            "weight": 70,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACTL30001": {
        "term": "2027",
        "overview": "Introduces actuarial models for analysing uncertain outcomes and insurance risks.",
        "overviewZh": "\u4ECB\u7ECD\u5206\u6790\u4E0D\u786E\u5B9A\u7ED3\u679C\u4E0E\u4FDD\u9669\u98CE\u9669\u7684\u7CBE\u7B97\u6A21\u578B\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl30001",
        "reference": "https://pickmysubjects.github.io/subject/ACTL30001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(MAST20005 AND ACTL20002 AND ACTL20003)",
          "zh": "\uFF08MAST20005 \u4E14 ACTL20002 \u4E14 ACTL20003\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "early"
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "late"
            }
          },
          {
            "kind": "exam",
            "weight": 70,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACTL30002": {
        "term": "2027",
        "overview": "Develops actuarial modelling methods for more complex risk and insurance applications.",
        "overviewZh": "\u6DF1\u5316\u590D\u6742\u98CE\u9669\u4E0E\u4FDD\u9669\u5E94\u7528\u4E2D\u7684\u7CBE\u7B97\u5EFA\u6A21\u65B9\u6CD5\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl30002",
        "reference": "https://pickmysubjects.github.io/subject/ACTL30002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(MAST20005 AND ACTL20002 AND ACTL20003)",
          "zh": "\uFF08MAST20005 \u4E14 ACTL20002 \u4E14 ACTL20003\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "late"
            }
          },
          {
            "kind": "test",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 7,
              "to": 9
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACTL30003": {
        "term": "2027",
        "overview": "Examines contingent payments and the valuation of benefits linked to uncertain events.",
        "overviewZh": "\u7814\u7A76\u6216\u6709\u652F\u4ED8\u53CA\u4E0E\u4E0D\u786E\u5B9A\u4E8B\u4EF6\u76F8\u5173\u7684\u7ED9\u4ED8\u4F30\u503C\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl30003",
        "reference": "https://pickmysubjects.github.io/subject/ACTL30003/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ACTL30001 OR ACTL20006)",
          "zh": "\uFF08ACTL30001 \u6216 ACTL20006\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "test",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "mid"
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9,
              "to": 11
            }
          },
          {
            "kind": "exam",
            "weight": 70,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACTL30004": {
        "term": "2027",
        "overview": "Applies statistical methods to the estimation and analysis of actuarial risks.",
        "overviewZh": "\u8FD0\u7528\u7EDF\u8BA1\u65B9\u6CD5\u4F30\u8BA1\u4E0E\u5206\u6790\u7CBE\u7B97\u98CE\u9669\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl30004",
        "reference": "https://pickmysubjects.github.io/subject/ACTL30004/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "MAST20005",
          "zh": "MAST20005"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "early"
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "late"
            }
          },
          {
            "kind": "exam",
            "weight": 70,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACTL30006": {
        "term": "2027",
        "overview": "Studies advanced financial mathematics for valuing and managing financial obligations.",
        "overviewZh": "\u7814\u7A76\u91D1\u878D\u8D1F\u503A\u4F30\u503C\u4E0E\u7BA1\u7406\u4E2D\u7684\u8FDB\u9636\u91D1\u878D\u6570\u5B66\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl30006",
        "reference": "https://pickmysubjects.github.io/subject/ACTL30006/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ACTL20003 AND ACTL20004)",
          "zh": "\uFF08ACTL20003 \u4E14 ACTL20004\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 1,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5,
              "to": 7
            }
          },
          {
            "kind": "test",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9,
              "to": 11
            }
          },
          {
            "kind": "exam",
            "weight": 70,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACTL30007": {
        "term": "2027",
        "overview": "Extends actuarial modelling to advanced problems in risk and insurance.",
        "overviewZh": "\u5C06\u7CBE\u7B97\u5EFA\u6A21\u62D3\u5C55\u81F3\u66F4\u590D\u6742\u7684\u98CE\u9669\u4E0E\u4FDD\u9669\u95EE\u9898\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl30007",
        "reference": "https://pickmysubjects.github.io/subject/ACTL30007/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ACTL20003 AND MAST20005)",
          "zh": "\uFF08ACTL20003 \u4E14 MAST20005\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "late"
            }
          },
          {
            "kind": "test",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "mid"
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACTL30008": {
        "term": "2027",
        "overview": "Introduces data analysis and predictive modelling in actuarial contexts.",
        "overviewZh": "\u4ECB\u7ECD\u7CBE\u7B97\u573A\u666F\u4E2D\u7684\u6570\u636E\u5206\u6790\u4E0E\u9884\u6D4B\u5EFA\u6A21\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl30008",
        "reference": "https://pickmysubjects.github.io/subject/ACTL30008/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "MAST20005",
          "zh": "MAST20005"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4,
              "to": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10,
              "to": 12
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACTL30009": {
        "term": "2027",
        "overview": "Examines advanced mathematical techniques for financial valuation.",
        "overviewZh": "\u7814\u7A76\u91D1\u878D\u4F30\u503C\u4E2D\u7684\u8FDB\u9636\u6570\u5B66\u65B9\u6CD5\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl30009",
        "reference": "https://pickmysubjects.github.io/subject/ACTL30009/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ACTL30010": {
        "term": "2027",
        "overview": "Extends actuarial analytics to more advanced predictive models and their use in decisions.",
        "overviewZh": "\u5C06\u7CBE\u7B97\u5206\u6790\u62D3\u5C55\u81F3\u8FDB\u9636\u9884\u6D4B\u6A21\u578B\u53CA\u5176\u51B3\u7B56\u5E94\u7528\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl30010",
        "reference": "https://pickmysubjects.github.io/subject/ACTL30010/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((ACTL30004 AND ACTL30008) AND Admission to B-COM AND (Admission to D-COMP OR Admission to D-MATHSC) AND Coordinator permission)",
          "zh": "\uFF08\uFF08ACTL30004 \u4E14 ACTL30008\uFF09 \u4E14 \u83B7\u51C6\u8FDB\u5165 B-COM \u4E14 \uFF08\u83B7\u51C6\u8FDB\u5165 D-COMP \u6216 \u83B7\u51C6\u8FDB\u5165 D-MATHSC\uFF09 \u4E14 \u8BFE\u7A0B\u534F\u8C03\u5458\u8BB8\u53EF\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 7,
              "to": 8
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11,
              "to": 12
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACTL30011": {
        "term": "2027",
        "overview": "Examines actuarial practice and control processes for managing financial risks.",
        "overviewZh": "\u7814\u7A76\u7BA1\u7406\u91D1\u878D\u98CE\u9669\u7684\u7CBE\u7B97\u5B9E\u52A1\u4E0E\u63A7\u5236\u6D41\u7A0B\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl30011",
        "reference": "https://pickmysubjects.github.io/subject/ACTL30011/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((ACTL30003 AND ACTL30004) AND Admission to B-COM AND (Admission to D-COMP OR Admission to D-MATHSC) AND Coordinator permission)",
          "zh": "\uFF08\uFF08ACTL30003 \u4E14 ACTL30004\uFF09 \u4E14 \u83B7\u51C6\u8FDB\u5165 B-COM \u4E14 \uFF08\u83B7\u51C6\u8FDB\u5165 D-COMP \u6216 \u83B7\u51C6\u8FDB\u5165 D-MATHSC\uFF09 \u4E14 \u8BFE\u7A0B\u534F\u8C03\u5458\u8BB8\u53EF\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 4,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 8,
              "to": 10
            }
          },
          {
            "kind": "presentation",
            "weight": 5,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9,
              "to": 11
            }
          },
          {
            "kind": "assignment",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 70,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ACTL30012": {
        "term": "2027",
        "overview": "Continues the study of actuarial practice and control in more complex settings.",
        "overviewZh": "\u8FDB\u4E00\u6B65\u7814\u7A76\u590D\u6742\u73AF\u5883\u4E0B\u7684\u7CBE\u7B97\u5B9E\u52A1\u4E0E\u63A7\u5236\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/actl30012",
        "reference": "https://pickmysubjects.github.io/subject/ACTL30012/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((ACTL30003 AND ACTL30004) AND Admission to B-COM AND (Admission to D-COMP OR Admission to D-MATHSC) AND Coordinator permission)",
          "zh": "\uFF08\uFF08ACTL30003 \u4E14 ACTL30004\uFF09 \u4E14 \u83B7\u51C6\u8FDB\u5165 B-COM \u4E14 \uFF08\u83B7\u51C6\u8FDB\u5165 D-COMP \u6216 \u83B7\u51C6\u8FDB\u5165 D-MATHSC\uFF09 \u4E14 \u8BFE\u7A0B\u534F\u8C03\u5458\u8BB8\u53EF\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 4,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 8,
              "to": 10
            }
          },
          {
            "kind": "presentation",
            "weight": 5,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9,
              "to": 11
            }
          },
          {
            "kind": "assignment",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 70,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "BLAW10001": {
        "term": "2027",
        "overview": "Introduces the legal environment of business and principles governing commercial relationships.",
        "overviewZh": "\u4ECB\u7ECD\u5546\u4E1A\u6CD5\u5F8B\u73AF\u5883\u53CA\u5546\u4E1A\u5173\u7CFB\u7684\u57FA\u672C\u6CD5\u5F8B\u539F\u5219\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/blaw10001",
        "reference": "https://pickmysubjects.github.io/subject/BLAW10001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": [
          {
            "kind": "quiz",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4,
              "to": 9
            }
          },
          {
            "kind": "exam",
            "weight": 80,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "BLAW10002": {
        "term": "2027",
        "overview": "Examines legal questions surrounding expression, speech and media.",
        "overviewZh": "\u7814\u7A76\u8868\u8FBE\u3001\u8A00\u8BBA\u4E0E\u5A92\u4F53\u76F8\u5173\u6CD5\u5F8B\u95EE\u9898\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/blaw10002",
        "reference": "https://pickmysubjects.github.io/subject/BLAW10002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 2.5,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "quiz",
            "weight": 40,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "BLAW20001": {
        "term": "2027",
        "overview": "Examines legal rules governing companies, their management and corporate responsibility.",
        "overviewZh": "\u7814\u7A76\u516C\u53F8\u3001\u516C\u53F8\u7BA1\u7406\u53CA\u4F01\u4E1A\u8D23\u4EFB\u7684\u6CD5\u5F8B\u89C4\u5219\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/blaw20001",
        "reference": "https://pickmysubjects.github.io/subject/BLAW20001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "BLAW10001",
          "zh": "BLAW10001"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": [
          {
            "kind": "quiz",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "test",
            "weight": 30,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 55,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "BLAW20002": {
        "term": "2027",
        "overview": "Explores legal regulation of digital platforms and their commercial activities.",
        "overviewZh": "\u63A2\u8BA8\u6570\u5B57\u5E73\u53F0\u53CA\u5176\u5546\u4E1A\u6D3B\u52A8\u7684\u6CD5\u5F8B\u76D1\u7BA1\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/blaw20002",
        "reference": "https://pickmysubjects.github.io/subject/BLAW20002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 2.5,
        "passFail": false,
        "components": []
      },
      "BLAW20003": {
        "term": "2027",
        "overview": "Examines legal protections for consumers and obligations of businesses.",
        "overviewZh": "\u7814\u7A76\u6D88\u8D39\u8005\u6CD5\u5F8B\u4FDD\u62A4\u4E0E\u4F01\u4E1A\u4E49\u52A1\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/blaw20003",
        "reference": "https://pickmysubjects.github.io/subject/BLAW20003/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "winter"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "quiz",
            "weight": 40,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "BLAW30002": {
        "term": "2027",
        "overview": "Introduces taxation law and its application to business and individual circumstances.",
        "overviewZh": "\u4ECB\u7ECD\u7A0E\u6CD5\u53CA\u5176\u5728\u4F01\u4E1A\u548C\u4E2A\u4EBA\u60C5\u5883\u4E2D\u7684\u5E94\u7528\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/blaw30002",
        "reference": "https://pickmysubjects.github.io/subject/BLAW30002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(BLAW10001 OR Equivalent study or other conditions; see Handbook)",
          "zh": "\uFF08BLAW10001 \u6216 \u540C\u7B49\u5B66\u4E60\u7ECF\u5386\u6216\u5176\u4ED6\u6761\u4EF6\uFF1B\u8BF7\u67E5\u770B Handbook\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 2,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 70,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "BLAW30003": {
        "term": "2027",
        "overview": "Extends taxation law study to more complex tax questions and transactions.",
        "overviewZh": "\u5C06\u7A0E\u6CD5\u5B66\u4E60\u62D3\u5C55\u81F3\u66F4\u590D\u6742\u7684\u7A0E\u52A1\u95EE\u9898\u4E0E\u4EA4\u6613\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/blaw30003",
        "reference": "https://pickmysubjects.github.io/subject/BLAW30003/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(BLAW10001 AND BLAW30002)",
          "zh": "\uFF08BLAW10001 \u4E14 BLAW30002\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 4,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "test",
            "weight": 30,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "BUSA20001": {
        "term": "2027",
        "overview": "Develops skills for cleaning, reshaping and visualising data for business analysis.",
        "overviewZh": "\u57F9\u517B\u6E05\u6D17\u3001\u6574\u7406\u548C\u53EF\u89C6\u5316\u6570\u636E\u4EE5\u652F\u6301\u5546\u4E1A\u5206\u6790\u7684\u80FD\u529B\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/busa20001",
        "reference": "https://pickmysubjects.github.io/subject/BUSA20001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((ECON10004 AND CMCE10002) AND (ECON10005 OR MAST20004 OR MAST20006))",
          "zh": "\uFF08\uFF08ECON10004 \u4E14 CMCE10002\uFF09 \u4E14 \uFF08ECON10005 \u6216 MAST20004 \u6216 MAST20006\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "test",
            "weight": 20,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "mid"
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11,
              "to": 12
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "BUSA30000": {
        "term": "2027",
        "overview": "Examines how evidence and analytical tools inform judgement in business decisions.",
        "overviewZh": "\u7814\u7A76\u8BC1\u636E\u4E0E\u5206\u6790\u5DE5\u5177\u5982\u4F55\u8F85\u52A9\u5546\u4E1A\u5224\u65AD\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/busa30000",
        "reference": "https://pickmysubjects.github.io/subject/BUSA30000/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((MGMT20001 OR MKTG20001) AND At least 200 credit points)",
          "zh": "\uFF08\uFF08MGMT20001 \u6216 MKTG20001\uFF09 \u4E14 \u81F3\u5C11 200 \u5B66\u5206\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 2,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "report",
            "weight": 25,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10
            }
          },
          {
            "kind": "presentation",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11,
              "to": 12
            }
          },
          {
            "kind": "exam",
            "weight": 30,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "BUSA30001": {
        "term": "2027",
        "overview": "Applies business analysis to structured cases and the communication of recommendations.",
        "overviewZh": "\u5C06\u5546\u4E1A\u5206\u6790\u7528\u4E8E\u6848\u4F8B\u7814\u7A76\u4E0E\u5EFA\u8BAE\u8868\u8FBE\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/busa30001",
        "reference": "https://pickmysubjects.github.io/subject/BUSA30001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "(At least 100 credit points AND (Coordinator permission AND At least 100 credit points))",
          "zh": "\uFF08\u81F3\u5C11 100 \u5B66\u5206 \u4E14 \uFF08\u8BFE\u7A0B\u534F\u8C03\u5458\u8BB8\u53EF \u4E14 \u81F3\u5C11 100 \u5B66\u5206\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "CMCE10002": {
        "term": "2027",
        "overview": "Introduces business analytics and the use of data to support commercial decisions.",
        "overviewZh": "\u4ECB\u7ECD\u5546\u4E1A\u5206\u6790\u53CA\u6570\u636E\u5982\u4F55\u652F\u6301\u5546\u4E1A\u51B3\u7B56\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/cmce10002",
        "reference": "https://pickmysubjects.github.io/subject/CMCE10002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "test",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "mid"
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9,
              "to": 12
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "CMCE20001": {
        "term": "2027",
        "overview": "Connects commerce learning with workplace experience through an internship.",
        "overviewZh": "\u901A\u8FC7\u5B9E\u4E60\u5C06\u5546\u79D1\u5B66\u4E60\u4E0E\u5DE5\u4F5C\u5B9E\u8DF5\u76F8\u7ED3\u5408\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/cmce20001",
        "reference": "https://pickmysubjects.github.io/subject/CMCE20001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "summer",
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(At least 100 credit points AND Coordinator permission)",
          "zh": "\uFF08\u81F3\u5C11 100 \u5B66\u5206 \u4E14 \u8BFE\u7A0B\u534F\u8C03\u5458\u8BB8\u53EF\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 7.5,
        "passFail": true,
        "components": [
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 2
            }
          },
          {
            "kind": "assignment",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          },
          {
            "kind": "presentation",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "other",
              "text": "Week 14"
            }
          }
        ]
      },
      "CMCE30002": {
        "term": "2027",
        "overview": "Examines data governance and ethical questions in business analytics.",
        "overviewZh": "\u7814\u7A76\u5546\u4E1A\u5206\u6790\u4E2D\u7684\u6570\u636E\u6CBB\u7406\u4E0E\u4F26\u7406\u95EE\u9898\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/cmce30002",
        "reference": "https://pickmysubjects.github.io/subject/CMCE30002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "BUSA20001",
          "zh": "BUSA20001"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "presentation",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5
            }
          },
          {
            "kind": "test",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "other",
              "text": "Between Week 7 to Week 8"
            }
          },
          {
            "kind": "report",
            "weight": 15,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "other",
              "text": "Between Week 11 to Week 12"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "CMCE30003": {
        "term": "2027",
        "overview": "Explores machine learning and AI methods in business applications.",
        "overviewZh": "\u63A2\u8BA8\u673A\u5668\u5B66\u4E60\u4E0E\u4EBA\u5DE5\u667A\u80FD\u65B9\u6CD5\u7684\u5546\u4E1A\u5E94\u7528\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/cmce30003",
        "reference": "https://pickmysubjects.github.io/subject/CMCE30003/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "BUSA20001",
          "zh": "BUSA20001"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 30,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "test",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6,
              "to": 7
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 40,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "CMCE30004": {
        "term": "2027",
        "overview": "Examines how unstructured data can be analysed for business insights.",
        "overviewZh": "\u7814\u7A76\u5982\u4F55\u5206\u6790\u975E\u7ED3\u6784\u5316\u6570\u636E\u4EE5\u83B7\u53D6\u5546\u4E1A\u6D1E\u5BDF\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/cmce30004",
        "reference": "https://pickmysubjects.github.io/subject/CMCE30004/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "BUSA20001",
          "zh": "BUSA20001"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "test",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "mid"
            }
          },
          {
            "kind": "assignment",
            "weight": 30,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "CMCE30005": {
        "term": "2027",
        "overview": "Integrates business analytics skills in a practical challenge.",
        "overviewZh": "\u901A\u8FC7\u5B9E\u8DF5\u6311\u6218\u7EFC\u5408\u8FD0\u7528\u5546\u4E1A\u5206\u6790\u6280\u80FD\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/cmce30005",
        "reference": "https://pickmysubjects.github.io/subject/CMCE30005/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(BUSA20001 AND (CMCE30002 OR CMCE30003 OR CMCE30004))",
          "zh": "\uFF08BUSA20001 \u4E14 \uFF08CMCE30002 \u6216 CMCE30003 \u6216 CMCE30004\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "project",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5
            }
          },
          {
            "kind": "project",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 8
            }
          },
          {
            "kind": "report",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10,
              "to": 11
            }
          },
          {
            "kind": "report",
            "weight": 60,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          }
        ]
      },
      "ECOM20001": {
        "term": "2027",
        "overview": "Introduces econometric methods for examining economic relationships with data.",
        "overviewZh": "\u4ECB\u7ECD\u5229\u7528\u6570\u636E\u7814\u7A76\u7ECF\u6D4E\u5173\u7CFB\u7684\u8BA1\u91CF\u7ECF\u6D4E\u65B9\u6CD5\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/ecom20001",
        "reference": "https://pickmysubjects.github.io/subject/ECOM20001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ECON10005 OR MAST10010 OR MAST20004 OR MAST20006)",
          "zh": "\uFF08ECON10005 \u6216 MAST10010 \u6216 MAST20004 \u6216 MAST20006\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4
            }
          },
          {
            "kind": "assignment",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 8
            }
          },
          {
            "kind": "assignment",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          },
          {
            "kind": "quiz",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "participation",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 70,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECOM30001": {
        "term": "2027",
        "overview": "Develops foundational econometric modelling and statistical inference skills.",
        "overviewZh": "\u6DF1\u5316\u8BA1\u91CF\u5EFA\u6A21\u4E0E\u7EDF\u8BA1\u63A8\u65AD\u57FA\u7840\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/ecom30001",
        "reference": "https://pickmysubjects.github.io/subject/ECOM30001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((ECON20003 OR MAST20005) AND (ECON20001 OR ECON20002 OR FNCE10002 OR FNCE20001))",
          "zh": "\uFF08\uFF08ECON20003 \u6216 MAST20005\uFF09 \u4E14 \uFF08ECON20001 \u6216 ECON20002 \u6216 FNCE10002 \u6216 FNCE20001\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "project",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4
            }
          },
          {
            "kind": "test",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "project",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 8
            }
          },
          {
            "kind": "project",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECOM30002": {
        "term": "2027",
        "overview": "Extends econometric analysis to more advanced models and inference.",
        "overviewZh": "\u5C06\u8BA1\u91CF\u5206\u6790\u62D3\u5C55\u81F3\u8FDB\u9636\u6A21\u578B\u4E0E\u63A8\u65AD\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/ecom30002",
        "reference": "https://pickmysubjects.github.io/subject/ECOM30002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(((ECON20001 OR ECON20002 OR FNCE10002 OR FNCE20001) AND (ECOM20001 OR ECOM30001 OR MAST20005)) OR ((ECON20001 OR ECON20002 OR FNCE10002 OR FNCE20001) AND ECON20003) OR (Admission to GD-ECO OR Admission to MC-ECO))",
          "zh": "\uFF08\uFF08\uFF08ECON20001 \u6216 ECON20002 \u6216 FNCE10002 \u6216 FNCE20001\uFF09 \u4E14 \uFF08ECOM20001 \u6216 ECOM30001 \u6216 MAST20005\uFF09\uFF09 \u6216 \uFF08\uFF08ECON20001 \u6216 ECON20002 \u6216 FNCE10002 \u6216 FNCE20001\uFF09 \u4E14 ECON20003\uFF09 \u6216 \uFF08\u83B7\u51C6\u8FDB\u5165 GD-ECO \u6216 \u83B7\u51C6\u8FDB\u5165 MC-ECO\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "project",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4
            }
          },
          {
            "kind": "test",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "project",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 8
            }
          },
          {
            "kind": "project",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECOM30003": {
        "term": "2027",
        "overview": "Applies microeconometric models to individual or firm level economic data.",
        "overviewZh": "\u5C06\u5FAE\u89C2\u8BA1\u91CF\u6A21\u578B\u5E94\u7528\u4E8E\u4E2A\u4EBA\u6216\u4F01\u4E1A\u5C42\u9762\u7684\u7ECF\u6D4E\u6570\u636E\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/ecom30003",
        "reference": "https://pickmysubjects.github.io/subject/ECOM30003/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((ECOM20001 OR ECOM30001 OR ECOM30002) OR (MAST20005 AND (MAST20004 OR MAST20006)))",
          "zh": "\uFF08\uFF08ECOM20001 \u6216 ECOM30001 \u6216 ECOM30002\uFF09 \u6216 \uFF08MAST20005 \u4E14 \uFF08MAST20004 \u6216 MAST20006\uFF09\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECOM30004": {
        "term": "2027",
        "overview": "Examines time series methods for analysing and forecasting economic data.",
        "overviewZh": "\u7814\u7A76\u5206\u6790\u548C\u9884\u6D4B\u7ECF\u6D4E\u6570\u636E\u7684\u65F6\u95F4\u5E8F\u5217\u65B9\u6CD5\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/ecom30004",
        "reference": "https://pickmysubjects.github.io/subject/ECOM30004/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((ECOM20001 OR ECOM30001 OR ECOM30002) OR (MAST20004 AND MAST20005))",
          "zh": "\uFF08\uFF08ECOM20001 \u6216 ECOM30001 \u6216 ECOM30002\uFF09 \u6216 \uFF08MAST20004 \u4E14 MAST20005\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 2,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 8
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON10003": {
        "term": "2027",
        "overview": "Introduces the economy as a whole, including output, inflation and policy.",
        "overviewZh": "\u4ECB\u7ECD\u603B\u4EA7\u51FA\u3001\u901A\u80C0\u548C\u653F\u7B56\u7B49\u5B8F\u89C2\u7ECF\u6D4E\u95EE\u9898\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ10003",
        "reference": "https://pickmysubjects.github.io/subject/ECON10003/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "summer",
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ECON10004 AND ((Admission to B-COM OR (Admission to B-SCI OR Admission to B-SCIEXTD)) OR MAST10012 OR Mathematical Methods or Specialist Mathematics (minimum 25 or equivalent) OR (MAST10014 AND MAST10015)))",
          "zh": "\uFF08ECON10004 \u4E14 \uFF08\uFF08\u83B7\u51C6\u8FDB\u5165 B-COM \u6216 \uFF08\u83B7\u51C6\u8FDB\u5165 B-SCI \u6216 \u83B7\u51C6\u8FDB\u5165 B-SCIEXTD\uFF09\uFF09 \u6216 MAST10012 \u6216 Mathematical Methods or Specialist Mathematics\uFF08\u81F3\u5C11 25 \u5206\u6216\u540C\u7B49\u8D44\u683C\uFF09 \u6216 \uFF08MAST10014 \u4E14 MAST10015\uFF09\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "test",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "presentation",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4,
              "to": 12
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10
            }
          },
          {
            "kind": "quiz",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 40,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON10004": {
        "term": "2027",
        "overview": "Introduces market analysis through consumer and firm decisions, supply and demand, and welfare.",
        "overviewZh": "\u901A\u8FC7\u6D88\u8D39\u8005\u548C\u4F01\u4E1A\u51B3\u7B56\u3001\u4F9B\u9700\u4E0E\u798F\u5229\u4ECB\u7ECD\u5E02\u573A\u5206\u6790\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ10004",
        "reference": "https://pickmysubjects.github.io/subject/ECON10004/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "summer",
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((Admission to B-SCI OR Admission to B-SCIEXTD) OR Admission to B-COM OR Admission to B-BMED OR Mathematical Methods or Specialist Mathematics (minimum 25 or equivalent) OR MAST10012 OR (MAST10014 AND MAST10015))",
          "zh": "\uFF08\uFF08\u83B7\u51C6\u8FDB\u5165 B-SCI \u6216 \u83B7\u51C6\u8FDB\u5165 B-SCIEXTD\uFF09 \u6216 \u83B7\u51C6\u8FDB\u5165 B-COM \u6216 \u83B7\u51C6\u8FDB\u5165 B-BMED \u6216 Mathematical Methods or Specialist Mathematics\uFF08\u81F3\u5C11 25 \u5206\u6216\u540C\u7B49\u8D44\u683C\uFF09 \u6216 MAST10012 \u6216 \uFF08MAST10014 \u4E14 MAST10015\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "test",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4,
              "to": 7
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 7,
              "to": 10
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON10005": {
        "term": "2027",
        "overview": "Introduces quantitative tools for analysing economic and business questions.",
        "overviewZh": "\u4ECB\u7ECD\u5206\u6790\u7ECF\u6D4E\u4E0E\u5546\u4E1A\u95EE\u9898\u7684\u5B9A\u91CF\u5DE5\u5177\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ10005",
        "reference": "https://pickmysubjects.github.io/subject/ECON10005/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "summer",
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(Mathematical Methods (minimum 25 or equivalent) OR Admission to B-COM OR MAST10012)",
          "zh": "\uFF08Mathematical Methods\uFF08\u81F3\u5C11 25 \u5206\u6216\u540C\u7B49\u8D44\u683C\uFF09 \u6216 \u83B7\u51C6\u8FDB\u5165 B-COM \u6216 MAST10012\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 3,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5
            }
          },
          {
            "kind": "test",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 7
            }
          },
          {
            "kind": "assignment",
            "weight": 7,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11
            }
          },
          {
            "kind": "quiz",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 1,
              "to": 12
            }
          },
          {
            "kind": "participation",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON10006": {
        "term": "2027",
        "overview": "Introduces core economic reasoning across markets and the wider economy.",
        "overviewZh": "\u4ECB\u7ECD\u5E02\u573A\u4E0E\u6574\u4F53\u7ECF\u6D4E\u4E2D\u7684\u57FA\u672C\u7ECF\u6D4E\u63A8\u7406\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ10006",
        "reference": "https://pickmysubjects.github.io/subject/ECON10006/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "test",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 30,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON20001": {
        "term": "2027",
        "overview": "Develops models of aggregate economic activity and macroeconomic policy.",
        "overviewZh": "\u53D1\u5C55\u5206\u6790\u603B\u91CF\u7ECF\u6D4E\u6D3B\u52A8\u4E0E\u5B8F\u89C2\u653F\u7B56\u7684\u6A21\u578B\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ20001",
        "reference": "https://pickmysubjects.github.io/subject/ECON20001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "ECON10003",
          "zh": "ECON10003"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "test",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4
            }
          },
          {
            "kind": "assignment",
            "weight": 12.5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 12.5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON20002": {
        "term": "2027",
        "overview": "Develops microeconomic models of consumers, firms and market outcomes.",
        "overviewZh": "\u53D1\u5C55\u6D88\u8D39\u8005\u3001\u4F01\u4E1A\u4E0E\u5E02\u573A\u7ED3\u679C\u7684\u5FAE\u89C2\u7ECF\u6D4E\u6A21\u578B\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ20002",
        "reference": "https://pickmysubjects.github.io/subject/ECON20002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "summer",
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "ECON10004",
          "zh": "ECON10004"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "participation",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "quiz",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "test",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6,
              "to": 8
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON20003": {
        "term": "2027",
        "overview": "Extends quantitative methods for economic modelling and empirical analysis.",
        "overviewZh": "\u6DF1\u5316\u7ECF\u6D4E\u5EFA\u6A21\u4E0E\u5B9E\u8BC1\u5206\u6790\u7684\u5B9A\u91CF\u65B9\u6CD5\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ20003",
        "reference": "https://pickmysubjects.github.io/subject/ECON20003/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "summer",
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ECON10005 OR MAST10010 OR MAST10011 OR MAST20004 OR MAST20006)",
          "zh": "\uFF08ECON10005 \u6216 MAST10010 \u6216 MAST10011 \u6216 MAST20004 \u6216 MAST20006\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 4,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          },
          {
            "kind": "test",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON20004": {
        "term": "2027",
        "overview": "Examines environmental externalities and the economics of policy responses.",
        "overviewZh": "\u7814\u7A76\u73AF\u5883\u5916\u90E8\u6027\u53CA\u653F\u7B56\u5E94\u5BF9\u7684\u7ECF\u6D4E\u5B66\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ20004",
        "reference": "https://pickmysubjects.github.io/subject/ECON20004/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "ECON10004",
          "zh": "ECON10004"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "test",
            "weight": 30,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON20005": {
        "term": "2027",
        "overview": "Studies competition, market structure and strategic decisions by firms.",
        "overviewZh": "\u7814\u7A76\u7ADE\u4E89\u3001\u5E02\u573A\u7ED3\u6784\u4E0E\u4F01\u4E1A\u6218\u7565\u51B3\u7B56\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ20005",
        "reference": "https://pickmysubjects.github.io/subject/ECON20005/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "ECON10004",
          "zh": "ECON10004"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 6,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4
            }
          },
          {
            "kind": "assignment",
            "weight": 7,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 8
            }
          },
          {
            "kind": "assignment",
            "weight": 7,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          },
          {
            "kind": "quiz",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "other",
              "text": "In lectures throughout the semester"
            }
          },
          {
            "kind": "participation",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "other",
              "text": "In tutorials throughout the semester"
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON20006": {
        "term": "2027",
        "overview": "Explores business economics in electronic markets and digital commerce.",
        "overviewZh": "\u63A2\u8BA8\u7535\u5B50\u5E02\u573A\u4E0E\u6570\u5B57\u5546\u52A1\u4E2D\u7684\u5546\u4E1A\u7ECF\u6D4E\u5B66\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ20006",
        "reference": "https://pickmysubjects.github.io/subject/ECON20006/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "ECON10004",
          "zh": "ECON10004"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ECON20007": {
        "term": "2027",
        "overview": "Examines international economic integration and its effects on economies.",
        "overviewZh": "\u7814\u7A76\u56FD\u9645\u7ECF\u6D4E\u4E00\u4F53\u5316\u53CA\u5176\u5BF9\u5404\u7ECF\u6D4E\u4F53\u7684\u5F71\u54CD\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ20007",
        "reference": "https://pickmysubjects.github.io/subject/ECON20007/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "ECON10004",
          "zh": "ECON10004"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "quiz",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 2,
              "to": 12
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON20008": {
        "term": "2027",
        "overview": "Examines Australian economic development through a historical lens.",
        "overviewZh": "\u4ECE\u5386\u53F2\u89D2\u5EA6\u7814\u7A76\u6FB3\u5927\u5229\u4E9A\u7ECF\u6D4E\u53D1\u5C55\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ20008",
        "reference": "https://pickmysubjects.github.io/subject/ECON20008/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "(ECON10003 AND ECON10004)",
          "zh": "\uFF08ECON10003 \u4E14 ECON10004\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ECON20011": {
        "term": "2027",
        "overview": "Applies economic reasoning to sports markets and sporting organisations.",
        "overviewZh": "\u5C06\u7ECF\u6D4E\u5B66\u63A8\u7406\u5E94\u7528\u4E8E\u4F53\u80B2\u5E02\u573A\u4E0E\u4F53\u80B2\u7EC4\u7EC7\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ20011",
        "reference": "https://pickmysubjects.github.io/subject/ECON20011/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "ECON10004",
          "zh": "ECON10004"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ECON20013": {
        "term": "2027",
        "overview": "Examines how institutions and other factors shape long run economic prosperity.",
        "overviewZh": "\u7814\u7A76\u5236\u5EA6\u7B49\u56E0\u7D20\u5982\u4F55\u5F71\u54CD\u957F\u671F\u7ECF\u6D4E\u7E41\u8363\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ20013",
        "reference": "https://pickmysubjects.github.io/subject/ECON20013/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "test",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "participation",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "end"
            }
          }
        ]
      },
      "ECON20014": {
        "term": "2027",
        "overview": "Explores selected economics and commerce questions in a seminar setting.",
        "overviewZh": "\u901A\u8FC7\u7814\u8BA8\u7814\u7A76\u7279\u5B9A\u7ECF\u6D4E\u4E0E\u5546\u79D1\u95EE\u9898\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ20014",
        "reference": "https://pickmysubjects.github.io/subject/ECON20014/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "((ECON10005 AND ECON20002) AND Coordinator permission)",
          "zh": "\uFF08\uFF08ECON10005 \u4E14 ECON20002\uFF09 \u4E14 \u8BFE\u7A0B\u534F\u8C03\u5458\u8BB8\u53EF\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ECON30001": {
        "term": "2027",
        "overview": "Examines international trade policy and the economic effects of trade barriers.",
        "overviewZh": "\u7814\u7A76\u56FD\u9645\u8D38\u6613\u653F\u7B56\u4E0E\u8D38\u6613\u58C1\u5792\u7684\u7ECF\u6D4E\u5F71\u54CD\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30001",
        "reference": "https://pickmysubjects.github.io/subject/ECON30001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "ECON20002",
          "zh": "ECON20002"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "quiz",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 7
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON30002": {
        "term": "2027",
        "overview": "Studies economic development and the factors shaping growth and living standards.",
        "overviewZh": "\u7814\u7A76\u7ECF\u6D4E\u53D1\u5C55\u53CA\u5F71\u54CD\u589E\u957F\u4E0E\u751F\u6D3B\u6C34\u5E73\u7684\u56E0\u7D20\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30002",
        "reference": "https://pickmysubjects.github.io/subject/ECON30002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "(((ECOM20001 OR ECON20003) AND ECON20002) OR (MAST20005 AND (MAST20004 OR MAST20006)))",
          "zh": "\uFF08\uFF08\uFF08ECOM20001 \u6216 ECON20003\uFF09 \u4E14 ECON20002\uFF09 \u6216 \uFF08MAST20005 \u4E14 \uFF08MAST20004 \u6216 MAST20006\uFF09\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ECON30003": {
        "term": "2027",
        "overview": "Examines industry structure, firm behaviour and competitive outcomes.",
        "overviewZh": "\u7814\u7A76\u4EA7\u4E1A\u7ED3\u6784\u3001\u4F01\u4E1A\u884C\u4E3A\u4E0E\u7ADE\u4E89\u7ED3\u679C\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30003",
        "reference": "https://pickmysubjects.github.io/subject/ECON30003/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ECON20005 OR ECON20002)",
          "zh": "\uFF08ECON20005 \u6216 ECON20002\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 7
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11
            }
          },
          {
            "kind": "presentation",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11,
              "to": 12
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON30005": {
        "term": "2027",
        "overview": "Explores the role of money, banks and financial intermediation in the economy.",
        "overviewZh": "\u63A2\u8BA8\u8D27\u5E01\u3001\u94F6\u884C\u4E0E\u91D1\u878D\u4E2D\u4ECB\u5728\u7ECF\u6D4E\u4E2D\u7684\u4F5C\u7528\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30005",
        "reference": "https://pickmysubjects.github.io/subject/ECON30005/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ECON20001 AND ECON20002)",
          "zh": "\uFF08ECON20001 \u4E14 ECON20002\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11
            }
          },
          {
            "kind": "quiz",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON30006": {
        "term": "2027",
        "overview": "Examines labour markets, employment and wage determination.",
        "overviewZh": "\u7814\u7A76\u52B3\u52A8\u529B\u5E02\u573A\u3001\u5C31\u4E1A\u4E0E\u5DE5\u8D44\u51B3\u5B9A\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30006",
        "reference": "https://pickmysubjects.github.io/subject/ECON30006/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "((ECOM20001 OR ECON20003) AND ECON20002)",
          "zh": "\uFF08\uFF08ECOM20001 \u6216 ECON20003\uFF09 \u4E14 ECON20002\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ECON30007": {
        "term": "2027",
        "overview": "Applies economic analysis to food production, markets and policy.",
        "overviewZh": "\u5C06\u7ECF\u6D4E\u5206\u6790\u5E94\u7528\u4E8E\u98DF\u54C1\u751F\u4EA7\u3001\u5E02\u573A\u4E0E\u653F\u7B56\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30007",
        "reference": "https://pickmysubjects.github.io/subject/ECON30007/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "ECON20002",
          "zh": "ECON20002"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ECON30008": {
        "term": "2027",
        "overview": "Examines the historical development of major economic ideas.",
        "overviewZh": "\u7814\u7A76\u4E3B\u8981\u7ECF\u6D4E\u601D\u60F3\u7684\u5386\u53F2\u53D1\u5C55\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30008",
        "reference": "https://pickmysubjects.github.io/subject/ECON30008/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "(ECON20001 AND ECON20002)",
          "zh": "\uFF08ECON20001 \u4E14 ECON20002\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ECON30009": {
        "term": "2027",
        "overview": "Develops advanced macroeconomic analysis of aggregate behaviour and policy.",
        "overviewZh": "\u6DF1\u5316\u603B\u91CF\u884C\u4E3A\u4E0E\u653F\u7B56\u7684\u5B8F\u89C2\u7ECF\u6D4E\u5206\u6790\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30009",
        "reference": "https://pickmysubjects.github.io/subject/ECON30009/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ECON20001 AND ECON20002)",
          "zh": "\uFF08ECON20001 \u4E14 ECON20002\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 8,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5
            }
          },
          {
            "kind": "test",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "mid"
            }
          },
          {
            "kind": "assignment",
            "weight": 7,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10
            }
          },
          {
            "kind": "exam",
            "weight": 65,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON30010": {
        "term": "2027",
        "overview": "Develops advanced microeconomic analysis of choices and market interactions.",
        "overviewZh": "\u6DF1\u5316\u9009\u62E9\u4E0E\u5E02\u573A\u4E92\u52A8\u7684\u5FAE\u89C2\u7ECF\u6D4E\u5206\u6790\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30010",
        "reference": "https://pickmysubjects.github.io/subject/ECON30010/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ECON20001 AND ECON20002)",
          "zh": "\uFF08ECON20001 \u4E14 ECON20002\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 35,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 65,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON30011": {
        "term": "2027",
        "overview": "Examines economic questions in energy and transport systems.",
        "overviewZh": "\u7814\u7A76\u80FD\u6E90\u4E0E\u4EA4\u901A\u7CFB\u7EDF\u4E2D\u7684\u7ECF\u6D4E\u95EE\u9898\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30011",
        "reference": "https://pickmysubjects.github.io/subject/ECON30011/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "ECON20002",
          "zh": "ECON20002"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 4,
        "passFail": false,
        "components": [
          {
            "kind": "quiz",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON30013": {
        "term": "2027",
        "overview": "Applies economic analysis to public policy questions and tradeoffs.",
        "overviewZh": "\u5C06\u7ECF\u6D4E\u5206\u6790\u5E94\u7528\u4E8E\u516C\u5171\u653F\u7B56\u95EE\u9898\u53CA\u5176\u6743\u8861\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30013",
        "reference": "https://pickmysubjects.github.io/subject/ECON30013/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "ECON20002",
          "zh": "ECON20002"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "quiz",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 3,
              "to": 12
            }
          },
          {
            "kind": "project",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5
            }
          },
          {
            "kind": "presentation",
            "weight": 5,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5
            }
          },
          {
            "kind": "project",
            "weight": 12.5,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 8
            }
          },
          {
            "kind": "project",
            "weight": 12.5,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON30016": {
        "term": "2027",
        "overview": "Examines the economic effects and design of taxation.",
        "overviewZh": "\u7814\u7A76\u7A0E\u6536\u8BBE\u8BA1\u53CA\u5176\u7ECF\u6D4E\u5F71\u54CD\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30016",
        "reference": "https://pickmysubjects.github.io/subject/ECON30016/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "ECON20002",
          "zh": "ECON20002"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ECON30017": {
        "term": "2027",
        "overview": "Studies how incentives and organisational structures influence economic behaviour.",
        "overviewZh": "\u7814\u7A76\u6FC0\u52B1\u4E0E\u7EC4\u7EC7\u7ED3\u6784\u5982\u4F55\u5F71\u54CD\u7ECF\u6D4E\u884C\u4E3A\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30017",
        "reference": "https://pickmysubjects.github.io/subject/ECON30017/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "ECON30010",
          "zh": "ECON30010"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ECON30018": {
        "term": "2027",
        "overview": "Applies economic reasoning to legal rules and their consequences.",
        "overviewZh": "\u8FD0\u7528\u7ECF\u6D4E\u5B66\u63A8\u7406\u5206\u6790\u6CD5\u5F8B\u89C4\u5219\u53CA\u5176\u540E\u679C\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30018",
        "reference": "https://pickmysubjects.github.io/subject/ECON30018/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "ECON20002",
          "zh": "ECON20002"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON30019": {
        "term": "2027",
        "overview": "Examines how psychological factors affect economic decisions.",
        "overviewZh": "\u7814\u7A76\u5FC3\u7406\u56E0\u7D20\u5982\u4F55\u5F71\u54CD\u7ECF\u6D4E\u51B3\u7B56\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30019",
        "reference": "https://pickmysubjects.github.io/subject/ECON30019/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "ECON20002",
          "zh": "ECON20002"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "quiz",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 8
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON30020": {
        "term": "2027",
        "overview": "Uses mathematical methods to formulate and analyse economic models.",
        "overviewZh": "\u8FD0\u7528\u6570\u5B66\u65B9\u6CD5\u5EFA\u7ACB\u5E76\u5206\u6790\u7ECF\u6D4E\u6A21\u578B\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30020",
        "reference": "https://pickmysubjects.github.io/subject/ECON30020/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((ECON20001 OR ECON20002) OR Admission to MC-AEMTRCS OR Admission to MC-AECOENH OR Admission to MC-COMFIN)",
          "zh": "\uFF08\uFF08ECON20001 \u6216 ECON20002\uFF09 \u6216 \u83B7\u51C6\u8FDB\u5165 MC-AEMTRCS \u6216 \u83B7\u51C6\u8FDB\u5165 MC-AECOENH \u6216 \u83B7\u51C6\u8FDB\u5165 MC-COMFIN\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10
            }
          },
          {
            "kind": "test",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 7
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON30022": {
        "term": "2027",
        "overview": "Examines how experiments can test economic predictions and behaviour.",
        "overviewZh": "\u7814\u7A76\u5982\u4F55\u901A\u8FC7\u5B9E\u9A8C\u68C0\u9A8C\u7ECF\u6D4E\u9884\u6D4B\u4E0E\u884C\u4E3A\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30022",
        "reference": "https://pickmysubjects.github.io/subject/ECON30022/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "ECON20002",
          "zh": "ECON20002"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          },
          {
            "kind": "quiz",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON30023": {
        "term": "2027",
        "overview": "Examines health care markets and economic questions in health policy.",
        "overviewZh": "\u7814\u7A76\u533B\u7597\u5E02\u573A\u4E0E\u536B\u751F\u653F\u7B56\u4E2D\u7684\u7ECF\u6D4E\u95EE\u9898\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30023",
        "reference": "https://pickmysubjects.github.io/subject/ECON30023/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "(ECON20002 AND (ECOM20001 OR ECON20003))",
          "zh": "\uFF08ECON20002 \u4E14 \uFF08ECOM20001 \u6216 ECON20003\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ECON30024": {
        "term": "2027",
        "overview": "Explores how economic models explain financial market behaviour.",
        "overviewZh": "\u63A2\u8BA8\u7ECF\u6D4E\u6A21\u578B\u5982\u4F55\u89E3\u91CA\u91D1\u878D\u5E02\u573A\u884C\u4E3A\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30024",
        "reference": "https://pickmysubjects.github.io/subject/ECON30024/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(((ECON20001 AND ECON20002) AND (ECOM20001 OR ECON20003)) OR (MAST20005 AND (MAST20004 OR MAST20006)))",
          "zh": "\uFF08\uFF08\uFF08ECON20001 \u4E14 ECON20002\uFF09 \u4E14 \uFF08ECOM20001 \u6216 ECON20003\uFF09\uFF09 \u6216 \uFF08MAST20005 \u4E14 \uFF08MAST20004 \u6216 MAST20006\uFF09\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 6,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5
            }
          },
          {
            "kind": "test",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 7
            }
          },
          {
            "kind": "assignment",
            "weight": 9,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON30025": {
        "term": "2027",
        "overview": "Applies computational techniques to economic and business modelling.",
        "overviewZh": "\u5C06\u8BA1\u7B97\u65B9\u6CD5\u5E94\u7528\u4E8E\u7ECF\u6D4E\u4E0E\u5546\u4E1A\u5EFA\u6A21\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30025",
        "reference": "https://pickmysubjects.github.io/subject/ECON30025/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((ECOM20001 OR ECON20003) OR (MAST20005 AND (MAST20004 OR MAST20006)))",
          "zh": "\uFF08\uFF08ECOM20001 \u6216 ECON20003\uFF09 \u6216 \uFF08MAST20005 \u4E14 \uFF08MAST20004 \u6216 MAST20006\uFF09\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "ECON30029": {
        "term": "2027",
        "overview": "Examines macroeconomic interactions across open economies.",
        "overviewZh": "\u7814\u7A76\u5F00\u653E\u7ECF\u6D4E\u4F53\u4E4B\u95F4\u7684\u5B8F\u89C2\u7ECF\u6D4E\u4E92\u52A8\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30029",
        "reference": "https://pickmysubjects.github.io/subject/ECON30029/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "(ECON20001 AND ECON20002)",
          "zh": "\uFF08ECON20001 \u4E14 ECON20002\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ECON30030": {
        "term": "2027",
        "overview": "Examines selected topics in Asian economic history.",
        "overviewZh": "\u7814\u7A76\u4E9A\u6D32\u7ECF\u6D4E\u53F2\u7684\u7279\u5B9A\u4E13\u9898\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30030",
        "reference": "https://pickmysubjects.github.io/subject/ECON30030/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "((ECON20001 AND ECON20002) AND (ECOM20001 OR ECON20003))",
          "zh": "\uFF08\uFF08ECON20001 \u4E14 ECON20002\uFF09 \u4E14 \uFF08ECOM20001 \u6216 ECON20003\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "ECON30031": {
        "term": "2027",
        "overview": "Applies economic analysis to agriculture, water and forestry resources.",
        "overviewZh": "\u5C06\u7ECF\u6D4E\u5206\u6790\u5E94\u7528\u4E8E\u519C\u4E1A\u3001\u6C34\u8D44\u6E90\u4E0E\u6797\u4E1A\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/econ30031",
        "reference": "https://pickmysubjects.github.io/subject/ECON30031/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-12",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "ECON20002",
          "zh": "ECON20002"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 4,
        "passFail": false,
        "components": []
      },
      "FNCE10002": {
        "term": "2027",
        "overview": "Introduces the time value of money, investment appraisal and financing decisions.",
        "overviewZh": "\u4ECB\u7ECD\u8D27\u5E01\u65F6\u95F4\u4EF7\u503C\u3001\u6295\u8D44\u8BC4\u4EF7\u4E0E\u878D\u8D44\u51B3\u7B56\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/fnce10002",
        "reference": "https://pickmysubjects.github.io/subject/FNCE10002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "summer",
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((Admission to B-SCI OR Admission to B-SCIEXTD) OR Admission to B-COM OR Mathematical Methods (minimum 25 or equivalent) OR MAST10012)",
          "zh": "\uFF08\uFF08\u83B7\u51C6\u8FDB\u5165 B-SCI \u6216 \u83B7\u51C6\u8FDB\u5165 B-SCIEXTD\uFF09 \u6216 \u83B7\u51C6\u8FDB\u5165 B-COM \u6216 Mathematical Methods\uFF08\u81F3\u5C11 25 \u5206\u6216\u540C\u7B49\u8D44\u683C\uFF09 \u6216 MAST10012\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "test",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5,
              "to": 9
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "FNCE20002": {
        "term": "2027",
        "overview": "Examines the management of financial institutions and their risks.",
        "overviewZh": "\u7814\u7A76\u91D1\u878D\u673A\u6784\u7684\u7BA1\u7406\u4E0E\u98CE\u9669\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/fnce20002",
        "reference": "https://pickmysubjects.github.io/subject/FNCE20002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "(FNCE10002 OR FNCE20001)",
          "zh": "\uFF08FNCE10002 \u6216 FNCE20001\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "FNCE20003": {
        "term": "2027",
        "overview": "Applies finance principles to personal saving, borrowing and investment decisions.",
        "overviewZh": "\u5C06\u91D1\u878D\u539F\u7406\u5E94\u7528\u4E8E\u4E2A\u4EBA\u50A8\u84C4\u3001\u501F\u8D37\u4E0E\u6295\u8D44\u51B3\u7B56\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/fnce20003",
        "reference": "https://pickmysubjects.github.io/subject/FNCE20003/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "FNCE10002",
          "zh": "FNCE10002"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6,
              "to": 8
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4,
              "to": 10
            }
          },
          {
            "kind": "test",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5,
              "to": 9
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "FNCE20005": {
        "term": "2027",
        "overview": "Examines corporate investment, financing and distribution decisions.",
        "overviewZh": "\u7814\u7A76\u4F01\u4E1A\u7684\u6295\u8D44\u3001\u878D\u8D44\u4E0E\u5206\u914D\u51B3\u7B56\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/fnce20005",
        "reference": "https://pickmysubjects.github.io/subject/FNCE20005/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "summer",
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "FNCE10002",
          "zh": "FNCE10002"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "test",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5,
              "to": 9
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "quiz",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 3,
              "to": 5
            }
          }
        ]
      },
      "FNCE20006": {
        "term": "2027",
        "overview": "Explores the structure and functions of financial markets and institutions.",
        "overviewZh": "\u63A2\u8BA8\u91D1\u878D\u5E02\u573A\u4E0E\u91D1\u878D\u673A\u6784\u7684\u7ED3\u6784\u548C\u529F\u80FD\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/fnce20006",
        "reference": "https://pickmysubjects.github.io/subject/FNCE20006/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "FNCE10002",
          "zh": "FNCE10002"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "quiz",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "test",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5,
              "to": 9
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "FNCE30001": {
        "term": "2027",
        "overview": "Studies portfolio decisions, investment risk and the valuation of securities.",
        "overviewZh": "\u7814\u7A76\u6295\u8D44\u7EC4\u5408\u51B3\u7B56\u3001\u6295\u8D44\u98CE\u9669\u4E0E\u8BC1\u5238\u4F30\u503C\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/fnce30001",
        "reference": "https://pickmysubjects.github.io/subject/FNCE30001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((FNCE20001 AND (ECOM20001 OR ECON20003 OR MAST20004 OR MAST20005 OR MAST20006 OR MAST20029)) OR (FNCE20005 AND (ECOM20001 OR ECON20003 OR MAST20005 OR MAST20004 OR MAST20006 OR MAST20029)))",
          "zh": "\uFF08\uFF08FNCE20001 \u4E14 \uFF08ECOM20001 \u6216 ECON20003 \u6216 MAST20004 \u6216 MAST20005 \u6216 MAST20006 \u6216 MAST20029\uFF09\uFF09 \u6216 \uFF08FNCE20005 \u4E14 \uFF08ECOM20001 \u6216 ECON20003 \u6216 MAST20005 \u6216 MAST20004 \u6216 MAST20006 \u6216 MAST20029\uFF09\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4,
              "to": 8
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9,
              "to": 11
            }
          },
          {
            "kind": "test",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5,
              "to": 9
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "FNCE30003": {
        "term": "2027",
        "overview": "Examines financial decisions in international markets, including exchange rate exposure.",
        "overviewZh": "\u7814\u7A76\u56FD\u9645\u5E02\u573A\u4E2D\u7684\u91D1\u878D\u51B3\u7B56\u53CA\u6C47\u7387\u98CE\u9669\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/fnce30003",
        "reference": "https://pickmysubjects.github.io/subject/FNCE30003/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((FNCE20005 OR FNCE20001) AND (ECOM20001 OR ECON20003 OR MAST20004 OR MAST20005 OR MAST20006 OR MAST20029))",
          "zh": "\uFF08\uFF08FNCE20005 \u6216 FNCE20001\uFF09 \u4E14 \uFF08ECOM20001 \u6216 ECON20003 \u6216 MAST20004 \u6216 MAST20005 \u6216 MAST20006 \u6216 MAST20029\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "test",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5,
              "to": 9
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5,
              "to": 8
            }
          },
          {
            "kind": "exam",
            "weight": 70,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "FNCE30006": {
        "term": "2027",
        "overview": "Explores financing choices and valuation for new ventures.",
        "overviewZh": "\u63A2\u8BA8\u521B\u4E1A\u4F01\u4E1A\u7684\u878D\u8D44\u9009\u62E9\u4E0E\u4F30\u503C\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/fnce30006",
        "reference": "https://pickmysubjects.github.io/subject/FNCE30006/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((FNCE20005 OR FNCE20001) AND (ECOM20001 OR ECON20003 OR MAST20004 OR MAST20005 OR MAST20006 OR MAST20029))",
          "zh": "\uFF08\uFF08FNCE20005 \u6216 FNCE20001\uFF09 \u4E14 \uFF08ECOM20001 \u6216 ECON20003 \u6216 MAST20004 \u6216 MAST20005 \u6216 MAST20006 \u6216 MAST20029\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "quiz",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 2,
              "to": 12
            }
          },
          {
            "kind": "project",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 8,
              "to": 11
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "FNCE30007": {
        "term": "2027",
        "overview": "Examines derivative contracts and their use in pricing and risk management.",
        "overviewZh": "\u7814\u7A76\u884D\u751F\u5408\u7EA6\u53CA\u5176\u5728\u5B9A\u4EF7\u4E0E\u98CE\u9669\u7BA1\u7406\u4E2D\u7684\u5E94\u7528\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/fnce30007",
        "reference": "https://pickmysubjects.github.io/subject/FNCE30007/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((FNCE20005 OR FNCE20001) AND (MAST20029 OR ECOM20001 OR ECON20003 OR MAST20004 OR MAST20005 OR MAST20006))",
          "zh": "\uFF08\uFF08FNCE20005 \u6216 FNCE20001\uFF09 \u4E14 \uFF08MAST20029 \u6216 ECOM20001 \u6216 ECON20003 \u6216 MAST20004 \u6216 MAST20005 \u6216 MAST20006\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "test",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5,
              "to": 9
            }
          },
          {
            "kind": "exam",
            "weight": 65,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "FNCE30008": {
        "term": "2027",
        "overview": "Examines practical questions in financial markets and financial decision making.",
        "overviewZh": "\u7814\u7A76\u91D1\u878D\u5E02\u573A\u4E0E\u91D1\u878D\u51B3\u7B56\u4E2D\u7684\u5B9E\u8DF5\u95EE\u9898\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/fnce30008",
        "reference": "https://pickmysubjects.github.io/subject/FNCE30008/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(FNCE10002 OR FNCE10001)",
          "zh": "\uFF08FNCE10002 \u6216 FNCE10001\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 30,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 3,
              "to": 7
            }
          },
          {
            "kind": "presentation",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 7,
              "to": 8
            }
          },
          {
            "kind": "report",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "other",
              "text": "Week 14"
            }
          },
          {
            "kind": "assignment",
            "weight": 35,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9,
              "to": 11
            }
          }
        ]
      },
      "FNCE30009": {
        "term": "2027",
        "overview": "Examines ethical responsibilities and dilemmas in finance.",
        "overviewZh": "\u7814\u7A76\u91D1\u878D\u9886\u57DF\u7684\u4F26\u7406\u8D23\u4EFB\u4E0E\u56F0\u5883\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/fnce30009",
        "reference": "https://pickmysubjects.github.io/subject/FNCE30009/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "summer"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(FNCE20005 OR FNCE20001)",
          "zh": "\uFF08FNCE20005 \u6216 FNCE20001\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "FNCE30010": {
        "term": "2027",
        "overview": "Explores quantitative approaches to designing and evaluating trading strategies.",
        "overviewZh": "\u63A2\u8BA8\u8BBE\u8BA1\u4E0E\u8BC4\u4F30\u4EA4\u6613\u7B56\u7565\u7684\u5B9A\u91CF\u65B9\u6CD5\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/fnce30010",
        "reference": "https://pickmysubjects.github.io/subject/FNCE30010/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((ECOM20001 OR ECON20003 OR MAST20004 OR MAST20005 OR MAST20006) AND Equivalent study or other conditions; see Handbook)",
          "zh": "\uFF08\uFF08ECOM20001 \u6216 ECON20003 \u6216 MAST20004 \u6216 MAST20005 \u6216 MAST20006\uFF09 \u4E14 \u540C\u7B49\u5B66\u4E60\u7ECF\u5386\u6216\u5176\u4ED6\u6761\u4EF6\uFF1B\u8BF7\u67E5\u770B Handbook\uFF09"
        },
        "corequisites": {
          "en": "FNCE30001",
          "zh": "FNCE30001"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 13,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5
            }
          },
          {
            "kind": "assignment",
            "weight": 12,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9
            }
          },
          {
            "kind": "assignment",
            "weight": 25,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "FNCE30011": {
        "term": "2027",
        "overview": "Develops corporate valuation approaches using financial and market information.",
        "overviewZh": "\u5229\u7528\u8D22\u52A1\u4E0E\u5E02\u573A\u4FE1\u606F\u53D1\u5C55\u4F01\u4E1A\u4F30\u503C\u65B9\u6CD5\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/fnce30011",
        "reference": "https://pickmysubjects.github.io/subject/FNCE30011/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((FNCE20005 OR FNCE20001) AND (ECOM20001 OR ECON20003 OR MAST20004 OR MAST20005 OR MAST20006 OR MAST20029))",
          "zh": "\uFF08\uFF08FNCE20005 \u6216 FNCE20001\uFF09 \u4E14 \uFF08ECOM20001 \u6216 ECON20003 \u6216 MAST20004 \u6216 MAST20005 \u6216 MAST20006 \u6216 MAST20029\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "test",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4,
              "to": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 8,
              "to": 10
            }
          },
          {
            "kind": "exam",
            "weight": 65,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "FNCE30013": {
        "term": "2027",
        "overview": "Examines how sustainability considerations enter investment analysis.",
        "overviewZh": "\u7814\u7A76\u53EF\u6301\u7EED\u53D1\u5C55\u56E0\u7D20\u5982\u4F55\u878D\u5165\u6295\u8D44\u5206\u6790\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/fnce30013",
        "reference": "https://pickmysubjects.github.io/subject/FNCE30013/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "FNCE20005",
          "zh": "FNCE20005"
        },
        "corequisites": {
          "en": "(FNCE30007 AND FNCE30001)",
          "zh": "\uFF08FNCE30007 \u4E14 FNCE30001\uFF09"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 40,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "late"
            }
          },
          {
            "kind": "presentation",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "late"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "FNCE30014": {
        "term": "2027",
        "overview": "Explores machine learning applications to financial data and decisions.",
        "overviewZh": "\u63A2\u8BA8\u673A\u5668\u5B66\u4E60\u5728\u91D1\u878D\u6570\u636E\u4E0E\u51B3\u7B56\u4E2D\u7684\u5E94\u7528\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/fnce30014",
        "reference": "https://pickmysubjects.github.io/subject/FNCE30014/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "((FNCE10002 OR FNCE20001) AND (ECOM20001 OR ECON20003 OR ECON20005))",
          "zh": "\uFF08\uFF08FNCE10002 \u6216 FNCE20001\uFF09 \u4E14 \uFF08ECOM20001 \u6216 ECON20003 \u6216 ECON20005\uFF09\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "test",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 3,
              "to": 8
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "end"
            }
          },
          {
            "kind": "exam",
            "weight": 40,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "FNCE30015": {
        "term": "2027",
        "overview": "Examines how psychology and biases influence financial decisions and markets.",
        "overviewZh": "\u7814\u7A76\u5FC3\u7406\u4E0E\u504F\u5DEE\u5982\u4F55\u5F71\u54CD\u91D1\u878D\u51B3\u7B56\u53CA\u5E02\u573A\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/fnce30015",
        "reference": "https://pickmysubjects.github.io/subject/FNCE30015/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(FNCE10002 AND ECON10005)",
          "zh": "\uFF08FNCE10002 \u4E14 ECON10005\uFF09"
        },
        "corequisites": {
          "en": "FNCE30001",
          "zh": "FNCE30001"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "quiz",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 2,
              "to": 12
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "IBUS20006": {
        "term": "2027",
        "overview": "Examines business environments and practices across the Asia Pacific region.",
        "overviewZh": "\u7814\u7A76\u4E9A\u592A\u5730\u533A\u7684\u5546\u4E1A\u73AF\u5883\u4E0E\u7ECF\u8425\u5B9E\u8DF5\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/ibus20006",
        "reference": "https://pickmysubjects.github.io/subject/IBUS20006/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "At least 100 credit points",
          "zh": "\u81F3\u5C11 100 \u5B66\u5206"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "IBUS20007": {
        "term": "2027",
        "overview": "Explores international business through an applied experience.",
        "overviewZh": "\u901A\u8FC7\u5B9E\u8DF5\u4F53\u9A8C\u63A2\u8BA8\u56FD\u9645\u5546\u52A1\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/ibus20007",
        "reference": "https://pickmysubjects.github.io/subject/IBUS20007/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "summer",
          "winter"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(Admission to B-COM AND At least 50 credit points AND Coordinator permission)",
          "zh": "\uFF08\u83B7\u51C6\u8FDB\u5165 B-COM \u4E14 \u81F3\u5C11 50 \u5B66\u5206 \u4E14 \u8BFE\u7A0B\u534F\u8C03\u5458\u8BB8\u53EF\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 8,
        "passFail": false,
        "components": [
          {
            "kind": "project",
            "weight": 40,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "test",
            "weight": 30,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "report",
            "weight": 30,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "assessmentPeriod"
            }
          }
        ]
      },
      "IBUS30002": {
        "term": "2027",
        "overview": "Examines governance arrangements and accountability in international corporations.",
        "overviewZh": "\u7814\u7A76\u56FD\u9645\u4F01\u4E1A\u7684\u6CBB\u7406\u5B89\u6392\u4E0E\u95EE\u8D23\u673A\u5236\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/ibus30002",
        "reference": "https://pickmysubjects.github.io/subject/IBUS30002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "MGMT20001",
          "zh": "MGMT20001"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "MGMT10002": {
        "term": "2027",
        "overview": "Introduces management functions and their application to organisations.",
        "overviewZh": "\u4ECB\u7ECD\u7BA1\u7406\u804C\u80FD\u53CA\u5176\u5728\u7EC4\u7EC7\u4E2D\u7684\u5E94\u7528\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt10002",
        "reference": "https://pickmysubjects.github.io/subject/MGMT10002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11
            }
          },
          {
            "kind": "quiz",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MGMT10003": {
        "term": "2027",
        "overview": "Examines how organisations are structured and managed.",
        "overviewZh": "\u7814\u7A76\u7EC4\u7EC7\u7684\u7ED3\u6784\u4E0E\u7BA1\u7406\u65B9\u5F0F\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt10003",
        "reference": "https://pickmysubjects.github.io/subject/MGMT10003/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3.5,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 2,
              "to": 10
            }
          },
          {
            "kind": "test",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 7
            }
          },
          {
            "kind": "assignment",
            "weight": 30,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "end"
            }
          }
        ]
      },
      "MGMT20001": {
        "term": "2027",
        "overview": "Examines individual and group behaviour in organisations.",
        "overviewZh": "\u7814\u7A76\u7EC4\u7EC7\u4E2D\u4E2A\u4F53\u4E0E\u7FA4\u4F53\u7684\u884C\u4E3A\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt20001",
        "reference": "https://pickmysubjects.github.io/subject/MGMT20001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5,
              "to": 6
            }
          },
          {
            "kind": "report",
            "weight": 30,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9,
              "to": 10
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MGMT20002": {
        "term": "2027",
        "overview": "Explores the management of processes and projects.",
        "overviewZh": "\u63A2\u8BA8\u6D41\u7A0B\u4E0E\u9879\u76EE\u7BA1\u7406\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt20002",
        "reference": "https://pickmysubjects.github.io/subject/MGMT20002/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "participation",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "quiz",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5,
              "to": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9,
              "to": 10
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11,
              "to": 12
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MGMT20004": {
        "term": "2027",
        "overview": "Examines how people are recruited, developed and managed at work.",
        "overviewZh": "\u7814\u7A76\u804C\u573A\u4E2D\u7684\u4EBA\u5458\u62DB\u8058\u3001\u53D1\u5C55\u4E0E\u7BA1\u7406\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt20004",
        "reference": "https://pickmysubjects.github.io/subject/MGMT20004/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 2,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 3,
              "to": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11,
              "to": 12
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MGMT20005": {
        "term": "2027",
        "overview": "Applies decision analysis methods to business choices under uncertainty.",
        "overviewZh": "\u5C06\u51B3\u7B56\u5206\u6790\u65B9\u6CD5\u5E94\u7528\u4E8E\u4E0D\u786E\u5B9A\u6761\u4EF6\u4E0B\u7684\u5546\u4E1A\u9009\u62E9\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt20005",
        "reference": "https://pickmysubjects.github.io/subject/MGMT20005/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ECON10005 OR MAST10010 OR MAST10024 OR MAST20004 OR MAST20005 OR MAST20006)",
          "zh": "\uFF08ECON10005 \u6216 MAST10010 \u6216 MAST10024 \u6216 MAST20004 \u6216 MAST20005 \u6216 MAST20006\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6,
              "to": 7
            }
          },
          {
            "kind": "assignment",
            "weight": 25,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MGMT20009": {
        "term": "2027",
        "overview": "Examines employment relationships and the management of workplace relations.",
        "overviewZh": "\u7814\u7A76\u96C7\u4F63\u5173\u7CFB\u53CA\u804C\u573A\u5173\u7CFB\u7BA1\u7406\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt20009",
        "reference": "https://pickmysubjects.github.io/subject/MGMT20009/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "MGMT20012": {
        "term": "2027",
        "overview": "Applies management concepts to business case analysis.",
        "overviewZh": "\u5C06\u7BA1\u7406\u6982\u5FF5\u7528\u4E8E\u5546\u4E1A\u6848\u4F8B\u5206\u6790\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt20012",
        "reference": "https://pickmysubjects.github.io/subject/MGMT20012/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "Coordinator permission",
          "zh": "\u8BFE\u7A0B\u534F\u8C03\u5458\u8BB8\u53EF"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "MGMT30004": {
        "term": "2027",
        "overview": "Examines management across national and cultural boundaries.",
        "overviewZh": "\u7814\u7A76\u8DE8\u56FD\u5BB6\u4E0E\u6587\u5316\u8FB9\u754C\u7684\u7BA1\u7406\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt30004",
        "reference": "https://pickmysubjects.github.io/subject/MGMT30004/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(MGMT10002 OR MGMT20001 OR MGMT20002 OR MGMT20004)",
          "zh": "\uFF08MGMT10002 \u6216 MGMT20001 \u6216 MGMT20002 \u6216 MGMT20004\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MGMT30006": {
        "term": "2027",
        "overview": "Explores how organisations develop and manage innovation and new ventures.",
        "overviewZh": "\u63A2\u8BA8\u7EC4\u7EC7\u5982\u4F55\u53D1\u5C55\u4E0E\u7BA1\u7406\u521B\u65B0\u548C\u65B0\u4E8B\u4E1A\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt30006",
        "reference": "https://pickmysubjects.github.io/subject/MGMT30006/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(MGMT10002 OR MGMT20001 OR MGMT20002 OR MGMT20004)",
          "zh": "\uFF08MGMT10002 \u6216 MGMT20001 \u6216 MGMT20002 \u6216 MGMT20004\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5
            }
          },
          {
            "kind": "presentation",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11,
              "to": 12
            }
          },
          {
            "kind": "assignment",
            "weight": 25,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          },
          {
            "kind": "exam",
            "weight": 40,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MGMT30008": {
        "term": "2027",
        "overview": "Examines management decisions in relation to sustainability.",
        "overviewZh": "\u7814\u7A76\u4E0E\u53EF\u6301\u7EED\u53D1\u5C55\u76F8\u5173\u7684\u7BA1\u7406\u51B3\u7B56\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt30008",
        "reference": "https://pickmysubjects.github.io/subject/MGMT30008/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "MGMT20001",
          "zh": "MGMT20001"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "early"
            }
          },
          {
            "kind": "assignment",
            "weight": 30,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "late"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MGMT30011": {
        "term": "2027",
        "overview": "Examines coordination and decision making across supply chain networks.",
        "overviewZh": "\u7814\u7A76\u4F9B\u5E94\u94FE\u7F51\u7EDC\u4E2D\u7684\u534F\u8C03\u4E0E\u51B3\u7B56\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt30011",
        "reference": "https://pickmysubjects.github.io/subject/MGMT30011/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(MGMT10002 OR MGMT20001 OR MGMT20002 OR MGMT20004)",
          "zh": "\uFF08MGMT10002 \u6216 MGMT20001 \u6216 MGMT20002 \u6216 MGMT20004\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "participation",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "project",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5,
              "to": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10,
              "to": 11
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MGMT30012": {
        "term": "2027",
        "overview": "Develops management consulting skills through analysis and recommendations.",
        "overviewZh": "\u901A\u8FC7\u5206\u6790\u548C\u5EFA\u8BAE\u57F9\u517B\u7BA1\u7406\u54A8\u8BE2\u80FD\u529B\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt30012",
        "reference": "https://pickmysubjects.github.io/subject/MGMT30012/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(At least 150 credit points AND Coordinator permission)",
          "zh": "\uFF08\u81F3\u5C11 150 \u5B66\u5206 \u4E14 \u8BFE\u7A0B\u534F\u8C03\u5458\u8BB8\u53EF\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 2.5,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 25,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "project",
            "weight": 5,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5
            }
          },
          {
            "kind": "presentation",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9,
              "to": 10
            }
          },
          {
            "kind": "presentation",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11
            }
          },
          {
            "kind": "report",
            "weight": 35,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          }
        ]
      },
      "MGMT30013": {
        "term": "2027",
        "overview": "Examines how strategic choices can create and sustain competitive advantage.",
        "overviewZh": "\u7814\u7A76\u6218\u7565\u9009\u62E9\u5982\u4F55\u521B\u9020\u5E76\u7EF4\u6301\u7ADE\u4E89\u4F18\u52BF\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt30013",
        "reference": "https://pickmysubjects.github.io/subject/MGMT30013/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(MGMT20001 OR MGMT20002 OR MGMT20004)",
          "zh": "\uFF08MGMT20001 \u6216 MGMT20002 \u6216 MGMT20004\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5,
              "to": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 30,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11,
              "to": 12
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MGMT30015": {
        "term": "2027",
        "overview": "Examines career development and the management of work over time.",
        "overviewZh": "\u7814\u7A76\u804C\u4E1A\u53D1\u5C55\u4E0E\u957F\u671F\u5DE5\u4F5C\u7BA1\u7406\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt30015",
        "reference": "https://pickmysubjects.github.io/subject/MGMT30015/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 2,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4
            }
          },
          {
            "kind": "assignment",
            "weight": 25,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 9,
              "to": 12
            }
          },
          {
            "kind": "assignment",
            "weight": 35,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "other",
              "text": "Career inventories across the semester and final portfolio due Week 12"
            }
          }
        ]
      },
      "MGMT30017": {
        "term": "2027",
        "overview": "Applies consulting approaches to management problems in global settings.",
        "overviewZh": "\u5C06\u54A8\u8BE2\u65B9\u6CD5\u5E94\u7528\u4E8E\u5168\u7403\u73AF\u5883\u4E2D\u7684\u7BA1\u7406\u95EE\u9898\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt30017",
        "reference": "https://pickmysubjects.github.io/subject/MGMT30017/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "summer"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(At least 150 credit points AND Coordinator permission)",
          "zh": "\uFF08\u81F3\u5C11 150 \u5B66\u5206 \u4E14 \u8BFE\u7A0B\u534F\u8C03\u5458\u8BB8\u53EF\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": [
          {
            "kind": "presentation",
            "weight": 40,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "other",
              "text": "End of the in-country period"
            }
          },
          {
            "kind": "report",
            "weight": 40,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "end"
            }
          },
          {
            "kind": "presentation",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "end"
            }
          }
        ]
      },
      "MGMT30019": {
        "term": "2027",
        "overview": "Examines changing work practices and their implications for management.",
        "overviewZh": "\u7814\u7A76\u5DE5\u4F5C\u65B9\u5F0F\u7684\u53D8\u5316\u53CA\u5176\u5BF9\u7BA1\u7406\u7684\u5F71\u54CD\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt30019",
        "reference": "https://pickmysubjects.github.io/subject/MGMT30019/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "summer"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3.5,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "report",
            "weight": 30,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "assessmentPeriod"
            }
          },
          {
            "kind": "presentation",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "assessmentPeriod"
            }
          },
          {
            "kind": "exam",
            "weight": 40,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MGMT30020": {
        "term": "2027",
        "overview": "Applies analytics to supply chain and operations decisions.",
        "overviewZh": "\u5C06\u5206\u6790\u65B9\u6CD5\u5E94\u7528\u4E8E\u4F9B\u5E94\u94FE\u4E0E\u8FD0\u8425\u51B3\u7B56\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt30020",
        "reference": "https://pickmysubjects.github.io/subject/MGMT30020/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ECON20003 OR ECOM20001 OR MGMT20005 OR MKTG20004)",
          "zh": "\uFF08ECON20003 \u6216 ECOM20001 \u6216 MGMT20005 \u6216 MKTG20004\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4,
              "to": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10,
              "to": 12
            }
          },
          {
            "kind": "presentation",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10,
              "to": 12
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MGMT30021": {
        "term": "2027",
        "overview": "Uses workforce data to examine human resource decisions.",
        "overviewZh": "\u5229\u7528\u4EBA\u529B\u6570\u636E\u5206\u6790\u4EBA\u529B\u8D44\u6E90\u51B3\u7B56\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt30021",
        "reference": "https://pickmysubjects.github.io/subject/MGMT30021/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "BUSA20001",
          "zh": "BUSA20001"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4
            }
          },
          {
            "kind": "quiz",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "project",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10,
              "to": 12
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 40,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MGMT30022": {
        "term": "2027",
        "overview": "Develops negotiation skills for business settings.",
        "overviewZh": "\u57F9\u517B\u5546\u4E1A\u573A\u666F\u4E2D\u7684\u8C08\u5224\u80FD\u529B\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt30022",
        "reference": "https://pickmysubjects.github.io/subject/MGMT30022/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 0,
            "group": false,
            "hurdle": true,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "participation",
            "weight": 30,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 30,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "assessmentPeriod"
            }
          },
          {
            "kind": "exam",
            "weight": 40,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MGMT30023": {
        "term": "2027",
        "overview": "Examines employment relations and workplace management at an advanced level.",
        "overviewZh": "\u6DF1\u5165\u7814\u7A76\u96C7\u4F63\u5173\u7CFB\u4E0E\u804C\u573A\u7BA1\u7406\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mgmt30023",
        "reference": "https://pickmysubjects.github.io/subject/MGMT30023/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "MKTG10001": {
        "term": "2027",
        "overview": "Introduces marketing strategy, customer needs and the marketing mix.",
        "overviewZh": "\u4ECB\u7ECD\u8425\u9500\u6218\u7565\u3001\u5BA2\u6237\u9700\u6C42\u4E0E\u8425\u9500\u7EC4\u5408\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mktg10001",
        "reference": "https://pickmysubjects.github.io/subject/MKTG10001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1",
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "report",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "mid"
            }
          },
          {
            "kind": "assignment",
            "weight": 25,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11,
              "to": 12
            }
          },
          {
            "kind": "assignment",
            "weight": 5,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MKTG20001": {
        "term": "2027",
        "overview": "Examines how consumers make choices and respond to marketing.",
        "overviewZh": "\u7814\u7A76\u6D88\u8D39\u8005\u5982\u4F55\u505A\u9009\u62E9\u5E76\u56DE\u5E94\u8425\u9500\u6D3B\u52A8\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mktg20001",
        "reference": "https://pickmysubjects.github.io/subject/MKTG20001/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "MKTG10001",
          "zh": "MKTG10001"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 30,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10,
              "to": 12
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MKTG20004": {
        "term": "2027",
        "overview": "Develops approaches to collecting and interpreting market research evidence.",
        "overviewZh": "\u57F9\u517B\u6536\u96C6\u4E0E\u89E3\u8BFB\u5E02\u573A\u7814\u7A76\u8BC1\u636E\u7684\u65B9\u6CD5\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mktg20004",
        "reference": "https://pickmysubjects.github.io/subject/MKTG20004/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "MKTG10001",
          "zh": "MKTG10001"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "quiz",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "late"
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "late"
            }
          },
          {
            "kind": "exam",
            "weight": 60,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MKTG20006": {
        "term": "2027",
        "overview": "Examines how brands are built, positioned and managed.",
        "overviewZh": "\u7814\u7A76\u54C1\u724C\u7684\u5EFA\u7ACB\u3001\u5B9A\u4F4D\u4E0E\u7BA1\u7406\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mktg20006",
        "reference": "https://pickmysubjects.github.io/subject/MKTG20006/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "MKTG10001",
          "zh": "MKTG10001"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4,
              "to": 6
            }
          },
          {
            "kind": "assignment",
            "weight": 30,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MKTG20007": {
        "term": "2027",
        "overview": "Explores entrepreneurship and the development of new products.",
        "overviewZh": "\u63A2\u8BA8\u521B\u4E1A\u4E0E\u65B0\u4EA7\u54C1\u5F00\u53D1\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mktg20007",
        "reference": "https://pickmysubjects.github.io/subject/MKTG20007/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "MKTG10001",
          "zh": "MKTG10001"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "MKTG30003": {
        "term": "2027",
        "overview": "Examines marketing in service settings and the management of customer relationships.",
        "overviewZh": "\u7814\u7A76\u670D\u52A1\u573A\u666F\u4E2D\u7684\u8425\u9500\u4E0E\u5BA2\u6237\u5173\u7CFB\u7BA1\u7406\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mktg30003",
        "reference": "https://pickmysubjects.github.io/subject/MKTG30003/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(MKTG10001 OR MKTG20001 OR MKTG20006)",
          "zh": "\uFF08MKTG10001 \u6216 MKTG20001 \u6216 MKTG20006\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "test",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 7
            }
          },
          {
            "kind": "report",
            "weight": 25,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11
            }
          },
          {
            "kind": "presentation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MKTG30006": {
        "term": "2027",
        "overview": "Examines retail strategy and the management of retail channels.",
        "overviewZh": "\u7814\u7A76\u96F6\u552E\u6218\u7565\u4E0E\u96F6\u552E\u6E20\u9053\u7BA1\u7406\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mktg30006",
        "reference": "https://pickmysubjects.github.io/subject/MKTG30006/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(MKTG10001 OR MKTG20001 OR MKTG20006)",
          "zh": "\uFF08MKTG10001 \u6216 MKTG20001 \u6216 MKTG20006\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 15,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 3,
              "to": 10
            }
          },
          {
            "kind": "assignment",
            "weight": 25,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10,
              "to": 12
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MKTG30007": {
        "term": "2027",
        "overview": "Explores the relationship between marketing practices and society.",
        "overviewZh": "\u63A2\u8BA8\u8425\u9500\u5B9E\u8DF5\u4E0E\u793E\u4F1A\u4E4B\u95F4\u7684\u5173\u7CFB\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mktg30007",
        "reference": "https://pickmysubjects.github.io/subject/MKTG30007/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "(MKTG10001 OR MKTG20001 OR MKTG20006)",
          "zh": "\uFF08MKTG10001 \u6216 MKTG20001 \u6216 MKTG20006\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "MKTG30008": {
        "term": "2027",
        "overview": "Examines the use of neuroscience and related methods to study consumer responses.",
        "overviewZh": "\u7814\u7A76\u5982\u4F55\u8FD0\u7528\u795E\u7ECF\u79D1\u5B66\u7B49\u65B9\u6CD5\u5206\u6790\u6D88\u8D39\u8005\u53CD\u5E94\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mktg30008",
        "reference": "https://pickmysubjects.github.io/subject/MKTG30008/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [],
        "points": 12.5,
        "requirements": {
          "en": "(MKTG10001 OR MKTG20001 OR MKTG20006)",
          "zh": "\uFF08MKTG10001 \u6216 MKTG20001 \u6216 MKTG20006\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": []
      },
      "MKTG30009": {
        "term": "2027",
        "overview": "Examines marketing strategy and measurement across digital channels.",
        "overviewZh": "\u7814\u7A76\u6570\u5B57\u6E20\u9053\u4E2D\u7684\u8425\u9500\u6218\u7565\u4E0E\u6548\u679C\u8861\u91CF\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mktg30009",
        "reference": "https://pickmysubjects.github.io/subject/MKTG30009/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(MKTG10001 OR MKTG20001 OR MKTG20006)",
          "zh": "\uFF08MKTG10001 \u6216 MKTG20001 \u6216 MKTG20006\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 6,
              "to": 8
            }
          },
          {
            "kind": "assignment",
            "weight": 30,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 10,
              "to": 12
            }
          },
          {
            "kind": "exam",
            "weight": 50,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MKTG30010": {
        "term": "2027",
        "overview": "Examines advertising and promotion decisions within marketing communications.",
        "overviewZh": "\u7814\u7A76\u8425\u9500\u4F20\u64AD\u4E2D\u7684\u5E7F\u544A\u4E0E\u4FC3\u9500\u51B3\u7B56\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mktg30010",
        "reference": "https://pickmysubjects.github.io/subject/MKTG30010/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(MKTG10001 OR MKTG20001 OR MKTG20006)",
          "zh": "\uFF08MKTG10001 \u6216 MKTG20001 \u6216 MKTG20006\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5
            }
          },
          {
            "kind": "project",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 7
            }
          },
          {
            "kind": "project",
            "weight": 30,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11
            }
          },
          {
            "kind": "exam",
            "weight": 40,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MKTG30012": {
        "term": "2027",
        "overview": "Examines ethical questions in business and marketing practice.",
        "overviewZh": "\u7814\u7A76\u5546\u4E1A\u4E0E\u8425\u9500\u5B9E\u8DF5\u4E2D\u7684\u4F26\u7406\u95EE\u9898\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mktg30012",
        "reference": "https://pickmysubjects.github.io/subject/MKTG30012/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 3,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "report",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 5
            }
          },
          {
            "kind": "presentation",
            "weight": 10,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 30,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11
            }
          },
          {
            "kind": "exam",
            "weight": 40,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MKTG30013": {
        "term": "2027",
        "overview": "Integrates market analysis and strategic marketing decisions.",
        "overviewZh": "\u7EFC\u5408\u8FD0\u7528\u5E02\u573A\u5206\u6790\u4E0E\u6218\u7565\u8425\u9500\u51B3\u7B56\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mktg30013",
        "reference": "https://pickmysubjects.github.io/subject/MKTG30013/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-1"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(MKTG10001 OR MKTG20001 OR MKTG20006)",
          "zh": "\uFF08MKTG10001 \u6216 MKTG20001 \u6216 MKTG20006\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": 2,
        "passFail": false,
        "components": [
          {
            "kind": "participation",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 7
            }
          },
          {
            "kind": "assignment",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 12
            }
          },
          {
            "kind": "exam",
            "weight": 40,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      },
      "MKTG30014": {
        "term": "2027",
        "overview": "Applies data analysis to marketing decisions and performance measurement.",
        "overviewZh": "\u5C06\u6570\u636E\u5206\u6790\u5E94\u7528\u4E8E\u8425\u9500\u51B3\u7B56\u4E0E\u7EE9\u6548\u8861\u91CF\u3002",
        "source": "https://handbook.unimelb.edu.au/2027/subjects/mktg30014",
        "reference": "https://pickmysubjects.github.io/subject/MKTG30014/",
        "sourceYear": 2027,
        "referenceChecked": "2026-11-13",
        "offerings": [
          "semester-2"
        ],
        "points": 12.5,
        "requirements": {
          "en": "(ECON20003 OR ECOM20001 OR MGMT20005 OR MKTG20004)",
          "zh": "\uFF08ECON20003 \u6216 ECOM20001 \u6216 MGMT20005 \u6216 MKTG20004\uFF09"
        },
        "corequisites": {
          "en": "None listed",
          "zh": "\u672A\u5217\u51FA"
        },
        "weeklyContactHours": null,
        "passFail": false,
        "components": [
          {
            "kind": "assignment",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 4
            }
          },
          {
            "kind": "test",
            "weight": 20,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 7
            }
          },
          {
            "kind": "presentation",
            "weight": 20,
            "group": true,
            "hurdle": false,
            "timing": {
              "kind": "week",
              "from": 11,
              "to": 12
            }
          },
          {
            "kind": "participation",
            "weight": 10,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "teaching"
            }
          },
          {
            "kind": "exam",
            "weight": 40,
            "group": false,
            "hurdle": false,
            "timing": {
              "kind": "exam"
            }
          }
        ]
      }
    };
  }, "./subject-overviews.json")
};
var cache = {};
function require2(name) {
  if (name === "node:crypto") return crypto;
  if (name === "node:path") return path;
  if (!modules[name]) throw Error("Unsupported module " + name);
  if (!cache[name]) {
    const m = { exports: {} };
    cache[name] = m;
    modules[name](m, m.exports, require2);
  }
  return cache[name].exports;
}
__name(require2, "require");
async function run(platform) {
  const fs = platform.fs, path2 = require2("node:path"), crypto2 = require2("node:crypto");
  const seed = require2("./seed"), archive = require2("./archive"), initialOpportunities = require2("./opportunities");
  const community = require2("./community"), polls = require2("./polls"), canvas = require2("./canvas-calendar"), notifications = require2("./notifications");
  const resourceTypes = require2("./public/resource-types");
  const mail = { ...require2("./auth-mail"), sendLink: /* @__PURE__ */ __name((...args) => platform.queueMail(args), "sendLink") }, auth = mail.authConfig(platform.env);
  const secureCookies = auth.production || auth.origin.startsWith("https://");
  if (platform.env.HOST && platform.env.HOST !== "127.0.0.1" && !auth.origin) throw Error("PUBLIC_ORIGIN is required when listening beyond loopback");
  const dir = "/data";
  const store = platform.store;
  let db = store.load() || store.legacy() || { users: [], posts: structuredClone(seed.posts), resources: structuredClone(seed.resources), reviews: [] };
  store.attach(db);
  community.initialise(db);
  if (!db.commerceExamplesAdded) {
    for (const kind of ["posts", "resources"]) for (const item of seed.commerceExamples[kind]) if (!db[kind].some((x) => x.id === item.id)) db[kind].push(structuredClone(item));
    db.commerceExamplesAdded = true;
  }
  for (const r of db.reports || []) if (!r.id) r.id = crypto2.randomUUID();
  if (!Array.isArray(db.opportunities)) db.opportunities = structuredClone(initialOpportunities);
  const keyFile = path2.join(dir, "admin-key");
  if (!fs.existsSync(keyFile)) fs.writeFileSync(keyFile, crypto2.randomBytes(32).toString("hex"), { mode: 384 });
  const adminKey = fs.readFileSync(keyFile, "utf8").trim();
  const social = require2("./social").createSocial(db, adminKey);
  const reactions = require2("./reactions").createReactions(db);
  const withReaction = /* @__PURE__ */ __name((item, kind, u) => ({ ...item, reaction: reactions.summary(kind, item.id, u) }), "withReaction");
  const calendarKeyFile = path2.join(dir, "calendar-key");
  if (!fs.existsSync(calendarKeyFile) && db.users.some((u) => u.canvas?.feed)) throw Error("Restore data/calendar-key to read existing subscriptions");
  if (!fs.existsSync(calendarKeyFile)) fs.writeFileSync(calendarKeyFile, crypto2.randomBytes(32), { mode: 384 });
  const calendarKey = fs.readFileSync(calendarKeyFile), calendarJobs = /* @__PURE__ */ new Set();
  const pollKeyFile = path2.join(dir, "poll-key");
  if (!fs.existsSync(pollKeyFile)) {
    if ((db.polls || []).some((p) => Object.keys(p.votes || {}).length)) throw Error("Restore data/poll-key to read existing votes");
    fs.writeFileSync(pollKeyFile, crypto2.randomBytes(32), { mode: 384 });
  }
  const pollKey = fs.readFileSync(pollKeyFile);
  if (pollKey.length !== 32) throw Error("Invalid poll encryption key");
  if (calendarKey.length !== 32) throw Error("Invalid calendar encryption key");
  function contributions(uid) {
    const posts = (db.posts || []).filter((p) => !p.hidden && !p.anonymous && p.uid === uid);
    const resources = (db.resources || []).filter((r) => !r.hidden && !r.anonymous && r.uid === uid);
    const replies = (db.posts || []).filter((p) => !p.hidden).flatMap((p) => (p.replies || []).filter((r) => !r.anonymous && r.uid === uid).map((r) => ({ r, accepted: p.acceptedReplyId === r.id })));
    const helpful = [...posts.map((p) => reactions.summary("post", p.id).count), ...resources.map((r) => reactions.summary("resource", r.id).count), ...replies.map(({ r }) => reactions.summary("reply", r.id).count)].reduce((a, b) => a + b, 0);
    return { discussions: posts.length, resources: resources.length, answers: replies.length, accepted: replies.filter((x) => x.accepted).length, helpful };
  }
  __name(contributions, "contributions");
  function workspace(u) {
    const w = community.publicWorkspace(db, u);
    const stripGroup = /* @__PURE__ */ __name(({ groupId, ...item }) => item, "stripGroup");
    const { groups, groupApplications, educatorApplications, educators, ...publicData } = w;
    const { guides, ...visibleData } = publicData;
    return {
      ...visibleData,
      profiles: publicData.profiles.map((p) => ({ ...p, ...u && u.id !== p.id ? { contactHandle: social.handle(p.id, false) } : {}, contributions: contributions(p.id) })),
      ...u?.isAdmin ? { feedback: (db.feedback || []).map(x=>{const {email,...rest}=x;return u.id==="24a6ad9b-8844-4563-97c5-cbb9089702c7"?{...rest,email:email||""}:rest}), teacherAccounts: db.users.filter((x) => x.educator).map((x) => ({ id: x.id, name: x.name })), suspendedContacts: db.users.filter((x) => x.contactSuspended).map((x) => ({ id: x.id, name: x.name })) } : {},
      notifications: notifications.list(db, u),
      posts: w.posts.map((p) => ({ ...withReaction(social.authored(stripGroup(p), u), "post", u), replies: (p.replies || []).map((r) => withReaction(social.authored(r, u), "reply", u)) })),
      resources: w.resources.map((r) => {
        const item = withReaction(social.authored(stripGroup(r), u), "resource", u);
        if (u) return item;
        return { ...item, hasExternalLink: !!item.url, url: "", ...item.versions ? { versions: item.versions.map(({ url, ...v }) => v) } : {} };
      }),
      polls: (db.polls || []).map((p) => ({ ...polls.publicPoll(p, u, pollKey), ...social.authored({ uid: p.uid, author: p.author, anonymous: p.anonymous }, u) }))
    };
  }
  __name(workspace, "workspace");
  function persist() {
    store.save(db);
  }
  __name(persist, "persist");
  const uploads = path2.join(dir, "uploads");
  fs.mkdirSync(uploads, { recursive: true });
  const attempts = /* @__PURE__ */ new Map();
  const id = /* @__PURE__ */ __name(() => crypto2.randomUUID(), "id"), now = /* @__PURE__ */ __name(() => (/* @__PURE__ */ new Date()).toISOString(), "now");
  const validCode = /* @__PURE__ */ __name((c) => [...seed.courses, ...db.courses || []].some((x) => x.code === c), "validCode");
  const text = /* @__PURE__ */ __name((v, n) => typeof v === "string" ? v.trim().slice(0, n) : "", "text");
  function hash(p, s) {
    return crypto2.scryptSync(p, s, 64).toString("hex");
  }
  __name(hash, "hash");
  function invitedTeacherAdvice(u) {
    if(!u?.emailVerifiedAt)return false;
    const allowed=String(platform.env.TEACHER_ALLOWED_EMAILS||"").split(/[,\n]/).map(x=>x.trim().toLowerCase()).filter(Boolean);
    return allowed.includes(String(u.email||"").toLowerCase());
  }
  function publicUser(u) {
    return u ? { canEditSubjectInfo:!!(u.isAdmin||invitedTeacherAdvice(u)), canPublishTeacherAdvice:!!(u.isAdmin||u.educator||invitedTeacherAdvice(u)), id: u.id, contributions: contributions(u.id), name: u.name, major: u.major, secondMajor: u.secondMajor || "", degree: u.degree, year: u.year, courses: u.courses, shareCommunityAvatar:!!u.shareCommunityAvatar, schedule: u.schedule, buddyShares:u.buddyShares||[], deadlines: u.deadlines, saved: u.saved, email: u.email, verified: !!u.emailVerifiedAt, headline: u.headline || "", bio: u.bio || "", avatar: u.avatar || "", cover: u.cover || "", replyNotifications: u.replyNotifications !== false, ...social.privacy(u), isAdmin: !!u.isAdmin, educator: !!u.educator, interests: u.interests || [], joined: u.joined || [], shareProfile: !!u.shareProfile, shareCareerInterests: !!u.shareCareerInterests, shareCourses: !!u.shareCourses, notificationsRead: u.notificationsRead || "", calendar: canvas.publicCalendar(u.canvas), examEvents: u.examEvents || [] } : null;
  }
  __name(publicUser, "publicUser");
  function buddyOccurrence(row,date) {
    if(!row||!validDate(date)||["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][new Date(date+"T00:00:00Z").getUTCDay()]!==row.day) return false;
    return row.date ? row.date===date : !(row.excludedDates||[]).includes(date);
  }
  function buddySignature(row) {
    return JSON.stringify([row.code,row.day,row.start,row.end,row.place,row.room||"",row.type||"Class",row.date||""]);
  }
  function buddyMatchKey(row) {
    return JSON.stringify([row.code,row.start,row.end,row.place,row.room||"",row.type||"Class"]);
  }
  function buddyShared(u,row) {return (u.buddyShares||[]).includes(buddySignature(row))}
  function sessionToken(req) {
    return (req.headers.cookie || "").split("; ").find((x) => x.startsWith("ms_session="))?.slice(11) || "";
  }
  __name(sessionToken, "sessionToken");
  function current(req) {
    const token = sessionToken(req);
    if (!/^[a-f0-9]{64}$/.test(token)) return null;
    const s = store.session(token);
    if (!s) return null;
    const u = db.users.find((u2) => u2.id === s.uid);
    return u && auth.allowsEmail(u.email) && (!auth.enabled || u.emailVerifiedAt) ? u : null;
  }
  __name(current, "current");
  function session(res, u) {
    const t = crypto2.randomBytes(32).toString("hex");
    store.addSession(t, u.id, Date.now() + 864e5);
    res.setHeader("Set-Cookie", "ms_session=" + t + "; HttpOnly; SameSite=Strict; Path=/; Max-Age=86400" + (secureCookies ? "; Secure" : ""));
  }
  __name(session, "session");
  function rate(key, limit, windowMs) {
    const now2 = Date.now();
    if (attempts.size > 1e4) {
      for (const [k, v] of attempts) if (v.until <= now2) attempts.delete(k);
    }
    const a = attempts.get(key) || { n: 0, until: now2 + windowMs };
    if (a.until <= now2) {
      a.n = 0;
      a.until = now2 + windowMs;
    }
    a.n++;
    attempts.set(key, a);
    return a.n <= limit;
  }
  __name(rate, "rate");
  async function sendAccountLink(account, purpose) {
    const token = mail.issueToken(db, account.id, purpose);
    persist();
    await mail.sendLink(auth, account.email, purpose, token);
  }
  __name(sendAccountLink, "sendAccountLink");
  async function sendAccountCode(account) {
    const code = mail.issueCode(db, account.id, auth.key);
    persist();
    if (code) {
      db.authTokens = (db.authTokens || []).filter((t) => t.userId !== account.id || t.purpose !== "verify");
      persist();
      await mail.sendLink(auth, account.email, "verifyCode", code);
    }
    return !!code;
  }
  __name(sendAccountCode, "sendAccountCode");
  function send(res, status, data) {
    res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
    res.end(JSON.stringify(data));
  }
  __name(send, "send");
  async function body(req) {
    let chunks = [], size = 0;
    for await (const ch of req) {
      size += ch.length;
      if (size > 3e6) throw Error("Request too large");
      chunks.push(ch);
    }
    return JSON.parse(Buffer2.concat(chunks).toString() || "{}");
  }
  __name(body, "body");
  function profile(u, b) {
    if (typeof b.cover === "string") {
      if (!b.cover) u.cover = "";
      else {
        const m = /^data:image\/(png|jpeg);base64,([A-Za-z0-9+/]+={0,2})$/.exec(b.cover);
        if (!m || m[2].length > 699052) throw Error("Use a PNG or JPEG cover under 512 KB");
        const bytes = Buffer2.from(m[2], "base64"), sig = m[1] === "png" ? "89504e470d0a1a0a" : "ffd8ff";
        if (bytes.length > 524288 || !bytes.subarray(0, sig.length / 2).equals(Buffer2.from(sig, "hex"))) throw Error("Invalid cover image");
        u.cover = b.cover;
      }
    }
    if (typeof b.avatar === "string") {
      if (!b.avatar) u.avatar = "";
      else {
        const m = /^data:image\/(png|jpeg);base64,([A-Za-z0-9+/]+={0,2})$/.exec(b.avatar);
        if (!m || m[2].length > 35e4) throw Error("Use a PNG or JPEG image under 256 KB");
        const bytes = Buffer2.from(m[2], "base64");
        const signature = m[1] === "png" ? "89504e470d0a1a0a" : "ffd8ff";
        if (bytes.length > 262144 || !bytes.subarray(0, signature.length / 2).equals(Buffer2.from(signature, "hex"))) throw Error("Invalid profile image");
        u.avatar = b.avatar;
      }
    }
    if (typeof b.shareCommunityAvatar === "boolean") u.shareCommunityAvatar=b.shareCommunityAvatar;
    if (typeof b.headline === "string") u.headline = text(b.headline, 120);
    if (typeof b.bio === "string") u.bio = text(b.bio, 2e3);
    u.name = text(b.name, 60) || u.name;
    u.major = text(b.major, 80);
    u.degree = text(b.degree, 50);
    u.year = text(b.year, 20);
    if (typeof b.shareProfile === "boolean") u.shareProfile = b.shareProfile;
    if (typeof b.shareCareerInterests === "boolean") u.shareCareerInterests = b.shareCareerInterests;
    if (typeof b.shareCourses === "boolean") u.shareCourses = b.shareCourses;
    if (typeof b.secondMajor === "string") u.secondMajor = text(b.secondMajor, 80);
    if (Array.isArray(b.interests)) {
      const values = b.interests.filter((x) => typeof x === "string").map((x) => x.trim()).filter((x) => x.length > 0 && x.length <= 40 && !/[\x00-\x1f\x7f]/.test(x));
      u.interests = [...new Map(values.map((x) => [x.toLowerCase(), x])).values()].slice(0, 12);
    }
    u.courses = Array.isArray(b.courses) ? [...new Set(b.courses.filter(validCode))] : u.courses;
  }
  __name(profile, "profile");
  async function syncCanvas(u) {
    const c = u.canvas;
    if (!c || calendarJobs.has(u.id)) return;
    calendarJobs.add(u.id);
    c.lastAttempt = Date.now();
    try {
      const result = await canvas.sync(c, calendarKey);
      if (u.canvas === c) Object.assign(c, result);
    } catch {
      if (u.canvas === c) c.error = "Could not sync Canvas. Check the feed link and try again.";
    } finally {
      calendarJobs.delete(u.id);
      persist();
    }
  }
  __name(syncCanvas, "syncCanvas");
  function pollCanvas() {
    for (const u of db.users) if (u.canvas && Date.now() - (u.canvas.lastAttempt || 0) >= canvas.INTERVAL) void syncCanvas(u);
  }
  __name(pollCanvas, "pollCanvas");
  function validDate(v) {
    return typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(Date.parse(v + "T00:00:00Z")) && (/* @__PURE__ */ new Date(v + "T00:00:00Z")).toISOString().slice(0, 10) === v;
  }
  __name(validDate, "validDate");
  function scheduleRows(rows) {
    if (!Array.isArray(rows) || rows.length > 500) throw Error("Invalid timetable");
    return rows.map((r) => {
      if (!validCode(r.code) || !["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].includes(r.day) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(r.start) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(r.end) || r.end <= r.start || !text(r.place, 80)) throw Error("Invalid class row");
      if (r.date && (!validDate(r.date) || ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][(/* @__PURE__ */ new Date(r.date + "T00:00:00Z")).getUTCDay()] !== r.day)) throw Error("Invalid class date");
      const extra = {};
      if (r.date) extra.date = r.date;
      if (!r.date && Array.isArray(r.excludedDates)) extra.excludedDates = [...new Set(r.excludedDates.filter(validDate))].slice(-1e3);
      if (r.seriesId) {
        if (!/^[a-f0-9-]{36}$/.test(r.seriesId) || !validDate(r.seriesStart) || !validDate(r.seriesEnd) || r.date < r.seriesStart || r.date > r.seriesEnd) throw Error("Invalid class series");
        Object.assign(extra, { seriesId: r.seriesId, seriesStart: r.seriesStart, seriesEnd: r.seriesEnd });
      }
      return { code: r.code, day: r.day, start: r.start, end: r.end, place: text(r.place, 80), room: text(r.room, 40), type: text(r.type, 30) || "Class", ...extra };
    });
  }
  __name(scheduleRows, "scheduleRows");
  const handler = /* @__PURE__ */ __name(async (req, res) => {
    try {
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.setHeader("Referrer-Policy", "no-referrer");
      res.setHeader("X-Frame-Options", "DENY");
      res.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-src https://www.openstreetmap.org; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'");
      const url = new URL(req.url, "http://localhost"), u = current(req);
      if (req.method === "GET" && url.pathname === "/healthz") return send(res, 200, { ok: true });
      const host = String(req.headers.host || "").toLowerCase();
      const allowed = auth.origin ? host === new URL(auth.origin).host.toLowerCase() : /^(127\.0\.0\.1|localhost|\[::1\])(:\d+)?$/.test(host);
      if (!allowed) return send(res, 403, { error: "Host rejected" });
      if (req.method === "GET" && /^\/api\/reply-images\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(url.pathname)) {
        const fid = url.pathname.split("/").pop(), reply = db.posts.filter((p) => !p.hidden).flatMap((p) => p.replies || []).find((r) => r.imageId === fid), target = path2.join(uploads, fid);
        if (!reply || !["png", "jpeg"].includes(reply.imageType) || !fs.existsSync(target)) {
          res.writeHead(404);
          return res.end("Not found");
        }
        res.writeHead(200, { "Content-Type": "image/" + reply.imageType, "Content-Disposition": "inline", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
        return res.end(fs.readFileSync(target));
      }
      if (req.method === "GET" && /^\/api\/files\/[0-9a-f-]{36}$/.test(url.pathname)) {
        if (!u) return send(res, 401, { error: "Sign in to download attachments." });
        const fid = url.pathname.split("/").pop(), resource = db.resources.find((r) => r.fileId === fid && !r.hidden), target = path2.join(uploads, fid);
        const stored = resource?.fileStorage === "managed" ? await platform.resourceFiles.get(fid) : null;
        if (!resource || (resource.fileStorage === "managed" ? !stored : !fs.existsSync(target))) {
          res.writeHead(404);
          return res.end("Not found");
        }
        res.writeHead(200, { "Content-Type": "application/octet-stream", "Content-Disposition": 'attachment; filename="resource.' + resource.fileExt + '"', "X-Content-Type-Options": "nosniff", "Cache-Control": "no-store" });
        return res.end(stored || fs.readFileSync(target));
      }
      if (url.pathname.startsWith("/api/")) {
        if (req.method === "GET" && url.pathname === "/api/session") return send(res, 200, { id: u?.id || null });
        if (req.method === "GET" && url.pathname === "/api/notifications") return send(res, 200, { notifications: notifications.list(db, u) });
        if (req.method === "GET" && ["/api/social", "/api/contact"].includes(url.pathname)) {
          if (!u) return send(res, 401, { error: "Sign in to continue" });
          return send(res, 200, url.pathname === "/api/social" ? { ...social.snapshot(u), threads: social.snapshot(u).threads.map((t) => ({ ...t, pinned: (u.pinnedThreads || []).includes(t.id) })) } : social.card(u, url.searchParams.get("handle")));
        }
        if (req.method === "GET" && url.pathname === "/api/state") return send(res, 200, { courses: [...seed.courses, ...db.courses || []], archive, ...workspace(u), opportunities: db.opportunities, buildings: seed.buildings, reviews: db.reviews.map((r) => withReaction(social.authored(r, u), "review", u)), features: { emailAuth: auth.enabled, production: auth.production, unimelbOnly: auth.restricted }, user: publicUser(u) });
        if (req.method === "POST" && url.pathname === "/api/resource-upload") {
          if (!u) return send(res,401,{error:"Sign in to upload."});
          let origin; try { origin = new URL(req.headers.origin); } catch { return send(res,403,{error:"Origin rejected"}); }
          if (origin.host.toLowerCase() !== host || (auth.origin && origin.origin !== auth.origin)) return send(res,403,{error:"Origin rejected"});
          const ext=(url.searchParams.get("ext")||"").toLowerCase(), size=Number(req.headers["content-length"]);
          if (!["pdf","txt","md","png","jpg","jpeg"].includes(ext) || !Number.isSafeInteger(size) || size<1 || size>20*1024*1024) return send(res,400,{error:"Invalid file or file exceeds 20 MB"});
          if (!await platform.uploadLimit(u.id)) return send(res,429,{error:"Upload limit reached. Please try again later."});
          if ((db.resourceUploads||[]).filter(x=>x.uid===u.id&&x.expires>Date.now()).length>=3) return send(res,429,{error:"Finish pending uploads before uploading more."});
          const fid=id();
          try {
            if(await platform.resourceFiles.put(fid,req,size)!==size) throw Error("Incomplete attachment");
            const head=Buffer2.from(await platform.resourceFiles.peek(fid)), sig={pdf:"255044462d",png:"89504e470d0a1a0a",jpg:"ffd8ff",jpeg:"ffd8ff"}[ext];
            if ((sig&&!head.subarray(0,sig.length/2).equals(Buffer2.from(sig,"hex"))) || (!sig&&head.includes(0))) throw Error("Attachment does not match its file type");
            (db.resourceUploads||=[]).push({id:fid,uid:u.id,ext,size,expires:Date.now()+3600000}); persist();
            return send(res,200,{uploadId:fid});
          } catch(e) { await platform.resourceFiles.delete(fid); throw e; }
        }
        if (req.method !== "POST" || url.pathname !== "/api/action") return send(res, 404, { error: "Not found" });
        if (req.headers.origin) {
          let origin;
          try {
            origin = new URL(req.headers.origin);
          } catch {
            return send(res, 403, { error: "Origin rejected" });
          }
          if (origin.host.toLowerCase() !== host || auth.origin && origin.origin !== auth.origin) return send(res, 403, { error: "Origin rejected" });
        }
        if (!String(req.headers["content-type"] || "").startsWith("application/json")) return send(res, 415, { error: "JSON required" });
        const b = await body(req), a = b.action;
        if (platform.authLimit && !await platform.authLimit(b)) return send(res, 429, { error: "Too many requests. Please try again later." });

 if (["signupStart","signupVerify","signupFinish"].includes(a)) {
  if (!auth.enabled) return send(res,400,{error:"Email service is not configured"});
  const email=typeof b.email==="string"?b.email.trim().toLowerCase():"";
  if (email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return send(res,400,{error:"Enter a valid email"});
  if (!auth.allowsEmail(email)) return send(res,403,{error:"Use your University of Melbourne student email or contact the administrator for access."});
  const sid="signup:"+email;
  const existing=db.users.find(x=>x.email===email);
  if (existing?.emailVerifiedAt) return send(res,409,{error:"Account already exists. Sign in or reset your password."});
  if (a==="signupStart") {
   const code=mail.issueCode(db,sid,auth.key);
   if (!code) return send(res,429,{error:"Please wait before requesting another code."});
   await mail.sendLink(auth,email,"verifyCode",code);
   persist();return send(res,200,{sent:true});
  }
  if (a==="signupVerify") {
   const verified=mail.checkCode(db,sid,auth.key,b.code);
   if (!verified) {persist();return send(res,200,{verified:false})}
   const token=mail.issueToken(db,sid,"signup");
   const proof=db.authTokens.find(x=>x.userId===sid&&x.purpose==="signup");
   proof.expires=Date.now()+10*60000;
   persist();return send(res,200,{verified:true,token});
  }
  if (typeof b.password!=="string"||b.password.length<8||b.password.length>128||!text(b.name,60))
   return send(res,400,{error:"Enter a display name and a password of 8–128 characters."});
  const uid=mail.consumeToken(db,b.token,"signup");
  if (uid!==sid) throw Error("Invalid or expired link");
  const salt=crypto2.randomBytes(16).toString("hex");
  const account=existing||{id:id(),email,major:"",degree:"",year:"",courses:[],schedule:[],deadlines:[],saved:[]};
  if(existing){
   store.removeUserSessions(existing.id);
   db.authTokens=(db.authTokens||[]).filter(t=>t.userId!==existing.id);
   db.emailCodes=(db.emailCodes||[]).filter(c=>c.id!==existing.id);
  }
  Object.assign(account,{salt,password:hash(b.password,salt),name:text(b.name,60),emailVerifiedAt:now()});
  if(!existing)db.users.push(account);
  persist();session(res,account);

  return send(res,200,{user:publicUser(account)});
 }
        if (["verifyEmail", "verifyCode", "requestVerification", "requestReset", "resetPassword"].includes(a)) {
          if (!auth.enabled) return send(res, 400, { error: "Email service is not configured" });
          if (!rate("mail:" + req.socket.remoteAddress, 12, 15 * 6e4)) return send(res, 429, { error: "Please try again later" });
          if (a === "requestVerification" || a === "requestReset") {
            const email = text(b.email, 254).toLowerCase(), account2 = db.users.find((x) => x.email === email);
            if (!rate("mail-address:" + email, 4, 15 * 6e4)) return send(res, 429, { error: "Please try again later" });
            if (account2 && auth.allowsEmail(account2.email) && (a === "requestReset" || !account2.emailVerifiedAt)) {
              try {
                if (a === "requestReset") await sendAccountLink(account2, "reset");
                else await sendAccountCode(account2);
              } catch {
              }
            }
            return send(res, 200, { ok: true });
          }
          if (a === "verifyCode") {
            const email = text(b.email, 254).toLowerCase(), account2 = db.users.find((x) => x.email === email);
            if (typeof b.password !== "string" || b.password.length < 8 || b.password.length > 128) throw Error("Use a password of 8\u2013128 characters");
            const verified = !!(account2 && !account2.emailVerifiedAt && auth.allowsEmail(email) && mail.checkCode(db, account2.id, auth.key, b.code));
            if (verified) {
              account2.emailVerifiedAt = now();
              account2.salt = crypto2.randomBytes(16).toString("hex");
              account2.password = hash(b.password, account2.salt);
              db.authTokens = (db.authTokens || []).filter((t) => t.userId !== account2.id || t.purpose !== "verify");
              store.removeUserSessions(account2.id);
            }
            persist();
            return send(res, 200, { verified });
          }
          if (a === "resetPassword" && (typeof b.password !== "string" || b.password.length < 8 || b.password.length > 128)) throw Error("Use a password of 8\u2013128 characters");
          const uid = mail.consumeToken(db, b.token, a === "verifyEmail" ? "verify" : "reset"), account = db.users.find((x) => x.id === uid);
          if (!account || !auth.allowsEmail(account.email)) throw Error("Invalid or expired link");
          if (a === "verifyEmail") {
            account.emailVerifiedAt = now();
            db.emailCodes = (db.emailCodes || []).filter((x) => x.id !== account.id);
          } else {
            account.salt = crypto2.randomBytes(16).toString("hex");
            account.password = hash(b.password, account.salt);
            store.removeUserSessions(account.id);
          }
          persist();
          return send(res, 200, { ok: true });
        }
        if (a === "register" && auth.enabled) return send(res,410,{error:"Use the email verification signup flow."});
        if (a === "register" || a === "login") {
          if (!rate("auth:" + req.socket.remoteAddress, 25, 6e4)) return send(res, 429, { error: "Please try again later" });
          if (typeof b.email !== "string" || b.email.length > 254) return send(res, 400, { error: "Enter a valid email" });
          const email = text(b.email, 254).toLowerCase(), p = typeof b.password === "string" ? b.password : "";
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || p.length < 8 || p.length > 128) return send(res, 400, { error: "Enter a valid email and a password of 8\u2013128 characters" });
          if (!auth.allowsEmail(email)) return send(res, 403, { error: "Use your University of Melbourne student email or contact the administrator for access." });
          let account = db.users.find((x) => x.email === email);
          if (a === "register") {
            if (account) {
              if (!auth.enabled) return send(res, 409, { error: "Account already exists" });
              let delivered = true;
              if (!account.emailVerifiedAt) try {
                await sendAccountCode(account);
              } catch {
                delivered = false;
              }
              return send(res, 200, { verificationRequired: true, delivered });
            }
            const salt = crypto2.randomBytes(16).toString("hex");
            account = { id: id(), email, salt, password: hash(p, salt), name: text(b.name, 60) || "Student", major: "", degree: "", year: "", courses: [], schedule: [], deadlines: [], saved: [] };
            db.users.push(account);
            persist();
            if (auth.enabled) {
              let delivered = true;
              try {
                await sendAccountCode(account);
              } catch {
                delivered = false;
              }
              return send(res, 200, { verificationRequired: true, delivered });
            }
          } else if (!account || !crypto2.timingSafeEqual(Buffer2.from(account.password, "hex"), Buffer2.from(hash(p, account.salt), "hex"))) return send(res, 401, { error: "Incorrect email or password" });
          if (auth.enabled && !account.emailVerifiedAt) return send(res, 403, { error: "Verify your email first or request a new verification link." });
          session(res, account);
          return send(res, 200, { user: publicUser(account) });
        }
        if (a === "logout") {
          const t = (req.headers.cookie || "").split("; ").find((x) => x.startsWith("ms_session="))?.slice(11);
          store.removeSession(t);
          res.setHeader("Set-Cookie", "ms_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0");
          return send(res, 200, { ok: true });
        }
        if (a === "feedbackSubmit") {
          if (!req.headers.origin) return send(res,403,{error:"Origin required"});
          const categories=["Feature suggestion","Problem report","Course resources","Other"];
          const message=typeof b.message==="string"?b.message.trim():"";
          if (!categories.includes(b.category)||!message||message.length>3000) return send(res,400,{error:"Choose a category and enter up to 3000 characters."});
          if (platform.feedbackLimit && !await platform.feedbackLimit()) return send(res,429,{error:"Too many suggestions. Please try again later."});
          const identified=b.identity==="identified";
          if (b.identity && !["anonymous","identified"].includes(b.identity)) return send(res,400,{error:"Invalid identity option."});
          const email=identified?(u?.email||text(b.email,255)).trim().toLowerCase():"";
          const author=identified?(u?.name||text(b.name,60)):"";
          if (identified && (!author||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) return send(res,400,{error:"Enter a name and valid email."});
          (db.feedback||=[]).push({id:id(),category:b.category,message,page:text(b.page,80),created:now(),status:"New",identity:identified?"identified":"anonymous",author,email});
          persist();return send(res,200,{ok:true});
        }
        if (a === "feedbackUpdate") {
          if (!u?.isAdmin) return send(res,403,{error:"Administrator access required."});
          if (!["New","Resolved"].includes(b.status)) return send(res,400,{error:"Invalid status"});
          const item=(db.feedback||[]).find(x=>x.id===b.id);
          if (!item) return send(res,404,{error:"Feedback not found"});
          item.status=b.status;persist();return send(res,200,{ok:true});
        }
        if (!u) return send(res, 401, { error: "Sign in to save shared changes" });
        if (!rate("write:" + u.id, 120, 6e4)) return send(res, 429, { error: "Too many changes. Try again shortly." });
        if (a === "buddyFind" || a === "buddyShare") {
          const row=Number.isInteger(b.index)?u.schedule?.[b.index]:null;
          if(!buddyOccurrence(row,b.date)) return send(res,400,{error:"Class unavailable"});
          if(a==="buddyShare") {
            const sig=buddySignature(row), shares=u.buddyShares||[];
            u.buddyShares=b.share===true?[...new Set([...shares,sig])]:shares.filter(x=>x!==sig);
            const goals=["Meet on campus","Study online","Before or after class","Exchange notes"];
            u.buddyGoals||={};
            if(b.share===true)u.buddyGoals[sig]=Array.isArray(b.goals)?goals.filter(g=>b.goals.includes(g)):[];
            else delete u.buddyGoals[sig];
            persist();return send(res,200,{shared:buddyShared(u,row)});
          }
          const matches=[];
          for(const other of db.users) {
            if(other.id===u.id||!auth.allowsEmail(other.email)||(auth.enabled&&!other.emailVerifiedAt))continue;
            const found=(other.schedule||[]).find(r=>buddyOccurrence(r,b.date)&&buddyShared(other,r)&&buddyMatchKey(r)===buddyMatchKey(row));
            if(!found)continue;
            const person= social.identity(other.id,false);
            try {
              const card=social.card(u,person.handle);
              matches.push({name:person.name,handle:person.handle,profileId:card.profileId,major:other.major||"",goals:other.buddyGoals?.[buddySignature(found)]||[],canRequest:card.canFriend,pending:card.pending,isFriend:card.isFriend});
            } catch {}
          }
          return send(res,200,{shared:buddyShared(u,row),matches});
        }
        if (a === "connectCanvas") {
          const feed = canvas.validateFeed(b.url);
          const candidate = { feed: canvas.seal(feed, calendarKey), events: [], changes: [] };
          const result = await canvas.sync(candidate, calendarKey);
          u.canvas = { ...candidate, ...result, lastAttempt: Date.now() };
        } else if (a === "importExams") {
          const events = canvas.importExams(b.content);
          u.examEvents = events;
        } else if (a === "removeExam") {
          u.examEvents = (u.examEvents || []).filter((e) => e.id !== b.id);
        } else if (a === "clearExams") {
          u.examEvents = [];
        } else if (a === "syncCanvas") {
          if (!u.canvas) throw Error("Connect a Canvas calendar first");
          await syncCanvas(u);
        } else if (a === "ackCanvasChanges") {
          if (u.canvas) u.canvas.changes = [];
        } else if (a === "disconnectCanvas") {
          delete u.canvas;
        } else if (b.action === "readNotifications") {
          notifications.markRead(db, u, text(b.id, 100));
        } else if (["joinGroup", "applyGroup", "createGroup", "manageGroup", "removeGroupMember", "reviewGroupApplication", "applyEducator", "reviewEducatorApplication", "setEducator", "editGroup"].includes(a)) throw Error("Groups are no longer available");
        else if (polls.handle(db, u, b, { text, validCode, pollKey }) || community.handle(db, u, b, { text, validCode, canEditSubject:invitedTeacherAdvice(u) })) {
          if (a === "createPoll") {
            const p = db.polls[0];
            p.anonymous = b.anonymous === true;
            p.author = social.identity(u.id, p.anonymous).name;
          }
        } else if (a === "claimAdmin") {
          const supplied = Buffer2.from(text(b.key, 100)), expected = Buffer2.from(adminKey);
          if (supplied.length !== expected.length || !crypto2.timingSafeEqual(supplied, expected)) throw Error("Invalid administrator key");
          u.isAdmin = true;
        } else if (a === "opportunity" || a === "archiveOpportunity") {
          if (a === "archiveOpportunity" && !u.isAdmin) return send(res, 403, { error: "Administrator access required" });
          if (a === "archiveOpportunity") {
            const item = db.opportunities.find((x) => x.id === b.id);
            if (!item) throw Error("Opportunity not found");
            item.archived = !item.archived;
          } else {
            const title = text(b.title, 120), organiser = text(b.organiser, 100), description = text(b.description, 1500), area = text(b.area, 50), url2 = text(b.url, 1e3), type = text(b.type, 30), checked = text(b.checked, 10), deadline = text(b.deadline, 10), eventDate = text(b.eventDate, 10);
            if (!title || !organiser || !description || !["Jobs", "Clubs", "Events", "Competitions"].includes(type) || !/^https?:\/\//i.test(url2) || !/^\d{4}-\d{2}-\d{2}$/.test(checked) || [deadline, eventDate].some((d) => d && !/^\d{4}-\d{2}-\d{2}$/.test(d))) throw Error("Complete the fields and use a valid source URL and dates");
            const existing = b.id ? db.opportunities.find((x) => x.id === b.id) : null;
            if (b.id && !existing) throw Error("Opportunity not found");
            const item = { id: existing?.id || id(), title, organiser, description, area: area || "All commerce", url: url2, type, checked, deadline, eventDate, kind: text(b.kind, 50) || "Listing", eligibility: text(b.eligibility, 250) || "Check source", archived: existing?.archived || false };
            if (existing) Object.assign(existing, item);
            else db.opportunities.unshift(item);
          }
        } else if (a === "addCourse") {
          const code = text(b.code, 12).toUpperCase(), name = text(b.name, 100), discipline = text(b.discipline, 80);
          if (!/^[A-Z]{4}[0-9]{5}$/.test(code) || !name || !community.isCommerce({ discipline }) || validCode(code)) throw Error("Enter a new valid subject code, name and discipline");
          (db.courses ||= []).push({ code, name, discipline, url: "https://handbook.unimelb.edu.au/subjects/" + code.toLowerCase(), communityAdded: true });
          community.initialise(db);
        } else if (a === "changePassword") {
          const old = typeof b.currentPassword === "string" ? b.currentPassword : "", next = typeof b.newPassword === "string" ? b.newPassword : "";
          if (old.length > 128 || next.length < 8 || next.length > 128) throw Error("Use a password of 8\u2013128 characters");
          if (!crypto2.timingSafeEqual(Buffer2.from(u.password, "hex"), Buffer2.from(hash(old, u.salt), "hex"))) throw Error("Current password is incorrect");
          u.salt = crypto2.randomBytes(16).toString("hex");
          u.password = hash(next, u.salt);
          store.removeUserSessions(u.id);
          session(res, u);
        } else if (a === "profile") profile(u, b);
        else if (a === "restoreContact") {
          if (!u.isAdmin) throw Error("Administrator access required");
          const target = db.users.find((x) => x.id === b.id && x.contactSuspended);
          if (!target) throw Error("Contact unavailable");
          target.contactSuspended = false;
        } else if (typeof a === "string" && a.startsWith("social")) {
          social.handleAction(u, b, text, rate);
        } else if (a === "grantTeacher" || a === "revokeTeacher") {
          if (!u.isAdmin) throw Error("Administrator access required");
          const target = a === "grantTeacher" ? db.users.find((x) => x.email === text(b.email, 254).toLowerCase()) : db.users.find((x) => x.id === b.id);
          if (!target) throw Error("Account not found");
          target.educator = a === "grantTeacher";
        } else if (a === "acceptAnswer") {
          const p = db.posts.find((x) => x.id === b.id && !x.hidden && x.type === "Question" && x.uid === u.id);
          if (!p) throw Error("Only the question author can accept an answer");
          if (b.replyId && !p.replies.some((r) => r.id === b.replyId)) throw Error("Answer unavailable");
          p.acceptedReplyId = b.replyId || "";
        } else if (a === "react") {
          reactions.toggle(b.kind, b.id, u);
        } else if (a === "pinThread") {
          if (!social.snapshot(u).threads.some((t) => t.id === b.id)) throw Error("Conversation unavailable");
          const pins = u.pinnedThreads || [];
          u.pinnedThreads = pins.includes(b.id) ? pins.filter((x) => x !== b.id) : [...pins, b.id];
        } else if (a === "resourceIssue") {
          const r = db.resources.find((x) => x.id === b.id && !x.hidden);
          if (!r || !["Broken link", "Outdated", "Other"].includes(b.category)) throw Error("Resource unavailable");
          const target = r.id, category = b.category, reason = text(b.reason, 400) || category;
          if ((db.reports || []).some((x) => x.uid === u.id && x.target === target && !x.resolved && x.category === category)) throw Error("This issue is already pending review");
          (db.reports ||= []).push({ id: id(), target, category, reason, uid: u.id, created: now(), resolved: false });
        } else if (a === "preferences") {
          if (typeof b.replyNotifications === "boolean") u.replyNotifications = b.replyNotifications;
        } else if (a === "schedule") {u.schedule = scheduleRows(b.rows);u.buddyShares=[];u.buddyGoals={};}
        else if (a === "deadlines") {
          if (!Array.isArray(b.rows) || b.rows.length > 100) throw Error("Invalid deadlines");
          u.deadlines = b.rows.map((d) => ({ id: text(d.id, 80) || id(), title: text(d.title, 100), code: validCode(d.code) ? d.code : "", kind: ["Assignment", "Quiz", "Exam / test", "Event"].includes(d.kind) ? d.kind : "Event", date: /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(d.date) ? d.date : "" })).filter((d) => d.title && d.date);
        } else if (a === "save") {
          const item = text(b.item, 80);
          u.saved = u.saved.includes(item) ? u.saved.filter((x) => x !== item) : [...u.saved, item].slice(0, 500);
        } else if (a === "post") {
          const teacher = b.type === "Teacher advice";
          if (teacher && !u.educator && !u.isAdmin && !invitedTeacherAdvice(u)) throw Error("Teacher access required");
          if (!(teacher && !b.code) && !validCode(b.code) || !text(b.title, 120) || !text(b.body, 5e3) || !["Question", "Study advice", "Course experience", "Teacher advice"].includes(b.type)) throw Error("Complete the post fields");
          const groupId = text(b.groupId, 80);
          if (groupId) throw Error("Groups are no longer available");
          db.posts.unshift({ id: id(), ...groupId ? { groupId } : {}, code: b.code || "", type: b.type, term: text(b.term, 40), title: text(b.title, 120), body: text(b.body, 5e3), author: social.identity(u.id, b.anonymous === true).name, anonymous: b.anonymous === true, uid: u.id, created: now(), replies: [] });
        } else if (a === "editContent") {
          const collection = b.kind === "post" ? db.posts : b.kind === "resource" ? db.resources : null;
          const item = collection?.find((x) => x.id === b.id && x.uid === u.id && !x.hidden);
          if (!item || !text(b.title, 120) || !text(b.body, 5e3)) throw Error("Content unavailable or incomplete");
          if (b.kind === "post" && !(b.type === "Study buddy" && item.type === "Study buddy") && !["Question", "Study advice", "Course experience", "Teacher advice"].includes(b.type)) throw Error("Invalid post type");
          if (b.kind === "post" && b.type === "Teacher advice" && item.type !== "Teacher advice" && !u.educator && !u.isAdmin && !invitedTeacherAdvice(u)) throw Error("Teacher access required");
          if (b.kind === "post" && item.type === "Teacher advice" && b.type !== "Teacher advice") throw Error("Teacher advice must retain its type");
          if (b.kind === "resource" && !resourceTypes.includes(b.type)) throw Error("Invalid resource type");
          if (b.kind === "resource") {
            const url2 = text(b.url, 1e3);
            if (url2 && !/^https?:\/\//i.test(url2)) throw Error("Use an HTTP or HTTPS link");
            (item.versions ||= []).push({ title: item.title, body: item.body, url: item.url, source: item.source, term: item.term, updated: item.edited || item.created });
            item.versions = item.versions.slice(-10);
            item.url = url2;
            item.source = text(b.source, 250);
          }
          Object.assign(item, { title: text(b.title, 120), body: text(b.body, 5e3), type: b.type, term: typeof b.term==="string"?text(b.term,40):item.term, edited: now() });
        } else if (a === "reply") {
          const p = db.posts.find((x) => x.id === b.id);
          if (!p || p.hidden || !text(b.body, 3e3)) throw Error("Invalid reply");
          let image = {};
          if (b.replyImage) {
            const m = typeof b.replyImage === "string" && /^data:image\/(png|jpeg);base64,([A-Za-z0-9+/]+={0,2})$/.exec(b.replyImage);
            if (!m || m[2].length > 699052) throw Error("Use a PNG or JPEG image under 512 KB");
            const bytes = Buffer2.from(m[2], "base64"), sig = m[1] === "png" ? "89504e470d0a1a0a" : "ffd8ff";
            if (bytes.length > 524288 || !bytes.subarray(0, sig.length / 2).equals(Buffer2.from(sig, "hex"))) throw Error("Invalid reply image");
            const fid = id();
            fs.writeFileSync(path2.join(uploads, fid), bytes, { mode: 384 });
            image = { imageId: fid, imageType: m[1] };
          }
          p.replies.push({ id: id(), uid: u.id, author: social.identity(u.id, b.anonymous === true).name, anonymous: b.anonymous === true, body: text(b.body, 3e3), created: now(), ...image });
        } else if (a === "resource") {
          const groupId = text(b.groupId, 80);
          if (groupId) throw Error("Groups are no longer available");
          let link = text(b.url, 1e3);
          if (link && !/^https?:\/\//i.test(link)) throw Error("Use an HTTP or HTTPS link");
          if (!resourceTypes.includes(b.type)) throw Error("Invalid resource type");
          if (!validCode(b.code) || !text(b.title, 120) || !text(b.body, 5e3) || !b.original) throw Error("Complete fields and confirm sharing rights");
          let fileInfo = {};
          if (b.uploadId) {
            const upload=(db.resourceUploads||[]).find(x=>x.id===b.uploadId&&x.uid===u.id&&x.expires>Date.now());
            if(!upload) throw Error("Upload expired. Please upload again.");
            fileInfo={fileId:upload.id,fileExt:upload.ext,fileStorage:"managed"};
            db.resourceUploads=db.resourceUploads.filter(x=>x.id!==upload.id);
          } else if (b.attachment) {
            const ext = text(b.attachment.ext, 8).toLowerCase(), raw = b.attachment.base64;
            if (!["pdf", "txt", "md", "png", "jpg", "jpeg"].includes(ext) || typeof raw !== "string" || raw.length > 2796204 || !/^[A-Za-z0-9+/]+={0,2}$/.test(raw)) throw Error("Invalid attachment");
            const bytes = Buffer2.from(raw, "base64");
            if (bytes.length > 2097152) throw Error("Attachment exceeds 2 MB");
            const signatures = { pdf: "255044462d", png: "89504e470d0a1a0a", jpg: "ffd8ff", jpeg: "ffd8ff" };
            if (signatures[ext] && !bytes.subarray(0, signatures[ext].length / 2).equals(Buffer2.from(signatures[ext], "hex"))) throw Error("Attachment does not match its file type");
            if (["txt", "md"].includes(ext) && bytes.includes(0)) throw Error("Invalid text attachment");
            const fid = id();
            fs.writeFileSync(path2.join(uploads, fid), bytes, { mode: 384 });
            fileInfo = { fileId: fid, fileExt: ext };
          }
          db.resources.unshift({ id: id(), ...groupId ? { groupId } : {}, code: b.code, type: text(b.type, 40) || "Student notes", term: text(b.term, 40), source: text(b.source, 250), title: text(b.title, 120), body: text(b.body, 5e3), url: link, ...fileInfo, author: social.identity(u.id, b.anonymous === true).name, anonymous: b.anonymous === true, uid: u.id, created: now() });
        } else if (a === "review") {
          if (!validCode(b.code) || !text(b.term, 40) || !text(b.body, 1e3) || !Number.isInteger(b.rating) || b.rating < 1 || b.rating > 5) throw Error("Complete review fields");
          db.reviews = db.reviews.filter((r) => !(r.uid === u.id && r.code === b.code && r.term === text(b.term, 40)));
          db.reviews.unshift({ id: id(), uid: u.id, author: social.identity(u.id, b.anonymous === true).name, anonymous: b.anonymous === true, code: b.code, term: text(b.term, 40), ...Number.isInteger(b.difficulty) && b.difficulty >= 1 && b.difficulty <= 5 ? { difficulty: b.difficulty } : {}, ...Number.isInteger(b.workload) && b.workload >= 1 && b.workload <= 5 ? { workload: b.workload } : {}, rating: b.rating, body: text(b.body, 1e3), created: now() });
        } else if (a === "report") {
          if (!text(b.reason, 500)) throw Error("Enter a reason");
          (db.reports ||= []).push({ id: id(), target: text(b.target, 80), reason: text(b.reason, 500), uid: u.id, created: now(), resolved: false });
        } else if (a === "delete") {
          const collection = b.kind === "post" ? db.posts : b.kind === "resource" ? db.resources : null;
          const index = collection?.findIndex((x) => x.id === b.id && x.uid === u.id);
          if (index == null || index < 0) throw Error("Item not found");
          const removed = collection[index];
          collection.splice(index, 1);
          for (const r of removed.replies || []) if (r.imageId && /^[a-f0-9-]{36}$/.test(r.imageId)) try {
            fs.unlinkSync(path2.join(uploads, r.imageId));
          } catch {
          }
          if (removed.fileId && /^[a-f0-9-]{36}$/.test(removed.fileId)) try {
            fs.unlinkSync(path2.join(uploads, removed.fileId));
          } catch {
          }
        } else return send(res, 400, { error: "Unknown action" });
        persist();
        return send(res, 200, { user: publicUser(u), ...workspace(u), courses: [...seed.courses, ...db.courses || []], opportunities: db.opportunities, reviews: db.reviews.map((r) => withReaction(social.authored(r, u), "review", u)) });
      }
      return await platform.asset(req, res, url);
    } catch (e) {
      if (!res.headersSent) send(res, 400, { error: e.message || "Request failed" });
    }
  }, "handler");
  persist();
  if (platform.scheduled) {
    await Promise.all(db.users.filter((u) => u.canvas && Date.now() - (u.canvas.lastAttempt || 0) >= canvas.INTERVAL).map(syncCanvas));
    return;
  }
  await handler(platform.req, platform.res);
}
__name(run, "run");
var mailService = require2("./auth-mail");
var ASSETS = {"index.html":{"type":"text/html; charset=utf-8","body":"<!doctype html>\n<html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"theme-color\" content=\"#142b4c\"><title>MelbSync · Learning workspace</title><link rel=\"stylesheet\" href=\"/style.css?v=46\"></head>\n<body><div id=\"app\"><aside id=\"sidebar\"></aside><div class=\"workspace\"><header id=\"header\"></header><main id=\"main\"></main></div></div><div id=\"dialogs\"></div><div id=\"toast\" role=\"status\"></div><script src=\"/i18n.js?v=46\"></script><script src=\"/profile-options.js?v=46\"></script><script src=\"/social.js?v=46\"></script><script src=\"/resource-types.js?v=46\"></script><script src=\"/app.js?v=46\"></script><script src=\"/workspace.js?v=46\"></script><script src=\"/profile.js?v=46\"></script><script src=\"/polls.js?v=46\"></script><script src=\"/course-filter.js?v=46\"></script><script src=\"/notifications.js?v=46\"></script><script src=\"/navigation.js?v=46\"></script><script src=\"/calendar.js?v=46\"></script><script src=\"/timetable-ics.js?v=46\"></script><script src=\"/timetable-editor.js?v=46\"></script><button type=\"button\" id=\"feedbackEntry\" class=\"feedback-fab\">Feedback</button><script src=\"/feedback.js?v=1\"></script></body></html>\n"},"app.js":{"type":"text/javascript; charset=utf-8","body":"const $=s=>document.querySelector(s);\nconst esc=v=>String(v??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\nconst icons={\n Dashboard:'<rect x=\"3\" y=\"3\" width=\"8\" height=\"8\" rx=\"2\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"8\" rx=\"2\"/><rect x=\"3\" y=\"14\" width=\"8\" height=\"7\" rx=\"2\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"2\"/>',\n Courses:'<path d=\"M3 5c4-1 7 0 9 2 3-2 6-3 9-2v14c-4-1-7 0-9 2-3-2-6-3-9-2zM12 7v14\"/>',\n Discussions:'<path d=\"M4 4h16v12H9l-5 4zM8 9h8m-8 3h5\"/>',\n Opportunities:'<path d=\"M3 8h18v12H3zM8 8V5h8v3M3 13h18m-11 0v2h4v-2\"/>',\n Resources:'<path d=\"M3 7h7l2 2h9v11H3zM3 7V4h7l3 3h8v2\"/>',\n Profile:'<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-6 16-6 16 0\"/>',\n Search:'<circle cx=\"10\" cy=\"10\" r=\"6\"/><path d=\"m15 15 6 6\"/>',\n Pin:'<path d=\"M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 0 1 16 0z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/>',\n Calendar:'<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 3v4m10-4v4M3 10h18\"/>',\n Bookmark:'<path d=\"M6 3h12v18l-6-4-6 4z\"/>'\n};\nconst ico=n=>'<svg class=\"ico\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">'+(icons[n]||'')+'</svg>';\nicons['Commerce Hub']=icons.Courses;icons.Community=icons.Discussions;icons.Admin=icons.Profile;icons['Help & privacy']='<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9a2.5 2.5 0 1 1 4 2c-1.3.8-1.5 1.4-1.5 2.5M12 17h.01\"/>';\nconst pages=['Dashboard','Commerce Hub','Community','Opportunities','Profile','Help & privacy'];\nconst days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];\n// Stable colours by discipline, shared across the hub, timetable and sidebar.\nconst disciplineColors={\n 'Accounting':'#2862ac','Finance':'#b58a16','Economics':'#7751ae',\n 'Business Analytics':'#1a472a','Actuarial Studies':'#9a6425',\n 'Management':'#a34568','Marketing':'#a34f27','Business Law':'#52647e','International Business':'#576e85','Commerce Core':'#596b83'\n};\nconst melbDate=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Australia/Melbourne',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());\nconst weekday=()=>new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Melbourne',weekday:'short'}).format(new Date());\nconst dateLabel=()=>new Intl.DateTimeFormat(uiLocale(),{timeZone:'Australia/Melbourne',weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());\nconst initial={name:'Alex',major:'Economics',degree:'Bachelor',year:'1',courses:['ECON10004','ACCT10001'],schedule:[\n {code:'ECON10004',day:'Mon',start:'10:00',end:'11:00',place:'148a',room:'',type:'Lecture'},\n {code:'ACCT10001',day:'Mon',start:'11:10',end:'12:00',place:'177',room:'',type:'Tutorial'},\n {code:'ECON10004',day:'Tue',start:'14:00',end:'15:00',place:'290',room:'',type:'Workshop'},\n {code:'ACCT10001',day:'Wed',start:'09:00',end:'10:00',place:'177',room:'',type:'Lecture'},\n {code:'ECON10004',day:'Thu',start:'13:00',end:'14:00',place:'148a',room:'',type:'Tutorial'}\n],deadlines:[],saved:[]};\nlet guest=structuredClone(initial);try{guest={...guest,...JSON.parse(localStorage.getItem('melbsync-guest')||'{}')}}catch{}\nlet data={courses:[],buildings:[],posts:[],resources:[],reviews:[],user:null};\nlet sessionGeneration=0;\nlet oppTab='For you',oppQuery='',oppSort='Recommended',showExpired=false;\nconst interestsList=['Accounting','Finance','Economics','Business Analytics','Actuarial Studies','Management','Marketing','Consulting'];\nlet page='Dashboard',detail='',section='Overview',day=days.includes(weekday())?weekday():'Mon',view='Day',pin='',scope='For you',query='',filter='All types',sort='Newest',courseQuery='',resourceQuery='',resourceScope='All',globalQuery='';\nconst me=()=>data.user||guest;\nconst course=c=>data.courses.find(x=>x.code===c)||{code:c,name:c,discipline:''};\nconst building=id=>data.buildings.find(x=>x.id===id);\nconst color=c=>disciplineColors[course(c).discipline]||'#62738a';\nconst localSave=()=>{try{localStorage.setItem('melbsync-guest',JSON.stringify(guest))}catch{}};\nasync function action(action,values={}){const generation=sessionGeneration;const res=await fetch('/api/action',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...values})});const result=await res.json();if(!res.ok)throw Error(result.error||'Request failed');if(generation!==sessionGeneration)throw Error('Account changed. Please try again.');Object.assign(data,result);if(action==='logout'||((action==='login'||action==='register')&&result.user))announceSessionChange();return result}\nfunction announceSessionChange(){try{localStorage.setItem('melbsync-session-change',Date.now()+':'+Math.random())}catch{}}\nasync function refresh(){const generation=sessionGeneration;const r=await fetch('/api/state',{cache:'no-store'});if(!r.ok)throw Error('Cannot load workspace');const next=await r.json();if(generation===sessionGeneration)data=next}\nasync function reloadChangedSession(){\n sessionGeneration++;data={courses:[],buildings:[],posts:[],resources:[],reviews:[],user:null};\n if(typeof socialData!=='undefined'){socialData=null;socialOwner='';socialThread=''}\n $('#dialogs').innerHTML='';$('#sidebar').innerHTML='';$('#header').innerHTML='';$('#main').textContent='Checking your session…';\n page='Dashboard';detail='';\n try{await refresh();render()}catch{$('#main').textContent='Could not verify your session. Reload the page to continue.'}\n}\nwindow.addEventListener('storage',e=>{if(e.key==='melbsync-session-change')reloadChangedSession()});\nlet sessionCheckRunning=false;\nasync function checkSessionIdentity(){\n if(document.hidden||sessionCheckRunning)return;sessionCheckRunning=true;\n const generation=sessionGeneration,owner=data.user?.id||'';\n try{const r=await fetch('/api/session',{cache:'no-store'});if(!r.ok)return;const s=await r.json();if(generation===sessionGeneration&&owner!==(s.id||''))await reloadChangedSession()}catch{}finally{sessionCheckRunning=false}\n}\nwindow.addEventListener('focus',checkSessionIdentity);\ndocument.addEventListener('visibilitychange',checkSessionIdentity);\nlet toastTimer;function toast(msg){const t=$('#toast');t.textContent=msg;t.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.style.display='none',3500)}\nfunction go(p,d=''){\n if((p==='Discussions'||p==='Resources')&&d)contentOrigin=captureContentOrigin();\n if(p==='Courses')p='Commerce Hub';\n if(p==='Discussions'){if(d){p='Community';d='post:'+d}else{return openCommunity('Discussions')}}\n if(p==='Resources'){if(d){p='Community';d='resource:'+d}else{return openCommunity('Resources')}}\n if(p==='Community'&&!d)return openCommunity('For you');\n if(p==='Profile')profileTab='Overview';if(p==='Settings')settingsSection='Account';page=p;detail=d;section='Overview';reviewTerm='All semesters';if(p==='Discussions'){scope='For you';query='';filter='All types'}if(p==='Courses'&&!d)courseQuery='';if(p==='Resources'){resourceQuery='';resourceScope='All'}if(p==='Opportunities'){oppTab='For you';oppQuery='';showExpired=false}closeModal();render();window.scrollTo(0,0)}\nfunction btn(label,act,cls='btn',value=''){return '<button type=\"button\" class=\"'+cls+'\" data-act=\"'+esc(act)+'\" data-value=\"'+esc(value)+'\">'+label+'</button>'}\nfunction header(title,sub,actionHtml=''){return '<div class=\"pagetitle\"><div><h1>'+esc(title)+'</h1><p class=\"muted\"'+(title==='Your dashboard'?' data-ui-dashboard-date':'')+'>'+esc(sub)+'</p></div>'+actionHtml+'</div>'}\nfunction empty(s){return '<div class=\"empty\">'+esc(s)+'</div>'}\nfunction badge(s){return '<span class=\"badge\">'+esc(s)+'</span>'}\nfunction link(label,url){return /^https?:\\/\\//i.test(url||'')?'<a href=\"'+esc(url)+'\" target=\"_blank\" rel=\"noopener noreferrer\">'+esc(label)+' ↗</a>':''}\nfunction shell(){\n $('#sidebar').innerHTML='<div class=\"brand\"><svg class=\"brandmark\" viewBox=\"0 0 40 40\" fill=\"none\" aria-hidden=\"true\"><rect width=\"40\" height=\"40\" rx=\"9\" fill=\"currentColor\"/><path d=\"M8 29V11h4l8 11 8-11h4v18h-4V18l-8 11-8-11v11z\" fill=\"white\"/><path d=\"M28 7h5\" stroke=\"#d5ad60\" stroke-width=\"2\"/></svg><span class=\"brand-type\">MelbSync<small>Commerce workspace</small></span></div><div class=\"sidecaption\">WORKSPACE</div><nav class=\"sidenav\">'+([...pages,...(data.user?.isAdmin?['Admin']:[])]).map(p=>'<button data-act=\"navigate\" data-value=\"'+p+'\" class=\"navitem '+(page===p?'active':'')+'\">'+ico(p)+p+'</button>').join('')+'</nav><div class=\"sidecaption\">MY COURSES</div><div class=\"quicklist\">'+(me().courses.map(c=>'<button class=\"quick\" data-act=\"course\" data-value=\"'+esc(c)+'\"><i class=\"swatch\" style=\"background:'+color(c)+'\"></i>'+esc(c)+'</button>').join('')||'<small style=\"padding:12px\">No courses added</small>')+'</div><div class=\"sidebottom\"><button class=\"navitem\" data-act=\"navigate\" data-value=\"Profile\">'+avatarMark(me())+'<span>'+esc(me().name)+'<br><small>'+(data.user?'Local account':'Guest workspace')+'</small></span></button></div>';\n $('#header').innerHTML='<div class=\"global-search-wrap\"><form id=\"globalSearch\" class=\"global\">'+ico('Search')+'<input name=\"q\" aria-label=\"Search workspace\" placeholder=\"Search courses, discussions, resources…\" value=\"'+esc(globalQuery)+'\"><button aria-label=\"Search\" type=\"submit\">↵</button></form><div id=\"searchSuggestions\" class=\"search-suggestions\" hidden></div></div><div class=\"header-tools\">'+languageSelect()+socialHeader()+notificationBell()+'<div class=\"account-wrap\"><button class=\"account\" data-act=\"accountMenu\" aria-expanded=\"false\" aria-controls=\"account-menu\">'+avatarMark(me())+'<span>'+esc(me().name)+'</span></button><div class=\"account-menu\" id=\"account-menu\" hidden>'+accountMenuContent()+'</div></div></div>';\n}\nfunction render(){shell();let html='';\n if(page==='Dashboard')html=dashboard();\n if(page==='Commerce Hub')html=detail?courseDetail(detail):hubPage();\n if(page==='Community')html=communityPage();\n if(page==='Resources')html=detail?resourceDetail(detail):resourcePage();\n if(page==='Profile')html=personalProfilePage();\n if(page==='Settings')html=settingsPage();\n if(page==='Notifications')html=notificationPage();\n if(page==='Messages')html=messagesPage();\n if(page==='Member')html=memberProfilePage(detail);\n if(page==='Opportunities')html=opportunitiesPage();\n if(page==='Admin')html=adminPage();\n if(page==='Search')html=searchPage();\n if(page==='Help & privacy')html=helpPrivacyPage();\n if($('#main').dataset)$('#main').dataset.page=page;$('#main').innerHTML=html;syncNavigation();\n if(typeof location!=='undefined'&&(location.hash?.startsWith('#reply-')||location.hash?.startsWith('#review-')))requestAnimationFrame(()=>{\n  let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}\n  const reply=document.getElementById(id);if(reply){reply.classList.add('linked-reply');reply.scrollIntoView({block:'center',behavior:'smooth'})}\n });\n}\nfunction minutes(t){const [h,m]=t.split(':').map(Number);return h*60+m}\nlet timetableWeekOffset=0;\nfunction scheduleAddDate(date,n){return new Date(Date.parse(date+'T00:00:00Z')+n*86400000).toISOString().slice(0,10)}\nfunction scheduleWeekStart(){const t=todayISO(),dow=(new Date(t+'T00:00:00Z').getUTCDay()+6)%7;return scheduleAddDate(t,-dow+7*timetableWeekOffset)}\nfunction scheduleDayDate(d){return scheduleAddDate(scheduleWeekStart(),days.indexOf(d))}\nfunction rows(d){const date=scheduleDayDate(d);return me().schedule.filter(r=>r.day===d&&(r.date?r.date===date:!(r.excludedDates||[]).includes(date))).sort((a,b)=>a.start.localeCompare(b.start))}\nfunction walk(a,b){if(!a||!b)return null;if(a.id===b.id)return 0;if(a.lat==null||b.lat==null)return null;const rad=x=>x*Math.PI/180;const h=Math.sin(rad(b.lat-a.lat)/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(rad(b.lon-a.lon)/2)**2;return Math.ceil(6371000*2*Math.asin(Math.sqrt(h))*1.3/75)}\nfunction travelLeg(prev,next,withLink=false){\n const a=building(prev.place),b=building(next.place),gap=minutes(next.start)-minutes(prev.end),w=walk(a,b);\n const label=esc(a?.name||prev.place)+' → '+esc(b?.name||next.place);\n if(gap<0)return '<div class=\"warn\"><b>Time conflict</b> · '+esc(prev.code)+' → '+esc(next.code)+' · '+(-gap)+' min overlap</div>';\n const warning=w!=null&&w>gap;\n const estimate=w==null?'Walking time unavailable':w===0?'Same building · allow time to change rooms':'~'+w+' min walk';\n return '<div class=\"'+(warning?'warn':'travel-leg')+'\"><b>'+(warning?'Travel warning · ':'')+esc(estimate)+'</b><div>'+label+'</div><small>'+gap+' min between classes'+(warning?' · approximately '+(w-gap)+' min short':'')+'</small>'+(withLink&&a&&b&&a.id!==b.id&&a.lat!=null&&b.lat!=null?'<div>'+walkingLink(a,b)+'</div>':'')+'</div>';\n}\nfunction googleDestination(b,room=''){\n const destination=b?.lat!=null&&!room?b.lat+','+b.lon:[room,b?.name||b?.id||'', 'University of Melbourne, Parkville'].filter(Boolean).join(', ');\n return 'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(destination)+'&travelmode=walking';\n}\nfunction walkingLink(a,b){return link('Walking directions','https://www.google.com/maps/dir/?api=1&origin='+a.lat+','+a.lon+'&destination='+b.lat+','+b.lon+'&travelmode=walking')}\nfunction warnings(list){return list.slice(1).map((r,i)=>travelLeg(list[i],r)).join('')}\nfunction classStatus(r){if(r.day!==weekday()||scheduleDayDate(r.day)!==todayISO())return '';const t=new Intl.DateTimeFormat('en-GB',{timeZone:'Australia/Melbourne',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());if(r.start<=t&&t<r.end)return 'In progress';const upcoming=rows(r.day).find(x=>x.start>t);return upcoming===r?'Next class':''}\nfunction buddyRef(r,date){return me().schedule.indexOf(r)+'|'+date}\nfunction classBox(r){let b=building(r.place),status=classStatus(r);return '<button class=\"classbox\" style=\"--course:'+color(r.code)+'\" data-act=\"pin\" data-value=\"'+esc(r.place)+'\">'+(status?'<span class=\"badge\">'+esc(status)+'</span>':'')+'<b>'+esc(r.code)+' · '+esc(r.type)+'</b><span>'+esc(course(r.code).name)+'</span><div class=\"muted\">'+ico('Pin')+' '+esc(b?.name||r.place)+(r.room?' · '+esc(r.room):'')+'</div></button>'+btn('Find classmates','buddyOpen','buddy-link',buddyRef(r,scheduleDayDate(r.day)))}\nfunction timetableCalendar(){\n const week=days.map(d=>rows(d)),all=week.flat(),first=Math.min(8,...all.map(r=>Math.floor(minutes(r.start)/60))),last=Math.max(18,...all.map(r=>Math.ceil(minutes(r.end)/60))),hours=last-first;\n const columns=week.map(list=>{\n  const lanes=[],placed=[];\n  for(const r of list){const start=minutes(r.start),end=minutes(r.end);let lane=lanes.findIndex(t=>t<=start);if(lane<0)lane=lanes.length;lanes[lane]=end;placed.push({r,lane})}\n  return '<div class=\"time-column\" style=\"height:'+(hours*48)+'px;background-size:100% 48px\">'+placed.map(({r,lane})=>'<button type=\"button\" class=\"time-event\" data-act=\"weekMap\" data-value=\"'+esc(r.place)+'\" style=\"--course:'+color(r.code)+';top:'+((minutes(r.start)-first*60)/60*48)+'px;height:'+Math.max(24,(minutes(r.end)-minutes(r.start))/60*48-2)+'px;left:'+(lane*100/lanes.length)+'%;width:'+(100/lanes.length)+'%\"><b>'+esc(r.code)+'</b><span>'+esc(r.start)+'–'+esc(r.end)+'</span><span>'+esc(building(r.place)?.name||r.place)+'</span></button>').join('')+'</div>';\n });\n return '<div class=\"time-calendar\"><div class=\"time-calendar-grid\"><div class=\"time-heading\"></div>'+days.map(d=>'<div class=\"time-heading\">'+d+' '+scheduleDayDate(d).slice(5)+'</div>').join('')+\n '<div class=\"time-labels\" style=\"height:'+(hours*48)+'px\">'+Array.from({length:hours},(_,i)=>'<span>'+String(first+i).padStart(2,'0')+':00</span>').join('')+'</div>'+columns.join('')+'</div></div>';\n}\nfunction timetablePanel(){\n const list=rows(day);\n return '<section class=\"panel\"><div class=\"panelhead\"><div><div class=\"eyebrow\">Schedule</div><h2>My timetable</h2></div><div class=\"seg\">'+['Day','Week'].map(v=>btn(v,'view',view===v?'active':'',v)).join('')+'</div></div>'+\n '<div class=\"schedule-week-nav\">'+btn('‹','scheduleWeek','btn','-1')+'<b>'+esc(scheduleWeekStart())+' – '+esc(scheduleAddDate(scheduleWeekStart(),6))+'</b>'+btn('›','scheduleWeek','btn','1')+btn('Today','scheduleToday','subtle')+'<input type=\"date\" id=\"scheduleJump\" aria-label=\"Jump to date\" value=\"'+scheduleDayDate(day)+'\"></div>'+\n '<div class=\"daystrip\">'+days.map(d=>btn(d+' '+scheduleDayDate(d).slice(5),'day',day===d?'active':'',d)).join('')+'</div>'+\n (view==='Day'?(list.map((r,i)=>(i?travelLeg(list[i-1],r):'')+'<div class=\"classitem\"><span class=\"clock\">'+esc(r.start)+'<br>– '+esc(r.end)+'</span>'+classBox(r)+'</div>').join('')||empty('No classes for this date.')):timetableCalendar()+days.map(d=>rows(d).length>1?'<div class=\"meta\">'+esc(d)+'</div>'+warnings(rows(d)):'').join(''))+\n '<div class=\"divider\"></div><div class=\"between\"><small>Allocated classes · Melbourne time</small>'+'<div class=\"row\">'+btn('Import from MyTimetable','importCalendar','btn')+btn('Customize timetable','import','primary')+'</div>'+'</div></section>';\n}\nfunction routeLink(list,selected){const i=list.findIndex(r=>r.place===selected);if(i<0||i>=list.length-1)return '';const a=building(list[i].place),b=building(list[i+1].place);if(!a||!b||a.id===b.id||a.lat==null||b.lat==null)return '';return link('Walking directions','https://www.google.com/maps/dir/?api=1&origin='+a.lat+','+a.lon+'&destination='+b.lat+','+b.lon+'&travelmode=walking')}\nfunction mapPanel(){let list=rows(day),ids=[...new Set(list.map(r=>r.place))];if(!building(pin))pin=ids[0]||'177';let b=building(pin)||building('177');if(!b)return '';let frame=b.lat!=null?'https://www.openstreetmap.org/export/embed.html?bbox='+[b.lon-.003,b.lat-.0018,b.lon+.003,b.lat+.0018].join('%2C')+'&layer=mapnik&marker='+b.lat+'%2C'+b.lon:'';\n return '<section class=\"panel\" id=\"campusMapPanel\"><div class=\"panelhead\"><div><div class=\"eyebrow\">Parkville</div><h2>Campus map</h2></div>'+ico('Pin')+'</div>'+(frame?'<a class=\"map-preview\" href=\"'+esc(googleDestination(b))+'\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Open Google walking directions\"><iframe class=\"mapframe\" tabindex=\"-1\" aria-hidden=\"true\" title=\"Map near '+esc(b.name)+'\" src=\"'+esc(frame)+'\" loading=\"lazy\"></iframe><span>Google Maps ↗</span></a>':'<div class=\"empty\">Open the official map for this building.</div>')+'<div class=\"between\" style=\"margin-top:12px\"><div><b>'+esc(b.name)+'</b><div class=\"muted\">Building '+esc(b.id)+'</div></div>'+link('Google walking directions',googleDestination(b))+link('Building details',b.url)+'</div><div class=\"locationlist\">'+ids.map(i=>{let x=building(i);return '<button class=\"location '+(i===pin?'active':'')+'\" data-act=\"pin\" data-value=\"'+esc(i)+'\">'+ico('Pin')+esc(x?.name||i)+'</button>'}).join('')+'</div><div class=\"divider\"></div><h3>Between classes · '+esc(day)+'</h3><div class=\"route-list\">'+(list.slice(1).map((r,i)=>travelLeg(list[i],r,true)).join('')||'<p class=\"muted\">No consecutive classes for this day.</p>')+'</div><div class=\"divider\"></div><div class=\"between\">'+btn('Find a building','findBuilding','subtle')+link('Official campus map','https://maps.unimelb.edu.au/')+'</div><small>Map data © OpenStreetMap contributors.</small></section>';\n}\nfunction editorialMark(){\n const lines=Array.from({length:13},(_,i)=>'<path d=\"M'+(20+i*15)+' 118 L'+(110+i*15)+' 10\"/>').join('');\n const rows=Array.from({length:5},(_,i)=>'<path d=\"M12 '+(23+i*23)+' H300\"/>').join('');\n return '<svg class=\"editorial-mark\" viewBox=\"0 0 310 130\" fill=\"none\" aria-hidden=\"true\"><g class=\"mark-grid\">'+rows+'</g><g class=\"mark-lines\">'+lines+'</g><circle cx=\"213\" cy=\"49\" r=\"5\" class=\"mark-point\"/><path d=\"M213 49h51\" class=\"mark-rule\"/></svg>';\n}\nfunction dashboard(){\n const mine=data.posts.filter(p=>me().courses.includes(p.code));\n const resources=data.resources.filter(r=>me().courses.includes(r.code)).sort((a,b)=>(b.reaction?.count||0)-(a.reaction?.count||0)||b.created.localeCompare(a.created)).slice(0,3);\n return '<div class=\"dashboard-page\"><section class=\"dashboard-masthead\"><div class=\"masthead-copy\"><div class=\"masthead-kicker\">Commerce workspace</div><h1>Your dashboard</h1><p data-ui-dashboard-date>'+esc(dateLabel()+' · Melbourne time')+'</p></div><div class=\"masthead-art\">'+editorialMark()+'</div></section>'+\n (!data.user?'<div class=\"info dashboard-guest\">Guest workspace · Sample timetable and content. '+btn('Sign in to share and save across devices','auth','subtle')+'</div>':'')+\n '<div class=\"dashboard-bento\"><div class=\"dash-column dash-main-column\"><div class=\"dash-tile dash-timetable\">'+timetablePanel()+'</div>'+\n '<div class=\"dash-tile dash-calendar\">'+academicCalendarPanel()+'</div>'+\n '<section class=\"panel\"><div class=\"panelhead\"><h2>Useful for your courses</h2>'+btn('Browse resources →','communityTab','subtle','Resources')+'</div>'+\n (resources.map(resourceRow).join('')||empty('Follow courses to see recommended resources.'))+'</section></div><div class=\"dash-column dash-side-column\"><div class=\"dash-tile dash-map\">'+mapPanel()+'</div><div class=\"dash-tile dash-discussions\"><section class=\"panel\"><div class=\"panelhead\"><div><div class=\"eyebrow\">Community</div><h2>Your course discussions</h2></div></div>'+\n (mine.slice(0,4).map(postRow).join('')||empty('Follow courses to see related discussions.'))+\n '<div class=\"dash-tile-footer\">'+btn('View all →','navigate','subtle','Discussions')+'</div></section></div></div></div>'+\n '<p class=\"footnote\">Travel warnings use a rough distance estimate, not a walking route. Check the official map for entrances and actual travel time.</p></div>';\n}\nfunction postRow(p){return '<div class=\"item\"><div class=\"row\">'+badge(p.type)+(p.code?' <span class=\"code\">'+esc(p.code)+'</span>':badge('General advice'))+'</div><button class=\"itemtitle\" data-act=\"postOpen\" data-value=\"'+esc(p.id)+'\">'+esc(p.title)+'</button><div class=\"meta\">'+authorLink(p)+' · '+p.replies.length+' replies · '+esc(p.created.slice(0,10))+'</div></div>'}\nfunction resourceRow(r){return '<div class=\"item\"><div class=\"row\">'+badge(r.type)+' <span class=\"code\">'+esc(r.code)+'</span></div><button class=\"itemtitle\" data-act=\"resourceOpen\" data-value=\"'+esc(r.id)+'\">'+esc(r.title)+'</button><div class=\"meta\">'+authorLink(r)+' · '+esc(r.created.slice(0,10))+'</div></div>'}\nfunction courseList(){const q=courseQuery.toLowerCase();return header('Courses','Explore subject information and manage your course list.',btn('+ Add subject','addCourse','primary'))+'<div class=\"toolbar\"><input class=\"control grow\" id=\"courseSearch\" placeholder=\"Search code, name or discipline\" value=\"'+esc(courseQuery)+'\"><label class=\"check\"><input type=\"checkbox\" id=\"mineOnly\"> My courses only</label></div><div class=\"cards\" id=\"courseCards\">'+courseCards(q,false)+'</div>'}\nfunction courseCards(q='',mine=false){return data.courses.filter(c=>(!mine||me().courses.includes(c.code))&&[c.code,c.name,c.discipline].join(' ').toLowerCase().includes(q)).map(c=>{let rs=data.reviews.filter(r=>r.code===c.code);return '<article class=\"panel coursecard\" style=\"--course:'+color(c.code)+'\"><span class=\"code\">'+esc(c.code)+'</span><h3>'+esc(c.name)+'</h3><p class=\"muted\">'+esc(c.discipline)+(c.communityAdded?' · Community entry':'')+'</p><div class=\"meta\">'+(rs.length?'★ '+(rs.reduce((a,r)=>a+r.rating,0)/rs.length).toFixed(1)+' · '+rs.length+' reviews':'No student ratings yet')+'</div><div class=\"row\">'+btn('Course details','course','subtle',c.code)+btn(me().courses.includes(c.code)?'Following':'+ Follow','follow','btn',c.code)+'</div></article>'}).join('')||empty('No matching courses.')}\nfunction legacyCourseDetail(code){let c=course(code),reviews=data.reviews.filter(r=>r.code===code),n=reviews.length,avg=k=>n?(reviews.reduce((a,r)=>a+r[k],0)/n).toFixed(1):'—';let content='';\n if(section==='Overview')content='<section class=\"panel\"><h2>Subject overview</h2><p class=\"prose\">'+esc(c.name)+' is listed under '+esc(c.discipline)+'.</p><div class=\"info\">Check the Handbook for the current year’s description, prerequisites and availability.</div>'+link('Open subject in University Handbook',c.url)+'</section><section class=\"panel\"><h2>Assessment & teaching</h2><div class=\"item\"><b>Assessment methods</b><p class=\"muted\">Weights and tasks vary by year and study period. See Assessment in the Handbook.</p></div><div class=\"item\"><b>Teaching staff</b><p class=\"muted\">Check the Handbook or your LMS for the current coordinator and teaching team.</p></div>'+link('View official subject details',c.url)+'</section>';\n if(section==='Overview'&&data.archive?.[code])content+=archivePanel(data.archive[code],code);\n if(section==='Reviews')content='<section class=\"panel\"><div class=\"panelhead\"><h2>Student reviews</h2>'+btn('Write review','review','primary',code)+'</div><div class=\"ratinggrid\">'+[['rating','Overall'],['difficulty','Difficulty'],['workload','Workload']].map(([k,l])=>'<div><div class=\"rating\">'+avg(k)+'</div><small>'+l+' / 5</small></div>').join('')+'</div><p class=\"meta\">'+n+' reviews</p>'+(reviews.map(r=>'<div class=\"item\"><b>'+authorLink(r)+'</b> '+badge(r.term)+'<p class=\"prose\">'+esc(r.body)+'</p></div>').join('')||empty('No reviews yet.'))+'</section>';\n if(section==='Discussions')content='<section class=\"panel\"><div class=\"panelhead\"><h2>Subject discussions</h2>'+btn('New post','newPost','primary',code)+'</div>'+(data.posts.filter(p=>p.code===code).map(postRow).join('')||empty('No posts yet.'))+'</section>';\n if(section==='Resources')content='<section class=\"panel\"><div class=\"panelhead\"><h2>Subject resources</h2>'+btn('Share resource','newResource','primary',code)+'</div>'+(data.resources.filter(r=>r.code===code).map(resourceRow).join('')||empty('No resources yet.'))+'</section>';\n return btn('← All courses','navigate','subtle','Courses')+header(c.name,code+' · '+c.discipline,btn(me().courses.includes(code)?'Following ✓':'+ Follow course','follow','primary',code))+'<div class=\"tabs\">'+['Overview','Reviews','Discussions','Resources'].map(s=>btn(s,'section',section===s?'active':'',s)).join('')+'</div><div class=\"list\">'+content+'</div>';\n}\nfunction archivePanel(a,code){return '<details class=\"panel\"><summary><b>Archived Handbook example · '+esc(a.year)+'</b></summary><p class=\"info\">Historical information only. Check the current Handbook for this semester.</p><p>'+esc(a.overview)+'</p><div class=\"item\"><b>Coordinators in '+esc(a.year)+'</b><p>'+esc(a.coordinators)+'</p></div><h3>Assessment in '+esc(a.year)+'</h3>'+a.assessment.map(([n,w])=>'<div class=\"item between\"><span>'+esc(n)+'</span><b>'+w+'%</b></div>').join('')+link('Archived source','https://archive.handbook.unimelb.edu.au/view/'+a.year+'/'+code.toLowerCase()+'/')+'</details>'}\nfunction discussionPage(){return header('Discussions','Search questions, study advice and online study groups.',btn('+ New post','newPost','primary'))+'<div class=\"toolbar\"><input id=\"discussionSearch\" class=\"control grow\" placeholder=\"Search titles, topics or course codes\" value=\"'+esc(query)+'\"><select class=\"control\" id=\"typeFilter\">'+['All types','Question','Study buddy','Study advice','Course experience'].map(x=>'<option '+(x===filter?'selected':'')+'>'+x+'</option>').join('')+'</select><select class=\"control\" id=\"sortFilter\">'+['Newest','Most replies'].map(x=>'<option '+(x===sort?'selected':'')+'>'+x+'</option>').join('')+'</select></div><div class=\"tabs\">'+['For you','My courses','My discipline','All'].map(x=>btn(x,'scope',scope===x?'active':'',x)).join('')+'</div><div id=\"discussionResults\">'+discussionResults()+'</div>'}\nfunction discussionResults(){const q=query.toLowerCase();let posts=data.posts.filter(p=>([p.title,p.body,p.code,p.type,course(p.code).name].join(' ').toLowerCase().includes(q))&&(filter==='All types'||p.type===filter));let rank=p=>me().courses.includes(p.code)?0:course(p.code).discipline.toLowerCase()===me().major.toLowerCase()&&me().major?1:2;\n if(scope==='My courses')posts=posts.filter(p=>rank(p)===0);\n if(scope==='My discipline')posts=posts.filter(p=>rank(p)<=1);\n posts.sort((a,b)=>rank(a)-rank(b)||(sort==='Most replies'?b.replies.length-a.replies.length:0)||b.created.localeCompare(a.created));\n if(!posts.length)return empty('No matching discussions. Try All or a different search.');\n return [0,1,2].map((r)=>{let group=posts.filter(p=>rank(p)===r);return group.length?'<section class=\"panel\" style=\"margin-bottom:14px\"><div class=\"panelhead\"><h2>'+['Your courses','Your discipline','Other courses'][r]+'</h2>'+badge(group.length+' posts')+'</div>'+group.map(postRow).join('')+'</section>':''}).join('');\n}\nfunction reactionButton(kind,id,reaction={}){\n const active=!!reaction.active,count=reaction.count||0,label=['resource','review'].includes(kind)?'Helpful':'Like';\n return '<button type=\"button\" class=\"reaction-btn '+(active?'reacted':'')+'\" data-act=\"reactContent\" data-value=\"'+esc(kind+'|'+id)+'\" aria-pressed=\"'+active+'\"><span aria-hidden=\"true\">'+(label==='Like'?'♥':'✓')+'</span> '+label+' · '+count+'</button>';\n}\nfunction reactionFor(kind,id){\n if(kind==='post')return data.posts.find(x=>x.id===id)?.reaction;\n if(kind==='reply')return data.posts.flatMap(x=>x.replies||[]).find(x=>x.id===id)?.reaction;\n if(kind==='resource')return data.resources.find(x=>x.id===id)?.reaction;\n if(kind==='review')return data.reviews.find(x=>x.id===id)?.reaction;\n}\nfunction postDetail(id){let p=data.posts.find(x=>x.id===id);if(!p)return empty('Post not found.');return btn(contentBackLabel(),'contentBack','subtle')+'<section class=\"panel\"><div class=\"row\">'+badge(p.type)+(p.acceptedReplyId?badge('Answered'):'')+(p.code?btn(p.code,'course','subtle',p.code):badge('General advice'))+'</div><h1 data-i18n-skip style=\"margin-top:12px\">'+esc(p.title)+'</h1><div class=\"meta\">'+authorLink(p)+' · '+esc(p.created.slice(0,10))+(p.term?' · '+esc(p.term):'')+'</div><p class=\"prose\">'+esc(p.body)+'</p><div class=\"row\">'+reactionButton('post',id,p.reaction)+btn(me().saved.includes(id)?'Saved ✓':'Save','bookmark','btn',id)+btn('Report','report','subtle',id)+(data.user&&p.mine?btn('Edit','editContent','subtle','post:'+id)+btn('Delete','deletePost','subtle danger',id):'')+'</div></section><section class=\"panel\" style=\"margin-top:16px\"><h2>Replies · '+p.replies.length+'</h2>'+([...p.replies].sort((a,b)=>Number(b.id===p.acceptedReplyId)-Number(a.id===p.acceptedReplyId)).map(r=>'<div class=\"item reply-item\" id=\"reply-'+esc(r.id)+'\">'+(r.id===p.acceptedReplyId?badge('Accepted answer'):'')+'<b>'+authorLink(r)+'</b><div class=\"meta\">'+esc(r.created.slice(0,10))+'</div><p class=\"prose\">'+esc(r.body)+'</p>'+(r.imageId?'<a href=\"/api/reply-images/'+esc(r.imageId)+'\" target=\"_blank\" rel=\"noopener\"><img class=\"reply-image\" src=\"/api/reply-images/'+esc(r.imageId)+'\" alt=\"Reply image\" loading=\"lazy\"></a>':'')+reactionButton('reply',r.id,r.reaction)+(p.type==='Question'&&p.mine?btn(r.id===p.acceptedReplyId?'Unaccept answer':'Accept answer','acceptAnswer','subtle',id+'|'+(r.id===p.acceptedReplyId?'':r.id)):'')+'</div>').join('')||empty('No replies yet.'))+(data.user?'<form data-form=\"reply\"><input type=\"hidden\" name=\"id\" value=\"'+esc(id)+'\"><label class=\"field\">Your reply<textarea name=\"body\" required maxlength=\"3000\"></textarea></label><label class=\"field\">Add image (optional, PNG or JPEG up to 512 KB)<input type=\"file\" name=\"replyImage\" accept=\"image/png,image/jpeg\"></label>'+anonymousField()+'<button class=\"primary\">Add reply</button></form>' : '<p class=\"muted\">Sign in to reply.</p>'+btn('Sign in','auth','primary'))+'</section>'}\nfunction resourcePage(){return header('Resources','Lecture notes, tutorials, practice materials and public learning links.',btn('+ Share resource','newResource','primary'))+'<div class=\"toolbar\"><input class=\"control grow\" id=\"resourceSearch\" value=\"'+esc(resourceQuery)+'\" placeholder=\"Search resources or course codes\"><select class=\"control\" id=\"resourceScope\">'+['All','My courses','Saved'].map(x=>'<option '+(x===resourceScope?'selected':'')+'>'+x+'</option>').join('')+'</select></div><div id=\"resourceResults\" class=\"cards\">'+resourceCards()+'</div>'}\nfunction resourceCards(){let q=resourceQuery.toLowerCase();return data.resources.filter(r=>[r.title,r.body,r.code,r.type].join(' ').toLowerCase().includes(q)&&(resourceScope!=='My courses'||me().courses.includes(r.code))&&(resourceScope!=='Saved'||me().saved.includes(r.id))).map(r=>'<article class=\"panel coursecard\"><div class=\"row\">'+badge(r.type)+'<span class=\"code\">'+esc(r.code)+'</span></div><h3 data-i18n-skip>'+esc(r.title)+'</h3><p class=\"muted\">'+esc(r.body.slice(0,145))+'</p><div class=\"meta\">'+authorLink(r)+' · '+esc(r.created.slice(0,10))+'</div><div class=\"row\">'+btn('Open','resourceOpen','subtle',r.id)+btn(me().saved.includes(r.id)?'Saved ✓':'Save','bookmark','btn',r.id)+'</div></article>').join('')||empty('No matching resources.')}\nfunction resourceDetail(id){let r=data.resources.find(x=>x.id===id);if(!r)return empty('Resource not found.');return btn(contentBackLabel(),'contentBack','subtle')+'<section class=\"panel\"><div class=\"row\">'+badge(r.type)+btn(r.code,'course','subtle',r.code)+'</div><h1 data-i18n-skip style=\"margin-top:12px\">'+esc(r.title)+'</h1><div class=\"meta\">'+authorLink(r)+' · '+esc(r.created.slice(0,10))+(r.term?' · '+esc(r.term):'')+'</div><p class=\"prose\">'+esc(r.body)+'</p>'+(r.source?'<p class=\"meta\">Source · '+esc(r.source)+'</p>':'')+(r.url?'<p>'+link('Open resource',r.url)+'</p>':r.hasExternalLink?'<p>'+btn('Sign in to open resource','auth','subtle')+'</p>':'')+(r.fileId?(data.user?'<p><a href=\"/api/files/'+esc(r.fileId)+'\">Download attachment</a></p>':'<p>'+btn('Sign in to download','auth','primary')+'</p>'):'')+'<div class=\"row\" style=\"margin-top:16px\">'+reactionButton('resource',id,r.reaction)+btn(me().saved.includes(id)?'Saved ✓':'Save','bookmark','btn',id)+btn('Report issue','resourceIssue','subtle',id)+btn('Report','report','subtle',id)+(data.user&&r.mine?btn('Edit','editContent','subtle','resource:'+id)+btn('Delete','deleteResource','subtle danger',id):'')+'</div>'+((r.versions||[]).length?'<details class=\"resource-history\"><summary>Previous versions</summary>'+[...r.versions].reverse().map(v=>'<div class=\"item\"><b>'+esc(v.title)+'</b><p class=\"meta\">'+esc(v.updated?.slice(0,10)||'')+'</p><p class=\"prose\">'+esc(v.body)+'</p></div>').join('')+'</details>':'')+'</section>'}\nfunction profilePage(){let u=me();return header('Your profile','Manage your study background and followed courses.')+'<div class=\"detailgrid\"><section class=\"panel\"><h2>Study profile</h2><form data-form=\"profile\"><label class=\"field\">Display name<input name=\"name\" required maxlength=\"60\" value=\"'+esc(u.name)+'\"></label><label class=\"field\">Degree<input name=\"degree\" maxlength=\"50\" value=\"'+esc(u.degree)+'\"></label><label class=\"field\">Major or discipline<input name=\"major\" maxlength=\"80\" value=\"'+esc(u.major)+'\"></label><label class=\"field\">Year level<input name=\"year\" maxlength=\"20\" value=\"'+esc(u.year)+'\"></label><fieldset class=\"field\"><legend>Current courses</legend>'+commerceCourses().map(c=>'<label class=\"check\"><input type=\"checkbox\" name=\"courses\" value=\"'+c.code+'\" '+(u.courses.includes(c.code)?'checked':'')+'> '+c.code+' · '+esc(c.name)+'</label>').join('')+'</fieldset><fieldset class=\"field\"><legend>Career interests</legend>'+interestsList.map(x=>'<label class=\"check\"><input type=\"checkbox\" name=\"interests\" value=\"'+esc(x)+'\" '+((u.interests||[]).includes(x)?'checked':'')+'> '+esc(x)+'</label>').join('')+'</fieldset><label class=\"check\"><input name=\"shareProfile\" type=\"checkbox\" '+(u.shareProfile?'checked':'')+'> Show my display name and major to other community visitors</label><button class=\"primary\">Save profile</button></form></section><section class=\"panel\"><h2>Account & privacy</h2><p class=\"info\">'+(data.user?'Local account · Email ownership and university enrolment are not verified.':'Guest mode · Profile and bookmarks are stored in this browser.')+'</p>'+(data.user?'<p class=\"muted\">'+esc(data.user.email)+'</p>'+btn('Sign out','logout','btn'):btn('Sign in / Create account','auth','primary'))+(data.user?(data.user.isAdmin?btn('Manage workspace','admin','btn'):btn('Enable local administrator','claimAdmin','subtle')):'')+'<div class=\"divider\"></div><p class=\"muted\">Your timetable and email are private to your account. Course choices are used for recommendations.</p></section></div>'}\nfunction legacySearchPage(){let q=globalQuery.toLowerCase();let cs=data.courses.filter(c=>[c.code,c.name,c.discipline].join(' ').toLowerCase().includes(q));let ps=data.posts.filter(p=>[p.title,p.body,p.code].join(' ').toLowerCase().includes(q));let rs=data.resources.filter(r=>[r.title,r.body,r.code].join(' ').toLowerCase().includes(q));return header('Search results','Results for “'+globalQuery+'”')+'<div class=\"list\"><section class=\"panel\"><h2>Courses · '+cs.length+'</h2>'+ (cs.map(c=>'<div class=\"item\">'+btn(c.code+' · '+esc(c.name),'course','subtle',c.code)+'</div>').join('')||empty('No courses.'))+'</section><section class=\"panel\"><h2>Discussions · '+ps.length+'</h2>'+(ps.map(postRow).join('')||empty('No discussions.'))+'</section><section class=\"panel\"><h2>Resources · '+rs.length+'</h2>'+(rs.map(resourceRow).join('')||empty('No resources.'))+'</section></div>'}\nfunction modal(title,body){modalPreviousFocus=document.activeElement;$('#dialogs').innerHTML='<div class=\"overlay\"><section class=\"dialog\" role=\"dialog\" aria-modal=\"true\" aria-label=\"'+esc(title)+'\"><div class=\"between\"><h2>'+esc(title)+'</h2>'+btn('×','close','btn')+'</div>'+body+'</section></div>';setTimeout(()=>$('.dialog input:not([type=hidden]), .dialog textarea, .dialog select, .dialog button')?.focus(),0)}\nfunction closeModal(){if(typeof confirmWeekClose==='function'&&!confirmWeekClose())return;$('#dialogs').innerHTML='';if(modalPreviousFocus?.isConnected)modalPreviousFocus.focus();modalPreviousFocus=null}\nfunction field(label,name,opts={}){return '<label class=\"field\">'+esc(label)+'<input name=\"'+name+'\" type=\"'+(opts.type||'text')+'\" '+(opts.required===false?'':'required')+' '+(opts.max?'maxlength=\"'+opts.max+'\"':'')+' value=\"'+esc(opts.value||'')+'\" '+(opts.placeholder?'placeholder=\"'+esc(opts.placeholder)+'\"':'')+'></label>'}\nfunction area(label,name,max=5000){return '<label class=\"field\">'+esc(label)+'<textarea name=\"'+name+'\" required maxlength=\"'+max+'\"></textarea></label>'}\nfunction select(label,name,items,chosen){return '<label class=\"field\">'+esc(label)+'<select name=\"'+name+'\">'+items.map(([v,l])=>'<option value=\"'+esc(v)+'\" '+(v===chosen?'selected':'')+'>'+esc(l)+'</option>').join('')+'</select></label>'}\nfunction formModal(title,name,body,submit){if(['post','resource','review'].includes(name))body+=anonymousField();modal(title,'<form data-form=\"'+name+'\">'+body+'<div class=\"actions\">'+btn('Cancel','close','btn')+'<button class=\"primary\" type=\"submit\">'+esc(submit||'Save')+'</button></div></form>')}\nconst courseOptions=()=>commerceCourses().map(c=>[c.code,c.code+' · '+c.name]);\nfunction requireUser(){if(data.user)return true;authModal();return false}\nfunction guestAccessMailUrl(){return \"mailto:admin@example.com?subject=MelbSync%20%E5%98%89%E5%AE%BE%E8%AE%BF%E9%97%AE%E6%9D%83%E9%99%90%E7%94%B3%E8%AF%B7%20%2F%20Guest%20Access%20Request&body=%E5%B0%8A%E6%95%AC%E7%9A%84%20MelbSync%20%E7%AE%A1%E7%90%86%E5%91%98%EF%BC%9A%0D%0A%0D%0A%E6%82%A8%E5%A5%BD%EF%BC%81%0D%0A%0D%0A%E6%88%91%E5%B8%8C%E6%9C%9B%E7%94%B3%E8%AF%B7%20MelbSync%20%E5%98%89%E5%AE%BE%E8%AE%BF%E9%97%AE%E6%9D%83%E9%99%90%EF%BC%8C%E4%BB%A5%E5%8F%82%E4%B8%8E%E5%A2%A8%E5%B0%94%E6%9C%AC%E5%A4%A7%E5%AD%A6%E7%9B%B8%E5%85%B3%E7%9A%84%E5%AD%A6%E4%B9%A0%E4%BA%A4%E6%B5%81%E4%B8%8E%E8%B5%84%E6%BA%90%E5%88%86%E4%BA%AB%E3%80%82%E7%94%B1%E4%BA%8E%E6%88%91%E7%9B%AE%E5%89%8D%E6%B2%A1%E6%9C%89%E5%A2%A8%E5%A4%A7%E5%AD%A6%E7%94%9F%E9%82%AE%E7%AE%B1%EF%BC%8C%E7%89%B9%E6%AD%A4%E6%8F%90%E4%BA%A4%E8%AE%BF%E9%97%AE%E7%94%B3%E8%AF%B7%EF%BC%8C%E6%95%AC%E8%AF%B7%E5%AE%A1%E6%A0%B8%E3%80%82%0D%0A%0D%0A%E5%A7%93%E5%90%8D%EF%BC%9A%0D%0A%E8%BA%AB%E4%BB%BD%E6%88%96%E6%89%80%E5%B1%9E%E6%9C%BA%E6%9E%84%EF%BC%9A%0D%0A%E7%94%B3%E8%AF%B7%E4%BD%BF%E7%94%A8%E7%9A%84%E9%82%AE%E7%AE%B1%EF%BC%9A%0D%0A%E7%94%B3%E8%AF%B7%E8%AE%BF%E9%97%AE%E7%9A%84%E5%8E%9F%E5%9B%A0%EF%BC%9A%0D%0A%0D%0A%E6%84%9F%E8%B0%A2%E6%82%A8%E7%9A%84%E6%97%B6%E9%97%B4%E4%B8%8E%E5%8D%8F%E5%8A%A9%EF%BC%8C%E6%9C%9F%E5%BE%85%E6%82%A8%E7%9A%84%E5%9B%9E%E5%A4%8D%E3%80%82%0D%0A%0D%0A%E6%AD%A4%E8%87%B4%0D%0A%E6%95%AC%E7%A4%BC%0D%0A%0D%0ADear%20MelbSync%20Administrator%2C%0D%0A%0D%0AI%20would%20like%20to%20request%20guest%20access%20to%20MelbSync%20to%20participate%20in%20University%20of%20Melbourne-related%20learning%20discussions%20and%20resource%20sharing.%20As%20I%20do%20not%20currently%20have%20a%20University%20of%20Melbourne%20student%20email%20address%2C%20I%20would%20appreciate%20your%20consideration%20of%20my%20access%20request.%0D%0A%0D%0AName%3A%0D%0ARole%20or%20affiliation%3A%0D%0AEmail%20address%3A%0D%0AReason%20for%20requesting%20access%3A%0D%0A%0D%0AThank%20you%20for%20your%20time%20and%20consideration.%20I%20look%20forward%20to%20your%20response.%0D%0A%0D%0AKind%20regards%2C%0D%0A\"}\nfunction accessRequestModal(mode){\n const mailUrl=guestAccessMailUrl();\n modal('注册权限 / Registration Access','<div data-i18n-skip><p>MelbSync 仅支持墨尔本大学学生邮箱注册。受邀嘉宾可联系管理员申请访问权限。</p><p>MelbSync requires a University of Melbourne student email address for registration. Invited guests may contact the administrator to request access.</p><div class=\"actions\">'+btn('重新输入墨大邮箱 / Enter UniMelb Email','authSwitch','btn',mode)+'<a class=\"primary\" href=\"'+esc(mailUrl)+'\">联系管理员获得访问权限 / Contact Administrator for Access</a></div></div>');\n}\n\nasync function signupRequest(action,values){\n const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),25000);\n try{\n  const res=await fetch('/api/action',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...values}),signal:controller.signal});\n  const result=await res.json();\n  if(!res.ok){\n   if(res.status===503)throw Error('We could not send the code. Please wait a minute and try again.');\n   throw Error(result.error||'Request failed');\n  }\n  return result;\n }catch(err){\n  if(err.name==='TypeError'||err.name==='AbortError'||err instanceof SyntaxError)throw Error('Connection failed. Please check your connection and try again.');\n  throw err;\n }finally{clearTimeout(timer)}\n}\nfunction signupFormError(form,message){\n let error=form.querySelector('.signup-form-error');\n if(!error){\n  error=document.createElement('p');error.className='signup-form-error';error.id='signupFormError';error.setAttribute('role','alert');\n  const field=form.querySelector('input:not([type=hidden])'),label=field?.closest('label');\n  if(label){label.insertAdjacentElement('afterend',error);field.setAttribute('aria-describedby',error.id)}\n  else form.prepend(error);\n }\n error.textContent=translateUI(message);\n}\ndocument.addEventListener('input',e=>{\n const form=e.target.closest?.('form[data-form^=\"signup\"]');if(!form)return;\n const error=form.querySelector('.signup-form-error');if(error)error.textContent='';\n});\n\nfunction signupEmailModal(){\n formModal('Create account · 1 of 3','signupStart',field('University email','email',{type:'email'})+'<div id=\"emailAccessNotice\" data-i18n-skip hidden><p>MelbSync 仅支持墨尔本大学学生邮箱注册。受邀嘉宾可联系管理员申请访问权限。已获授权的嘉宾可继续。</p><p>Registration requires a University of Melbourne student email. Invited guests may request access. Approved guests may continue.</p><a class=\"primary\" href=\"'+esc(guestAccessMailUrl())+'\">联系管理员获得访问权限 / Contact Administrator for Access</a></div>'+\n '<p class=\"muted\">Use your University of Melbourne student email or an approved guest email.</p>'+\n '<div class=\"row\">'+btn('Sign in','authSwitch','subtle','login')+'</div>','Continue');\n}\nfunction signupCodeModal(email){\n formModal('Verify email · 2 of 3','signupVerify',\n '<p>Enter the 6-digit code sent to <strong data-i18n-skip>'+esc(email)+'</strong>.</p>'+\n '<input type=\"hidden\" name=\"email\" value=\"'+esc(email)+'\">'+\n '<label class=\"field\">Verification code<input name=\"code\" inputmode=\"numeric\" autocomplete=\"one-time-code\" pattern=\"[0-9]{6}\" maxlength=\"6\" required></label>'+\n '<div class=\"row\">'+btn('Resend code','signupResend','subtle',email)+btn('Change email','authSwitch','subtle','register')+'</div>','Verify code');\n}\nfunction signupPasswordModal(email,token){\n formModal('Set up account · 3 of 3','signupFinish',\n '<input type=\"hidden\" name=\"email\" value=\"'+esc(email)+'\"><input type=\"hidden\" name=\"token\" value=\"'+esc(token)+'\">'+\n field('Display name','name',{max:60})+field('MelbSync password','password',{type:'password'})+\n '<p class=\"muted\">Use 8–128 characters. This password is for MelbSync.</p>'+\n '<label class=\"check\"><input type=\"checkbox\" name=\"importProfile\" checked> Import this browser’s profile and saved items</label>'+\n '<label class=\"check\"><input type=\"checkbox\" name=\"importSchedule\"> Import this browser’s timetable and deadlines</label>','Create account');\n}\n\nfunction signInModal(){\n modal('Sign in','<form data-form=\"login\">'+field('Email','email',{type:'email'})+\n (data.features?.unimelbOnly?'<div id=\"emailAccessNotice\" data-i18n-skip hidden><p>MelbSync 仅支持墨尔本大学学生邮箱注册。受邀嘉宾可联系管理员申请访问权限。已获授权的嘉宾可继续登录。</p><p>Registration requires a University of Melbourne student email. Invited guests may request access. Approved guests may continue signing in.</p><a class=\"primary\" href=\"'+esc(guestAccessMailUrl())+'\">联系管理员获得访问权限 / Contact Administrator for Access</a></div>':'')+\n field('Password','password',{type:'password'})+\n (data.features?.emailAuth?'<div>'+btn('Forgot password?','authMail','subtle','requestReset')+'</div>':'')+\n '<div class=\"actions\"><button class=\"primary\" type=\"submit\">Sign in</button></div></form>'+\n '<p data-i18n-skip>还没有账号？<br>Don’t have an account? '+btn('创建账号 / Create an account','authSwitch','subtle','register')+'</p>');\n}\nfunction authModal(register=false){\n if(!register)return signInModal();\n if(register&&data.features?.emailAuth)return signupEmailModal();\n formModal(register?'Create account':'Sign in',register?'register':'login',\n (register?field('Display name','name',{max:60}):'')+field('Email','email',{type:'email'})+(data.features?.unimelbOnly?'<div id=\"emailAccessNotice\" data-i18n-skip hidden><p>MelbSync 仅支持墨尔本大学学生邮箱注册。受邀嘉宾可联系管理员申请访问权限。已获授权的嘉宾可继续登录。</p><p>Registration requires a University of Melbourne student email. Invited guests may request access from the administrator. Approved guests may continue signing in.</p><a class=\"primary\" href=\"'+esc(guestAccessMailUrl())+'\">联系管理员获得访问权限 / Contact Administrator for Access</a></div>':'')+(data.features?.unimelbOnly?'<p class=\"muted\">Use your UniMelb student email (@student.unimelb.edu.au). Invited guests may use their approved email.</p>':'')+field('Password','password',{type:'password'})+\n (register?'<label class=\"check\"><input type=\"checkbox\" name=\"importProfile\" checked> Import this browser’s profile and saved items</label><label class=\"check\"><input type=\"checkbox\" name=\"importSchedule\"> Import this browser’s timetable and deadlines</label>':'')+\n '<p class=\"muted\">Use at least 8 characters for your password.</p><div class=\"row\" style=\"margin-top:10px\">'+\n btn(register?'Sign in':'Create an account','authSwitch','subtle',register?'login':'register')+\n (!register&&data.features?.emailAuth?btn('Forgot password','authMail','subtle','requestReset')+btn('Resend verification','authMail','subtle','requestVerification')+btn('Enter verification code','enterVerification','subtle'):'')+'</div>',\n register?'Create account':'Sign in');\n}\nfunction verificationModal(email='',password=''){\n formModal('Verify your email','verifyCode',field('Email','email',{type:'email',value:email})+\n '<label class=\"field\">'+esc('Verification code')+'<input name=\"code\" inputmode=\"numeric\" autocomplete=\"one-time-code\" pattern=\"[0-9]{6}\" maxlength=\"6\" required></label>'+\n field('MelbSync password','password',{type:'password'})+'<p class=\"muted\">'+esc('Enter the 6-digit code from your email and your MelbSync password.')+'</p><div class=\"row\">'+btn('Resend verification','authMail','subtle','requestVerification')+'</div>', 'Verify email');\n if(password)document.querySelector('#dialogs [name=\"password\"]').value=password;\n}\nasync function importGuestWorkspace(name,includeProfile,includeSchedule){\n if(includeProfile){\n  await action('profile',{name,degree:guest.degree,major:guest.major,secondMajor:guest.secondMajor||'',year:guest.year,headline:guest.headline||'',bio:guest.bio||'',courses:guest.courses,interests:guest.interests||[],shareProfile:false});\n  for(const item of guest.saved||[])if(!me().saved.includes(item))await action('save',{item});\n }\n if(includeSchedule){await action('schedule',{rows:guest.schedule});await action('deadlines',{rows:guest.deadlines})}\n}\nfunction postModal(code){if(!requireUser())return;formModal('New discussion','post',publicationCourseField(code||'')+select('Type','type',['Question','Study advice','Course experience'].map(x=>[x,x]))+field('Title','title',{max:120})+area('Discussion','body')+'<p class=\"info\">Discuss concepts and study methods. Do not share restricted assessment answers or personal attacks.</p>','Publish')}\nfunction resourceModal(code){if(!requireUser())return;formModal('Share a resource','resource',publicationCourseField(code||'')+select('Type','type',RESOURCE_TYPES.map(x=>[x,x]))+field('Title','title',{max:120})+area('Description or original notes','body')+field('Semester (optional)','term',{required:false,max:40})+field('Source / author (optional)','source',{required:false,max:250})+field('Public link (optional)','url',{type:'url',required:false})+'<label class=\"field\">Original attachment (optional, up to 20 MB)<input type=\"file\" name=\"attachment\" accept=\".pdf,.txt,.md,.png,.jpg,.jpeg\"></label>'+'<label class=\"check\"><input name=\"original\" type=\"checkbox\" required> I have permission to share this material.</label>','Share')}\nfunction reviewModal(code){\n if(!requireUser())return;\n formModal('Review a course','review','<input type=\"hidden\" name=\"code\" value=\"'+esc(code)+'\">'+\n field('Semester and year','term',{placeholder:'Semester 1 2027',max:40})+\n '<fieldset class=\"star-field\"><legend>Overall rating</legend><div class=\"star-picker\">'+[1,2,3,4,5].map(n=>'<label title=\"'+n+' / 5\"><input type=\"radio\" name=\"rating\" value=\"'+n+'\" required><span aria-hidden=\"true\">★</span><span class=\"sr-only\">'+n+' / 5</span></label>').join('')+'</div><p class=\"muted\">Select one to five stars.</p></fieldset>'+\n '<label class=\"field\">Your course experience<textarea name=\"body\" required maxlength=\"1000\" placeholder=\"Share your experience, assessment and study advice.\"></textarea></label>','Publish review');\n}\nfunction importModal(){formModal('Import fixed timetable','schedule','<p class=\"info\">Paste CSV rows from your confirmed schedule. This replaces the displayed timetable. Use building IDs from the list below.</p><label class=\"field\">CSV<textarea name=\"csv\" required placeholder=\"code,day,start,end,building,room,type\"></textarea></label><p class=\"muted\">Days use Mon, Tue, Wed, Thu, Fri, Sat, Sun. Times use HH:MM. Course codes must be in the catalog.</p><p class=\"meta\">'+data.buildings.map(b=>esc(b.id+' '+b.name)).join(' · ')+'</p><div style=\"margin-top:10px\">'+btn('Insert example CSV','exampleCSV','subtle')+'</div>','Import schedule')}\nfunction parseCSV(s){return s.trim().split(/\\r?\\n/).filter(Boolean).map(line=>{let cells=[],v='',quoted=false;for(let i=0;i<line.length;i++){let c=line[i];if(c==='\"'){if(quoted&&line[i+1]==='\"'){v+='\"';i++}else quoted=!quoted}else if(c===','&&!quoted){cells.push(v.trim());v=''}else v+=c}cells.push(v.trim());return cells})}\nfunction buildingResults(q){return data.buildings.filter(b=>(b.name+' '+b.id).toLowerCase().includes(q.toLowerCase())).map(b=>btn(esc(b.name)+' · '+esc(b.id),'locate','location',b.id)).join('')||empty('No matching buildings.')}\nfunction deadlineModal(){formModal('Add deadline','deadline',field('Title','title',{max:100})+select('Course','code',[['','General'],...courseOptions()])+select('Type','kind',['Assignment','Quiz','Exam / test','Event'].map(x=>[x,x]))+field('Due date and time','date',{type:'datetime-local'}),'Add deadline')}\nasync function updatePersonal(kind,values){\n if(data.user){await action(kind,values);return}\n if(kind==='profile')Object.assign(guest,values);\n if(kind==='schedule')guest.schedule=values.rows;\n if(kind==='deadlines')guest.deadlines=values.rows;\n if(kind==='save')guest.saved=guest.saved.includes(values.item)?guest.saved.filter(x=>x!==values.item):[...guest.saved,values.item];\n localSave();\n}\ndocument.addEventListener('click',async e=>{\n const target=e.target.closest('[data-act]');if(!target){if(e.target.classList.contains('overlay'))closeModal();return}\n if(target.tagName==='A'&&(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey))return;\n e.preventDefault();const a=target.dataset.act,v=target.dataset.value||'';\n try{\n if(a==='acceptAnswer'){\n  const [id,replyId]=v.split('|');await action('acceptAnswer',{id,replyId});render();toast(replyId?'Answer accepted':'Acceptance removed');return;\n }\n if(a==='reactContent'){\n  if(!requireUser())return;\n  const [kind,id]=v.split('|');target.disabled=true;\n  try{await action('react',{kind,id});target.outerHTML=reactionButton(kind,id,reactionFor(kind,id))}\n  finally{target.disabled=false}return;\n }\n if(a==='feedbackStatus'){const [id,status]=v.split('|');await action('feedbackUpdate',{id,status});await refresh();render();return toast('Feedback updated')}\n if(a==='navigate')return go(v);\n if(a==='oppTab'){oppTab=v;return render()}\n if(a==='oppOpen')return opportunityModal(v);\n if(a==='oppSave'){const open=!!$('#dialogs .dialog');await updatePersonal('save',{item:'opp:'+v});render();if(open)opportunityModal(v);return toast('Saved items updated')}\n if(a==='oppReminder'){let o=(data.opportunities||[]).find(x=>x.id===v);if(!o?.deadline)return;if(me().deadlines.some(d=>d.title===o.title&&d.date.startsWith(o.deadline))){closeModal();return toast('Deadline already on dashboard')}let rows=[...me().deadlines,{id:crypto.randomUUID(),title:o.title,code:'',date:o.deadline+'T09:00'}];await updatePersonal('deadlines',{rows});closeModal();render();return toast('Deadline added to dashboard')}\n if(a==='admin'){page='Admin';adminTab='Opportunities';detail='';closeModal();return render()}\n if(a==='claimAdmin'){return formModal('Enable local administrator','claimAdmin',field('Local administrator key','key',{type:'password'})+'<p class=\"muted\">Use the key in data/admin-key on the server computer.</p>','Enable')}\n if(a==='oppEdit')return opportunityEditor(v);\n if(a==='oppNew')return opportunityEditor();\n if(a==='oppArchive'){await action('archiveOpportunity',{id:v});render();return toast('Listing status updated')}\n if(a==='course')return go('Courses',v);\n if(a==='postOpen')return go('Discussions',v);\n if(a==='resourceOpen')return go('Resources',v);\n if(a==='section'){section=v;return render()}\n if(a==='view'){view=v;return render()}\n if(a==='buddyMap'){pin=v;closeModal();return render()}\n if(a==='weekMap'){pin=v;render();document.getElementById('campusMapPanel')?.scrollIntoView({behavior:'smooth',block:'nearest'});return}\n if(a==='buddyCloseClass'){selectedTimetableClass='';return render()}\n if(a==='buddyDetails')return buddyDetails(v);\n if(a==='buddyOpen')return openBuddy(v);\n if(a==='buddySelect'){buddySelection=v;return renderBuddyResults()}\n if(a==='buddyShare'){\n  const [index,date,shared]=v.split('|');await buddyCall('buddyShare',{index:Number(index),date,share:shared==='true',goals:Array.from(document.querySelectorAll('[name=\"buddyGoal\"]:checked')).map(x=>x.value)});return renderBuddyResults();\n }\n if(a==='buddyRequest'){\n  await action('socialRequest',{kind:'friend',handle:v});toast('Request sent');return renderBuddyResults();\n }\n if(a==='scheduleWeek'){timetableWeekOffset+=Number(v);pin='';return render()}\n if(a==='scheduleToday'){timetableWeekOffset=0;day=weekday();pin='';return render()}\n if(a==='day'){day=v;pin='';return render()}\n if(a==='pin'){pin=v;return render()}\n if(a==='scope'){scope=v;return render()}\n if(a==='auth')return authModal();\n if(a==='signupResend'){try{await signupRequest('signupStart',{email:v});toast('A new code has been sent.')}catch(err){toast(err.message)}return}\n if(a==='authSwitch')return authModal(v==='register');\n if(a==='authMail')return authMailModal(v);\n if(a==='enterVerification')return verificationModal();\n if(a==='close')return closeModal();\n if(a==='changePassword'){if(!data.user)return;return formModal('Change password','changePassword',field('Current password','currentPassword',{type:'password'})+field('New password','newPassword',{type:'password'})+'<p class=\"muted\">Use at least 8 characters. Other sessions will be signed out.</p>','Update password')}\n if(a==='addCourse'){if(!requireUser())return;return formModal('Add a missing subject','addCourse',field('Subject code','code',{placeholder:'COMP10001',max:9})+field('Subject name','name',{max:100})+select('Discipline','discipline',(data.disciplines||[]).map(x=>[x,x]))+'<p class=\"info\">Community entries are unverified. Check the official Handbook before submitting.</p>','Add subject')}\n if(a==='newPost')return postModal(v);\n if(a==='newResource')return resourceModal(v);\n if(a==='review')return reviewModal(v);\n if(a==='import')return timetableEditor();\n if(a==='importCalendar')return scheduleImportEditor();\n if(a==='deadline')return deadlineModal();\n if(a==='exampleCSV'){const box=$('textarea[name=csv]');box.value='code,day,start,end,building,room,type\\nCOMP10001,Mon,10:00,11:00,148a,,Lecture\\nMATH10005,Mon,11:10,12:00,177,,Tutorial';return}\n if(a==='findBuilding'){modal('Find a building','<input class=\"control\" id=\"buildingSearch\" placeholder=\"Search building name or number\"><div class=\"locationlist\" id=\"buildingResults\">'+buildingResults('')+'</div>');return}\n if(a==='locate'){pin=v;closeModal();return render()}\n if(a==='follow'){let cs=me().courses.includes(v)?me().courses.filter(c=>c!==v):[...me().courses,v];let u=me();await updatePersonal('profile',{name:u.name,major:u.major,degree:u.degree,year:u.year,courses:cs});render();return toast('Course list updated')}\n if(a==='bookmark'){await updatePersonal('save',{item:v});render();return toast('Saved items updated')}\n if(a==='removeDeadline'){await updatePersonal('deadlines',{rows:me().deadlines.filter(d=>d.id!==v)});render();return toast('Deadline removed')}\n if(a==='logout'){await action('logout');await refresh();return go('Dashboard')}\n if(a==='resourceIssue'){if(!requireUser())return;return formModal('Report resource issue','resourceIssue','<input type=\"hidden\" name=\"id\" value=\"'+esc(v)+'\">'+select('Issue','category',['Broken link','Outdated','Other'].map(x=>[x,x]))+'<label class=\"field\">Details<textarea name=\"reason\" maxlength=\"400\"></textarea></label>','Submit report')}\n if(a==='report'){if(!requireUser())return;return formModal('Report content','report','<input type=\"hidden\" name=\"target\" value=\"'+esc(v)+'\">'+area('Reason','reason',500),'Submit report')}\n if(a==='deletePost'||a==='deleteResource'){if(!confirm('Delete this item permanently?'))return;await action('delete',{kind:a==='deletePost'?'post':'resource',id:v});go(a==='deletePost'?'Discussions':'Resources');return toast('Item deleted')}\n }catch(err){toast(err.message)}\n});\ndocument.addEventListener('input',e=>{\n const el=e.target;\n if(el.id==='oppSearch'){oppQuery=el.value;$('#oppResults').innerHTML=opportunityResults()}\n if(el.id==='courseSearch'){courseQuery=el.value;$('#courseCards').innerHTML=courseCards(courseQuery.toLowerCase(),$('#mineOnly').checked)}\n if(el.id==='discussionSearch'){query=el.value;$('#discussionResults').innerHTML=discussionResults()}\n if(el.id==='buildingSearch')$('#buildingResults').innerHTML=buildingResults(el.value);\n if(el.id==='resourceSearch'){resourceQuery=el.value;$('#resourceResults').innerHTML=resourceCards()}\n});\ndocument.addEventListener('change',e=>{\n const el=e.target;\n if(el.id==='oppSort'){oppSort=el.value;$('#oppResults').innerHTML=opportunityResults()}\n if(el.id==='oppExpired'){showExpired=el.checked;$('#oppResults').innerHTML=opportunityResults()}\n if(el.id==='mineOnly')$('#courseCards').innerHTML=courseCards(courseQuery.toLowerCase(),el.checked);\n if(el.id==='typeFilter'){filter=el.value;$('#discussionResults').innerHTML=discussionResults()}\n if(el.id==='sortFilter'){sort=el.value;$('#discussionResults').innerHTML=discussionResults()}\n if(el.id==='resourceScope'){resourceScope=el.value;$('#resourceResults').innerHTML=resourceCards()}\n});\ndocument.addEventListener('submit',async e=>{\n const f=e.target;if(f.id==='globalSearch'){e.preventDefault();globalQuery=new FormData(f).get('q').trim();if(globalQuery){searchCategory='All';go('Search')}return}\n const kind=f.dataset.form;if(!kind||['editGroup','editSubjectInfo','canvasLink','examImport'].includes(kind))return;e.preventDefault();const fd=new FormData(f),b=Object.fromEntries(fd.entries());b.anonymous=fd.has('anonymous');const submit=f.querySelector('button[type=submit],button.primary'),originalLabel=submit?.textContent;if(submit){submit.disabled=true;if(kind.startsWith('signup')){submit.textContent=translateUI(kind==='signupStart'?'Sending code…':kind==='signupVerify'?'Verifying…':'Creating account…');submit.setAttribute('aria-busy','true')}}\n try{\n\n if(kind==='signupStart'){\n  await signupRequest(kind,{email:b.email});signupCodeModal(b.email);return;\n }\n if(kind==='signupVerify'){\n  const result=await signupRequest(kind,{email:b.email,code:b.code});\n  if(!result.verified){signupFormError(f,'Invalid or expired code. Please try again.');return}\n  signupPasswordModal(b.email,result.token);return;\n }\n if(kind==='signupFinish'){\n  const result=await signupRequest(kind,b);announceSessionChange();\n  const u=result.user;data.user=u;\n  let importFailed=false;\n  try{await importGuestWorkspace(u.name,fd.has('importProfile'),fd.has('importSchedule'))}catch{importFailed=true}\n  await refresh();go('Dashboard');toast(importFailed?'Account created. Some browser data could not be imported.':'Account created');return;\n }\n if(kind==='verifyCode'){\n  const result=await action(kind,b);\n  if(!result.verified){toast('Invalid or expired code. Request a new code if needed.');return}\n  closeModal();toast('Email verified. Sign in to continue.');authModal();return;\n }\n if(['requestReset','requestVerification','resetPassword'].includes(kind)){\n  if(kind==='requestVerification'){await action(kind,b);verificationModal(b.email);toast('If the account is eligible, a code will be sent.');return}\n  await action(kind,b);closeModal();toast(kind==='resetPassword'?'Password updated. Sign in again.':'If the account exists, an email will be sent.');return;\n }\n if(kind==='resourceIssue'){await action(kind,b);closeModal();toast('Issue sent for review');return}\n if(kind==='changePassword'){await action(kind,b);closeModal();render();toast('Password updated');return}\n if(kind==='claimAdmin'){await action(kind,b);closeModal();render();toast('Administrator enabled');return}\n if(kind==='opportunity'){await action(kind,b);closeModal();page=data.user?.isAdmin?'Admin':'Opportunities';if(data.user?.isAdmin)adminTab='Opportunities';render();toast('Listing saved');return}\n if(kind==='register'||kind==='login'){\n const result=await action(kind,b);\n if(result.verificationRequired){\n  try{localStorage.setItem('melbsync-pending-import',JSON.stringify({email:b.email.toLowerCase(),profile:fd.has('importProfile'),schedule:fd.has('importSchedule')}))}catch{}\n  verificationModal(b.email,b.password);toast(result.delivered?'Check your email for the verification code.':'Email delivery failed. Use Resend verification to try again.');return;\n }\n let options=null;\n if(kind==='register')options={profile:fd.has('importProfile'),schedule:fd.has('importSchedule')};\n if(kind==='login'){\n  try{const pending=JSON.parse(localStorage.getItem('melbsync-pending-import')||'null');\n   if(pending?.email===b.email.toLowerCase()){options=pending;localStorage.removeItem('melbsync-pending-import')}\n  }catch{}\n }\n let importFailed=false;\n if(options){try{await importGuestWorkspace(data.user.name,options.profile,options.schedule)}catch{importFailed=true}}\n await refresh();go('Dashboard');toast(importFailed?'Signed in. Some browser data could not be imported.':kind==='register'?'Account created':'Signed in');return;\n }\n if(kind==='profile'){await updatePersonal('profile',{name:b.name,degree:b.degree,major:b.major,year:b.year,headline:b.headline,bio:b.bio,shareProfile:fd.has('shareProfile'),courses:[...fd.getAll('courses'),...me().courses.filter(c=>!commerceCourses().some(x=>x.code===c))],interests:fd.getAll('interests')});profileTab='Overview';render();toast('Profile saved');return}\n if(kind==='schedule'){\n let lines=parseCSV(b.csv);if(lines[0]?.[0]?.toLowerCase()==='code')lines.shift();\n if(!lines.length)throw Error('Add at least one class row');\n let rows=lines.map((r,i)=>{let [code,day,start,end,place,room,type]=r;code=code?.toUpperCase();if(!data.courses.some(c=>c.code===code)||!days.includes(day)||!/^([01]\\d|2[0-3]):[0-5]\\d$/.test(start)||!/^([01]\\d|2[0-3]):[0-5]\\d$/.test(end)||end<=start||!building(place))throw Error('Invalid CSV row '+(i+1)+'. Check course, day, time and building ID.');return {code,day,start,end,place,room:(room||'').slice(0,40),type:(type||'Class').slice(0,30)}});\n await updatePersonal('schedule',{rows});closeModal();render();toast('Fixed timetable imported');return\n }\n if(kind==='deadline'){let rows=[...me().deadlines,{id:crypto.randomUUID(),title:b.title,code:b.code,date:b.date,kind:b.kind}];await updatePersonal('deadlines',{rows});closeModal();render();toast('Deadline added');return}\n if(kind==='review'){b.rating=Number(b.rating)}\n if(kind==='reply'){\n const file=fd.get('replyImage');delete b.replyImage;\n if(file&&file.size){\n  if(!['image/png','image/jpeg'].includes(file.type)||file.size>524288)throw Error('Use a PNG or JPEG image under 512 KB');\n  // Re-encode in the browser to remove camera metadata before upload.\n  const bitmap=await createImageBitmap(file);\n  try{\n   const scale=Math.min(1,1600/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');\n   canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));\n   canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);\n   const image=canvas.toDataURL(file.type,0.85);\n   if(image.length>699075)throw Error('Use a smaller image under 512 KB');\n   b.replyImage=image;\n  }finally{bitmap.close()}\n }\n }\n if(kind==='resource'){\n b.original=fd.has('original');const file=fd.get('attachment');delete b.attachment;\n if(file&&file.size){\n  if(file.size>20*1024*1024)throw Error('Attachment exceeds 20 MB');\n  const ext=file.name.split('.').pop().toLowerCase();\n  const response=await fetch('/api/resource-upload?ext='+encodeURIComponent(ext),{method:'POST',body:file});\n  const result=await response.json();if(!response.ok)throw Error(result.error||'Upload failed');b.uploadId=result.uploadId;\n }\n }\n await action(kind,b);closeModal();\n if(kind==='post')go('Discussions');\n else if(kind==='resource')go('Resources');\n else if(kind==='addCourse')go('Courses',b.code.toUpperCase());\n else render();\n toast(kind==='report'?'Report recorded':'Saved');\n }catch(err){\n if((kind==='register'||kind==='login'||kind==='signupStart')&&err.message==='Use your University of Melbourne student email or contact the administrator for access.'){accessRequestModal(kind==='signupStart'?'register':kind)}\n else if(kind==='login'&&err.message==='Verify your email first or request a new verification link.'){verificationModal(b.email,b.password);toast('Verify your email to continue.')}\n else if(kind.startsWith('signup'))signupFormError(f,err.message);\n else toast(err.message)\n }finally{if(submit){submit.disabled=false;submit.removeAttribute('aria-busy');if(kind.startsWith('signup'))submit.textContent=originalLabel}}\n});\ndocument.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});\n\nconst oppTypes=['Jobs','Clubs','Events','Competitions'];\nconst oppSaved=o=>me().saved.includes('opp:'+o.id);\nconst todayISO=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Australia/Melbourne',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());\nconst expired=o=>!!o.archived||!!((o.deadline||o.eventDate)&&(o.deadline||o.eventDate)<todayISO());\nfunction relevance(o){\n const areas={'Quantitative Finance':'Finance','Quantitative Research':'Business Analytics','Quantitative Trading':'Finance',\n  'Investment Banking':'Finance','Asset Management':'Finance','Sales & Trading':'Finance','Corporate Finance':'Finance',\n  'Data Analytics':'Business Analytics','Actuarial':'Actuarial Studies','Risk Management':'Finance','FinTech':'Finance',\n  'Economics & Policy':'Economics','Product Management':'Management','Entrepreneurship':'Management'};\n const prefs=[...(me().interests||[]).map(x=>areas[x]||x),me().major||'',me().secondMajor||''].filter(Boolean).map(x=>x.toLowerCase());\n return prefs.some(p=>(o.area+' '+o.title).toLowerCase().includes(p))?0:o.area==='All commerce'?1:2;\n}\nfunction opportunitiesPage(){return '<div class=\"opportunities-page\"><div class=\"workspace-masthead\"><div class=\"masthead-kicker\">Commerce careers</div>'+header('Opportunities','Explore commerce careers, clubs and events.',data.user?(data.user.isAdmin?btn('Manage listings','admin','btn'):btn('+ New listing','oppNew','btn')):'')+'</div>'+ '<div class=\"toolbar\"><input class=\"control grow\" id=\"oppSearch\" aria-label=\"Search opportunities\" placeholder=\"Search roles, clubs, events or industries\" value=\"'+esc(oppQuery)+'\"></div>'+\n '<div class=\"tabs opp-tabs\">'+['For you','All',...oppTypes].map(t=>btn(t,'oppTab',oppTab===t?'active':'',t)).join('')+'</div>'+\n '<div class=\"between toolbar\"><label class=\"check\"><input id=\"oppExpired\" type=\"checkbox\" '+(showExpired?'checked':'')+'> Include expired</label><select class=\"control\" id=\"oppSort\" aria-label=\"Sort opportunities\">'+['Recommended','Deadline first','Title'].map(s=>'<option '+(oppSort===s?'selected':'')+'>'+s+'</option>').join('')+'</select></div><div id=\"oppResults\">'+opportunityResults()+'</div>';\n}\nfunction opportunityResults(){\n const q=oppQuery.trim().toLowerCase();let list=(data.opportunities||[]).filter(o=>(showExpired||!expired(o))&&\n (oppTab==='For you'||oppTab==='All'||o.type===oppTab)&&\n [o.title,o.organiser,o.area,o.description,o.type].join(' ').toLowerCase().includes(q));\n list.sort((a,b)=> (oppTab==='For you'?relevance(a)-relevance(b):0)||\n (oppSort==='Title'?a.title.localeCompare(b.title):oppSort==='Deadline first'?(a.deadline||'9999').localeCompare(b.deadline||'9999'):0));\n if(!list.length)return empty('No matching opportunities. Try another category or search.');\n if(oppTab!=='For you'||q||oppSort!=='Recommended')return '<div class=\"opp-grid\">'+list.map(oppCard).join('')+'</div>';\n return [['Closing soon',list.filter(o=>o.deadline&&!expired(o)).sort((a,b)=>a.deadline.localeCompare(b.deadline)).slice(0,3)],\n ['Discover opportunities',list.filter(o=>!o.deadline)],['More listings',list.filter(o=>o.deadline).sort((a,b)=>a.deadline.localeCompare(b.deadline)).slice(3)]]\n .filter(([,items])=>items.length).map(([title,items])=>'<section class=\"opp-section\"><div class=\"panelhead\"><h2>'+title+'</h2></div><div class=\"opp-grid\">'+items.map(oppCard).join('')+'</div></section>').join('');\n}\nfunction oppCard(o){return '<article class=\"panel opp-card\"><div class=\"between\"><span class=\"badge\">'+esc(o.type)+'</span>'+btn(oppSaved(o)?'Saved ✓':'Save','oppSave','subtle',o.id)+'</div><div class=\"meta\">'+esc(o.organiser)+'</div><h3>'+esc(o.title)+'</h3><p class=\"muted\">'+esc(o.description)+'</p><div class=\"row\">'+badge(o.area)+badge(o.kind||'Listing')+(expired(o)?badge('Expired / archived'):'')+'</div><div class=\"opp-card-foot\"><span class=\"meta\">'+(o.deadline?'Apply by '+esc(o.deadline):o.eventDate?'Event '+esc(o.eventDate):'Check source for dates')+'</span>'+ '<div class=\"row\">'+(data.user?btn('Edit','oppEdit','subtle',o.id):'')+btn('Details →','oppOpen','subtle',o.id)+'</div></div></article>'}\nfunction opportunityModal(id){let o=(data.opportunities||[]).find(x=>x.id===id);if(!o)return;\n modal(o.title,'<div class=\"row\">'+badge(o.type)+badge(o.area)+badge(o.kind||'Listing')+'</div><p class=\"meta\">'+esc(o.organiser)+'</p><p class=\"prose\">'+esc(o.description)+'</p><div class=\"item\"><b>Eligibility</b><p class=\"muted\">'+esc(o.eligibility||'Check the official source for eligibility, including international student requirements.')+'</p></div>'+\n (o.deadline?'<div class=\"item\"><b>Application deadline</b><p>'+esc(o.deadline)+'</p></div>':'')+(o.eventDate?'<div class=\"item\"><b>Event date</b><p>'+esc(o.eventDate)+'</p></div>':'')+\n '<p class=\"meta\">Source last checked '+esc(o.checked)+'</p><div class=\"row\" style=\"margin-top:14px\">'+link('Visit source',o.url)+btn(oppSaved(o)?'Saved ✓':'Save','oppSave','btn',o.id)+(o.deadline&&!expired(o)?btn('Add deadline to dashboard','oppReminder','btn',o.id):'')+'</div>');\n}\nfunction savedOpportunityPanel(){let saved=(data.opportunities||[]).filter(o=>oppSaved(o)&&!expired(o)).sort((a,b)=>(a.deadline||'9999').localeCompare(b.deadline||'9999'));if(!saved.length)return '';return '<section class=\"panel\" style=\"margin-top:18px\"><div class=\"panelhead\"><h2>Saved opportunities</h2>'+btn('Explore →','navigate','subtle','Opportunities')+'</div>'+saved.map(o=>'<div class=\"item between\"><div><b>'+esc(o.title)+'</b><div class=\"meta\">'+esc(o.deadline?'Apply by '+o.deadline:o.type)+'</div></div>'+btn('Details','oppOpen','subtle',o.id)+'</div>').join('')+'</section>'}\nfunction opportunityAdmin(){if(!data.user?.isAdmin)return empty('Administrator access required.');return btn('← Opportunities','navigate','subtle','Opportunities')+header('Opportunity management','Maintain source links, dates and archived listings.',btn('+ New listing','oppNew','primary'))+'<section class=\"panel\">'+(data.opportunities||[]).map(o=>'<div class=\"item between\"><div>'+badge(o.type)+' <b>'+esc(o.title)+'</b><div class=\"meta\">Checked '+esc(o.checked)+(o.archived?' · Archived':'')+'</div></div><div class=\"row\">'+btn('Edit','oppEdit','btn',o.id)+btn(o.archived?'Restore':'Archive','oppArchive','subtle',o.id)+'</div></div>').join('')+'</section>'}\nfunction opportunityEditor(id){if(!data.user)return;let o=(data.opportunities||[]).find(x=>x.id===id)||{};formModal(id?'Edit listing':'New listing','opportunity',\n '<input type=\"hidden\" name=\"id\" value=\"'+esc(id||'')+'\">'+select('Category','type',oppTypes.map(x=>[x,x]),o.type)+\n field('Title','title',{value:o.title,max:120})+field('Organisation','organiser',{value:o.organiser,max:100})+\n select('Area','area',['All commerce',...interestsList].map(x=>[x,x]),o.area)+\n field('Source URL','url',{type:'url',value:o.url})+field('Listing label','kind',{value:o.kind||'Listing',max:50})+\n '<label class=\"field\">Description<textarea name=\"description\" required maxlength=\"1500\">'+esc(o.description||'')+'</textarea></label>'+\n field('Eligibility notes','eligibility',{value:o.eligibility||'',required:false,max:250})+\n field('Application deadline','deadline',{type:'date',value:o.deadline,required:false})+\n field('Event date','eventDate',{type:'date',value:o.eventDate,required:false})+\n field('Source last checked','checked',{type:'date',value:o.checked||todayISO()}),'Save listing');\n}\n\n// Show guidance when a valid non-UniMelb email leaves the authentication field.\nfunction updateEmailAccessNotice(input){\n const notice=document.querySelector('#emailAccessNotice');\n if(!notice||!input.matches('input[name=\"email\"][type=\"email\"]')||!input.closest('form[data-form=\"register\"],form[data-form=\"login\"],form[data-form=\"signupStart\"]'))return;\n const value=input.value.trim().toLowerCase();\n notice.hidden=!value||!input.validity.valid||value.split('@')[1]==='student.unimelb.edu.au';\n}\ndocument.addEventListener('focusout',e=>{if(e.target instanceof HTMLInputElement)updateEmailAccessNotice(e.target)});\ndocument.addEventListener('input',e=>{\n if(e.target instanceof HTMLInputElement&&e.target.matches('input[name=\"email\"]')){\n  const notice=document.querySelector('#emailAccessNotice');if(notice)notice.hidden=true;\n }\n});\n\n// Classmate matching uses only explicitly shared class details.\nlet buddySelection='';\nasync function buddyCall(actionName,values){\n const r=await fetch('/api/action',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:actionName,...values})});\n const result=await r.json();if(!r.ok)throw Error(result.error||'Classmate lookup failed');return result;\n}\nlet selectedTimetableClass='';\nfunction buddyDetails(ref){\n selectedTimetableClass=ref;render();\n document.getElementById('selectedClassDetails')?.scrollIntoView({behavior:'smooth',block:'nearest'});\n}\nfunction selectedClassPanel(){\n if(!selectedTimetableClass)return '';\n const [i,date]=selectedTimetableClass.split('|'),r=me().schedule[Number(i)];if(!r)return '';\n const b=building(r.place);\n return '<section class=\"panel selected-class-panel\" id=\"selectedClassDetails\"><div class=\"panelhead\"><h3>Class details</h3>'+btn('Close','buddyCloseClass','subtle')+'</div><b>'+esc(r.code)+' · '+esc(r.type)+'</b><p>'+esc(date)+' · '+esc(r.start)+'–'+esc(r.end)+'</p><p>'+esc(b?.name||r.place)+(r.room?' · '+esc(r.room):'')+'</p><div class=\"row\">'+btn('Show on campus map','buddyMap','btn',r.place)+btn('Find classmates','buddyOpen','primary',selectedTimetableClass)+'</div></section>';\n}\nfunction unusedBuddyDetails(ref){\n const [i,date]=ref.split('|'),r=me().schedule[Number(i)];if(!r)return;\n const b=building(r.place);\n modal('Class details','<p><b>'+esc(r.code)+' · '+esc(r.type)+'</b></p><p>'+esc(date)+' · '+esc(r.start)+'–'+esc(r.end)+'</p><p>'+esc(b?.name||r.place)+(r.room?' · '+esc(r.room):'')+'</p><div class=\"actions\">'+btn('Show on campus map','buddyMap','btn',r.place)+btn('Find classmates','buddyOpen','primary',ref)+'</div>');\n}\nasync function openBuddy(ref=''){\n if(!requireUser())return;\n buddySelection=ref;openCommunity('Study Buddy');await renderBuddyResults();\n}\nfunction buddyOptions(){\n const start=scheduleWeekStart();\n return days.flatMap(d=>rows(d).map(r=>[buddyRef(r,scheduleDayDate(d)),r,scheduleDayDate(d)]));\n}\nfunction buddyPanel(){\n const options=buddyOptions();\n if(!buddySelection&&options.length)buddySelection=options[0][0];\n return '<section class=\"panel\"><h2>Classmates</h2><p class=\"muted\">Find students attending the same class. Share only the class you choose.</p>'+\n (!data.user?btn('Sign in','auth','primary'):options.length?\n '<label class=\"field\">Your class<select id=\"buddyClassSelect\" class=\"control\">'+options.map(([v,r,date])=>'<option value=\"'+esc(v)+'\" '+(v===buddySelection?'selected':'')+'>'+esc(r.code+' · '+r.type+' · '+date+' '+r.start+'–'+r.end+' · '+(building(r.place)?.name||r.place))+'</option>').join('')+'</select></label><div id=\"buddyResults\" aria-live=\"polite\"></div>':\n empty('Add a class to your timetable to find classmates.'))+'</section>';\n}\nasync function renderBuddyResults(){\n const el=document.getElementById('buddyResults');if(!el||!buddySelection)return;\n const ref=buddySelection,[index,date]=ref.split('|'),r=me().schedule[Number(index)];if(!r)return;\n const select=document.getElementById('buddyClassSelect');if(select&&!Array.from(select.options).some(o=>o.value===ref)){\n  select.add(new Option(r.code+' · '+date+' '+r.start+'–'+r.end,ref));select.value=ref;\n }\n el.textContent='Loading classmates…';\n try{\n  const result=await buddyCall('buddyFind',{index:Number(index),date});if(!el.isConnected||ref!==buddySelection)return;\n  const place=building(r.place)?.name||r.place;\n  el.innerHTML='<p class=\"muted\">Sharing this class lets other opted-in classmates see your name and these class details.</p>'+\n   btn(result.shared?'Stop sharing this class':'Share this class to find classmates','buddyShare',result.shared?'btn':'primary',ref+'|'+(!result.shared))+\n   '<div class=\"divider\"></div><h3>Matching classmates</h3>'+\n   (result.matches.map(m=>'<article class=\"item\"><div class=\"buddy-person\">'+avatarMark((data.profiles||[]).find(p=>p.id===m.profileId)||{name:m.name})+'<h3>'+esc(m.name)+(m.major?' · '+esc(m.major):'')+'</h3></div><p><b>'+esc(r.code)+' · '+esc(r.type)+'</b></p><p>'+esc(date)+' · '+esc(r.start)+'–'+esc(r.end)+'</p><p>'+esc(place)+(r.room?' · '+esc(r.room):'')+'</p>'+'<div class=\"row\">'+(m.profileId?btn('View profile','memberOpen','btn',m.profileId):'')+(m.pending?badge('Request sent'):m.isFriend?badge('Friends'):m.canRequest?btn('Send request','buddyRequest','primary',m.handle):'')+'</div></article>').join('')||empty('No matching classmates yet. Other students must share the same class.')); \n }catch(e){if(el.isConnected)el.textContent=e.message}\n}\ndocument.addEventListener('change',e=>{if(e.target.id==='buddyClassSelect'){buddySelection=e.target.value;renderBuddyResults()}});\n\n\n"},"workspace.js":{"type":"text/javascript; charset=utf-8","body":"const commercePrefixes=['ACCT','FNCE','ECON','ACTL','MGMT','MKTG','BLAW','BUSA','ECOM','IBUS'];\nconst commerceCourses=()=>data.courses.filter(c=>commercePrefixes.some(p=>c.code.startsWith(p))||(data.disciplines||[]).includes(c.discipline));\nlet hubDiscipline='All',hubLevel='All',hubQuery='',communityTab='For you',communitySubject='',communityScope='All',communityQuery='',communityType='All types',communitySort='Newest',questionStatus='All',adminTab='Subjects',reviewTerm='All semesters',reviewSort='Newest';\nconst communityTabs=['For you','Discussions','Resources','Study Buddy'];\nfunction openCommunity(tab='For you',code=''){\n page='Community';detail='';communityTab=tab;communitySubject=code;communityScope=code?'Course':'All';communityQuery='';communityType='All types';communitySort='Newest';questionStatus='All';closeModal();render();window.scrollTo(0,0);\n}\nfunction rankCode(code){\n if(me().courses.includes(code))return 0;\n const major=(me().major||'').toLowerCase(),d=(course(code).discipline||'').toLowerCase();\n return major&&d&&(d===major||major.includes(d)||d.includes(major))?1:2;\n}\nfunction subjectLevel(c){return Number(c.level)||Number(c.code?.[4])||0}\nfunction filteredHubCourses(){\n const q=hubQuery.trim().toLowerCase();\n return commerceCourses().filter(c=>(hubDiscipline==='All'||c.discipline===hubDiscipline)&&(hubLevel==='All'||subjectLevel(c)===Number(hubLevel))&&[c.code,c.name,c.discipline].join(' ').toLowerCase().includes(q))\n .sort((a,b)=>subjectLevel(a)-subjectLevel(b)||a.code.localeCompare(b.code));\n}\nfunction hubPage(){return '<div class=\"hub-page\"><div class=\"workspace-masthead\"><div class=\"masthead-kicker\">Commerce subjects</div>'+header('Commerce Hub','Explore commerce subjects and student reviews.',btn('+ Add subject','addCourse','btn'))+'</div>'+\n '<div class=\"toolbar\"><input class=\"control grow\" id=\"hubSearch\" aria-label=\"Search commerce subjects\" placeholder=\"Search subject code or name\" value=\"'+esc(hubQuery)+'\"></div>'+\n '<div class=\"eyebrow\">Subject area</div><div class=\"tabs horizontal\">'+['All',...(data.disciplines||[])].map(d=>btn(d,'hubDiscipline',hubDiscipline===d?'active':'',d)).join('')+'</div>'+\n '<div class=\"eyebrow\">Level</div><div class=\"filterbar horizontal\">'+['All','1','2','3'].map(l=>btn(l==='All'?'All levels':'Level '+l,'hubLevel',hubLevel===l?'selected':'',l)).join('')+'</div>'+\n '<div class=\"between toolbar\"><span class=\"meta\" id=\"hubCount\">'+filteredHubCourses().length+' subjects</span></div>'+\n '<div class=\"info\">2027 subject index · Codes and titles sourced from the University’s Community Access Program list. Check the Handbook for BCom eligibility, prerequisites and semester availability. '+link('View source','https://students.unimelb.edu.au/__data/assets/pdf_file/0010/5665330/Community-Access-Program_20261117.pdf')+'</div>'+\n '<div id=\"hubResults\" class=\"cards\">'+hubResults()+'</div></div>';\n}\nfunction hubResults(){return filteredHubCourses().map(c=>{\n const rs=data.reviews.filter(r=>r.code===c.code),avg=rs.length?(rs.reduce((a,r)=>a+r.rating,0)/rs.length).toFixed(1):null;\n return '<article class=\"panel coursecard'+(c.discipline==='Business Analytics'?' slytherin':'')+'\" style=\"--course:'+color(c.code)+'\"><span class=\"code\">'+esc(c.code)+'</span><h3>'+esc(c.name)+'</h3><p class=\"muted\">'+esc(c.discipline)+' · Level '+subjectLevel(c)+'</p><div class=\"meta\">'+(avg?'★ '+avg+' · '+rs.length+' reviews':'No reviews yet')+'</div><div class=\"row\">'+btn('Course details','course','subtle',c.code)+btn(me().courses.includes(c.code)?'Following ✓':'+ Follow','follow','btn',c.code)+'</div></article>';\n }).join('')||empty('No matching commerce subjects.');\n}\nfunction courseDetail(code){\n const c=course(code),info=data.subjectInfo?.[code],rs=data.reviews.filter(r=>r.code===code),avg=k=>rs.length?(rs.reduce((a,r)=>a+r[k],0)/rs.length).toFixed(1):'—';\n let content='';\n if(section==='Overview'){\n content='<div class=\"list\">'+(info?subjectInfoPanel(info):'<section class=\"panel\"><h2>Subject overview</h2><p class=\"muted\">No 2027 reference available. Check the official Handbook.</p>'+link('Open official Handbook',c.url)+'</section>')+\n '<section class=\"panel\"><h2>Related activity</h2><div class=\"item between\"><span>Course questions and discussion</span>'+btn('Open Discussions →','communityCourse','subtle','Discussions|'+code)+'</div><div class=\"item between\"><span>Shared learning resources</span>'+btn('Open Resources →','communityCourse','subtle','Resources|'+code)+'</div></section></div>';\n }else if(section==='Reviews'){\n const terms=['All semesters',...new Set(rs.map(r=>r.term))],filtered=(reviewTerm==='All semesters'?[...rs]:rs.filter(r=>r.term===reviewTerm)).sort((a,b)=>reviewSort==='Most helpful'?((b.reaction?.count||0)-(a.reaction?.count||0)||b.created.localeCompare(a.created)):b.created.localeCompare(a.created));\n content='<section class=\"panel\"><div class=\"panelhead\"><h2>Student reviews</h2>'+btn('Write review','review','primary',code)+'</div>'+ratingSummary(rs,avg)+'<div class=\"toolbar\" style=\"margin-top:16px\"><select class=\"control\" id=\"reviewTerm\">'+terms.map(t=>'<option '+(t===reviewTerm?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select><select class=\"control\" id=\"reviewSort\">'+['Newest','Most helpful'].map(t=>'<option '+(t===reviewSort?'selected':'')+'>'+t+'</option>').join('')+'</select></div>'+\n (filtered.map(r=>'<div class=\"item reply-item\" id=\"review-'+esc(r.id)+'\"><b>'+authorLink(r)+'</b> '+badge(r.term)+'<div class=\"review-stars\" aria-label=\"'+r.rating+' / 5\">'+displayStars(r.rating)+'</div><p class=\"prose\" data-i18n-skip>'+esc(r.body)+'</p>'+reactionButton('review',r.id,r.reaction)+'</div>').join('')||empty('No reviews for this selection.'))+'</section>';\n }\n return btn('← Commerce Hub','navigate','subtle','Courses')+header(c.name,code+' · '+c.discipline+' · Level '+subjectLevel(c),'<div class=\"row\">'+btn(me().courses.includes(code)?'Following ✓':'+ Follow subject','follow','primary',code)+(data.user?.canEditSubjectInfo&&section==='Overview'?btn('Edit information','editSubject','btn',code):'')+'</div>')+\n '<div class=\"tabs\">'+['Overview','Reviews'].map(s=>btn(s,'section',section===s?'active':'',s)).join('')+'</div>'+content;\n}\nfunction displayStars(n){return '★'.repeat(Math.max(0,Math.min(5,Math.round(n)||0)))+'☆'.repeat(5-Math.max(0,Math.min(5,Math.round(n)||0)))}\nfunction ratingSummary(rs,avg){\n return '<div class=\"review-summary\"><div><strong class=\"rating\">'+avg('rating')+'</strong><div class=\"review-stars\">'+(rs.length?displayStars(Number(avg('rating'))):'☆☆☆☆☆')+'</div><p class=\"meta\">'+rs.length+' student reviews</p></div>'+\n (rs.length?'<div class=\"rating-distribution\">'+[5,4,3,2,1].map(n=>{const count=rs.filter(r=>r.rating===n).length;return '<div><span>'+n+' ★</span><progress max=\"'+rs.length+'\" value=\"'+count+'\"></progress><small>'+count+'</small></div>'}).join('')+'</div>':'')+'</div>';\n}\nfunction communityPage(){return '<div class=\"community-page\">'+communityPageContent()+'</div>'}\nfunction communityPostStory(p){\n return '<article class=\"community-story\"><div class=\"story-kicker\">'+badge(p.type)+(p.acceptedReplyId?badge('Answered'):'')+(p.code?'<span class=\"story-code\">'+esc(p.code)+'</span>':badge('General advice'))+'</div>'+\n  btn(esc(p.title),'postOpen','story-title',p.id).replace('<button ','<button data-i18n-skip ')+\n  (p.body?'<p class=\"story-excerpt\" data-i18n-skip>'+esc(p.body.length>180?p.body.slice(0,180)+'…':p.body)+'</p>':'')+\n  '<div class=\"story-meta\">'+authorLink(p)+'<span>'+esc(p.created.slice(0,10))+'</span><span>'+p.replies.length+' replies</span><span>♥ '+(p.reaction?.count||0)+'</span></div></article>';\n}\nfunction communityResourceStory(r){\n return '<article class=\"community-story community-resource-story\"><div class=\"story-kicker\">'+badge(r.type)+'<span class=\"story-code\">'+esc(r.code)+'</span></div>'+\n  btn(esc(r.title),'resourceOpen','story-title',r.id).replace('<button ','<button data-i18n-skip ')+\n  (r.body?'<p class=\"story-excerpt\" data-i18n-skip>'+esc(r.body.length>150?r.body.slice(0,150)+'…':r.body)+'</p>':'')+\n  '<div class=\"story-meta\">'+authorLink(r)+'<span>'+esc(r.created.slice(0,10))+'</span><span>✓ '+(r.reaction?.count||0)+'</span></div></article>';\n}\nfunction communityPollStory(p){return pollRow(p).replace('<div class=\"item\">','<article class=\"community-story community-poll-story\">').replace(/<\\/div>$/,'</article>')}\nfunction communityPageContent(){\n\n if(detail.startsWith('post:'))return postDetail(detail.slice(5));\n if(detail.startsWith('resource:'))return resourceDetail(detail.slice(9));\n if(detail.startsWith('poll:'))return pollDetail(detail.slice(5));\n if(communityTab==='Study Buddy'){queueMicrotask(renderBuddyResults);return header('Study Buddy','Find people to study and connect with.')+'<div class=\"tabs horizontal\">'+communityTabs.map(t=>btn(t,'communityTab',communityTab===t?'active':'',t)).join('')+'</div>'+buddyPanel()}\n const types=communityTab==='Discussions'?['All types','Question','Study advice','Course experience','Teacher advice','Poll']:communityTab==='Resources'?['All types',...RESOURCE_TYPES]:['All types'];\n const actionHtml=communityTab==='Discussions'?'<div class=\"row\">'+btn('+ New poll','newPoll','btn',communitySubject)+((data.user?.canPublishTeacherAdvice)?btn('+ Teacher advice','newTeacherAdvice','btn',communitySubject):'')+btn('+ New post','newPost','primary',communitySubject)+'</div>':communityTab==='Resources'?btn('+ Share resource','newResource','primary',communitySubject):'';\n return '<div class=\"community-masthead\"><div class=\"masthead-kicker\">Commerce community</div>'+header('Community','Explore discussions, anonymous polls and learning resources.',actionHtml)+'</div>'+\n '<div class=\"tabs horizontal\">'+communityTabs.map(t=>btn(t,'communityTab',communityTab===t?'active':'',t)).join('')+'</div>'+\n '<div class=\"community-filter-panel\"><div class=\"toolbar\"><input class=\"control grow\" id=\"communitySearch\" aria-label=\"Search community\" placeholder=\"'+esc('Search '+(communityTab==='For you'?'community':communityTab.toLowerCase())+' by topic or subject')+'\" value=\"'+esc(communityQuery)+'\">'+\n (communityTab==='Discussions'?'<label class=\"community-sort\"><span>Questions</span><select class=\"control\" id=\"questionStatus\">'+['All','Unanswered','Answered'].map(v=>'<option '+(questionStatus===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>':'')+\n '</div>'+(['Discussions','Resources'].includes(communityTab)?communityCourseFilters():'')+\n (communityTab==='Discussions'||communityTab==='Resources'?'<div class=\"community-type-field\"><span class=\"filter-label\">Type</span><div class=\"filterbar community-type-options\">'+types.map(t=>btn(t,'communityType',communityType===t?'selected':'',t).replace('type=\"button\"','type=\"button\" aria-pressed=\"'+(communityType===t)+'\"')).join('')+'</div></div>':'')+\n (communityTab==='Discussions'?'<label class=\"community-sort\"><span>Questions</span><select class=\"control\" id=\"questionStatus\">'+['All','Unanswered','Answered'].map(v=>'<option '+(questionStatus===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>':'')+\n '</div>'+(['Discussions','Resources'].includes(communityTab)?'<div class=\"community-results-head\"><span class=\"eyebrow\">'+communityTab+'</span><label class=\"community-sort\"><span>Sort</span><select class=\"control\" id=\"communitySort\" aria-label=\"Sort results\">'+(communityTab==='Discussions'?['Newest','Oldest','Most replies','Most liked']:['Newest','Oldest','Most helpful']).map(s=>'<option value=\"'+s+'\" '+(communitySort===s?'selected':'')+'>'+s+'</option>').join('')+'</select></label></div>':'')+\n '<div id=\"communityResults\">'+communityResults()+'</div>';\n}\nfunction communityResults(){\n if(communityScope==='My'&&!me().courses.length&&['Discussions','Resources'].includes(communityTab))return '<section class=\"panel\">'+empty('Add your courses to your profile to see matching content.')+btn('Open profile','navigate','btn','Profile')+'</section>';\n const q=communityQuery.trim().toLowerCase(),valid=new Set(commerceCourses().map(c=>c.code)),matches=x=>(valid.has(x.code)||(x.type==='Teacher advice'&&!x.code))&&(communityScope!=='My'||me().courses.includes(x.code)||(x.type==='Teacher advice'&&!x.code))&&(!communitySubject||x.code===communitySubject)&&[x.title,x.body,x.description,x.code,x.type,course(x.code).name].join(' ').toLowerCase().includes(q);\n let posts=data.posts.filter(p=>p.type!=='Study buddy'&&matches(p)&&(communityType==='All types'||communityTab!=='Discussions'||p.type===communityType));\n let resources=data.resources.filter(r=>matches(r)&&(communityType==='All types'||communityTab!=='Resources'||r.type===communityType));\n let polls=(data.polls||[]).filter(p=>matches({...p,type:'Poll'}));\n const byDate=(a,b)=>(communitySort==='Oldest'?1:-1)*a.created.localeCompare(b.created);\n posts.sort((a,b)=>communityTab==='Discussions'&&communitySort==='Most replies'?(b.replies.length-a.replies.length||byDate(a,b)):byDate(a,b));resources.sort((a,b)=>communitySort==='Most helpful'?((b.reaction?.count||0)-(a.reaction?.count||0)||byDate(a,b)):byDate(a,b));\n if(communityTab==='Discussions'){\n  const entries=[...posts.map(p=>({item:p,poll:false})),...polls.map(p=>({item:p,poll:true}))]\n   .filter(x=>(communityType==='All types'||(x.poll?'Poll':x.item.type)===communityType)&&(questionStatus==='All'||(!x.poll&&x.item.type==='Question'&&(questionStatus==='Answered'?!!x.item.acceptedReplyId:!x.item.acceptedReplyId))));\n  entries.sort((a,b)=>communitySort==='Most liked'?((b.item.reaction?.count||0)-(a.item.reaction?.count||0)||byDate(a.item,b.item)):communitySort==='Most replies'?((b.item.replies?.length||0)-(a.item.replies?.length||0)||byDate(a.item,b.item)):byDate(a.item,b.item));\n  return '<section class=\"community-story-list\">'+(entries.map(x=>x.poll?communityPollStory(x.item):communityPostStory(x.item)).join('')||empty('No discussions match.'))+'</section>';\n }\n if(communityTab==='Resources')return '<div class=\"community-resource-grid\">'+(resources.map(r=>communityResourceStory(r)).join('')||empty('No resources match.'))+'</div>';\n const activity=[...posts.map(p=>({kind:'post',item:p,code:p.code,created:p.created})),...resources.map(r=>({kind:'resource',item:r,code:r.code,created:r.created})),...polls.map(p=>({kind:'poll',item:p,code:p.code,created:p.created}))];\n activity.sort((a,b)=>rankCode(a.code)-rankCode(b.code)||b.created.localeCompare(a.created));\n return '<section class=\"community-recommended\"><h2>Recommended activity</h2>'+([0,1,2].map(rank=>{let items=activity.filter(a=>rankCode(a.code)===rank);return items.length?'<div class=\"recommended-group\"><div class=\"eyebrow\">'+['Your courses','Your discipline','Explore commerce'][rank]+'</div>'+items.map(a=>a.kind==='post'?communityPostStory(a.item):a.kind==='poll'?communityPollStory(a.item):communityResourceStory(a.item)).join('')+'</div>':''}).join('')||empty('No matching activity.'))+'</section>';\n}\nfunction adminPage(){\n if(!data.user?.isAdmin)return empty('Administrator access required.');\n const tabs=['Subjects','Teachers','Reports','Opportunities','Feedback'];let content='';\n if(adminTab==='Subjects')content='<section class=\"panel\"><div class=\"panelhead\"><h2>Subject information</h2>'+btn('Edit information','editSubject','primary')+'</div>'+\n (commerceCourses().map(c=>'<div class=\"item between\"><div><b>'+esc(c.code)+' · '+esc(c.name)+'</b><div class=\"meta\">'+esc(data.subjectInfo?.[c.code]?.term||'No curated information')+'</div></div>'+btn('Edit','editSubject','btn',c.code)+'</div>').join(''))+'</section>';\n if(adminTab==='Teachers')content='<section class=\"panel\"><div class=\"panelhead\"><h2>Teacher access</h2>'+btn('+ Grant access','grantTeacher','primary')+'</div><p class=\"muted\">Verify the teacher’s identity before granting access to their registered account.</p>'+\n ((data.teacherAccounts||[]).map(t=>'<div class=\"item between\"><b>'+esc(t.name)+'</b>'+btn('Revoke','revokeTeacher','subtle danger',t.id)+'</div>').join('')||empty('No teacher accounts yet.'))+'</section>';\n if(adminTab==='Reports')content=moderationPage();\n if(adminTab==='Reports'&&(data.suspendedContacts||[]).length)content+='<section class=\"panel\"><h2>Restricted contacts</h2>'+data.suspendedContacts.map(x=>'<div class=\"item between\"><b data-i18n-skip>'+esc(x.name)+'</b>'+btn('Restore contact','restoreContact','btn',x.id)+'</div>').join('')+'</section>';\n if(adminTab==='Opportunities')content=opportunityAdmin();\n if(adminTab==='Feedback')content='<section class=\"panel\"><h2>Feedback inbox</h2><p class=\"muted\">Only administrators can view these submissions.</p>'+((data.feedback||[]).slice().reverse().map(x=>'<article class=\"item\"><div class=\"between\"><b>'+esc(x.category)+'</b>'+badge(x.status)+'</div><p class=\"prose\" data-i18n-skip>'+esc(x.message)+'</p><p class=\"meta\" data-i18n-skip>'+esc(x.author||'Anonymous')+(x.email?' · '+esc(x.email):'')+' · '+esc(x.page)+' · '+esc(x.created.slice(0,16).replace('T',' '))+'</p>'+btn(x.status==='New'?'Mark resolved':'Mark as new','feedbackStatus','btn',x.id+'|'+(x.status==='New'?'Resolved':'New'))+'</article>').join('')||empty('No feedback yet.'))+'</section>';\n return header('Administration','Manage MelbSync content and community settings.')+'<div class=\"tabs horizontal\">'+tabs.map(t=>btn(t,'adminTab',adminTab===t?'active':'',t)).join('')+'</div>'+content;\n}\nlet reportFilter='Pending';\nfunction moderationPage(){\n const reports=data.moderation||[],filtered=reports.filter(r=>reportFilter==='All'||(reportFilter==='Resolved'?r.resolved:!r.resolved));\n return '<section class=\"panel\"><div class=\"panelhead\"><h2>Content reports</h2><span class=\"meta\">'+reports.filter(r=>!r.resolved).length+' pending</span></div>'+\n '<div class=\"tabs\">'+['Pending','Resolved','All'].map(t=>btn(t,'reportFilter',reportFilter===t?'active':'',t)).join('')+'</div>'+\n (filtered.map(r=>'<article class=\"item\"><div class=\"row\">'+badge(r.resolved?'Resolved':'Pending')+badge(r.targetKind||'Content')+(r.category?badge(r.category):'')+'</div><h3>'+esc(r.preview)+'</h3>'+\n '<p class=\"prose\">'+esc(r.reason)+'</p>'+(r.excerpt?'<p class=\"muted\">'+esc(r.excerpt)+'</p>':'')+\n '<div class=\"meta\">Reported '+esc(r.created.slice(0,10))+(r.resolvedAt?' · '+esc(r.decision||'Resolved')+' · '+esc(r.resolvedAt.slice(0,10))+(r.reviewer?' · '+esc(r.reviewer):''):'')+'</div><div class=\"row\">'+\n (!r.hidden&&r.targetKind==='post'?btn('Open discussion','postOpen','subtle',r.target):!r.hidden&&r.targetKind==='resource'?btn('Open resource','resourceOpen','subtle',r.target):'')+\n (!r.resolved?btn('Dismiss','resolveReport','btn',r.id)+btn(r.targetKind==='contact'?'Restrict contact':'Hide content','hideReport','btn danger',r.id):r.decision==='hidden'?btn('Restore content','restoreReportedContent','btn',r.id):'')+\n '</div></article>').join('')||empty('No reports for this filter.'))+'</section>';\n}\nlet searchCategory='All';\nfunction searchMatches(query){\n const q=query.trim().toLowerCase();\n const match=(...fields)=>q&&fields.join(' ').toLowerCase().includes(q);\n return {\n  Subjects:commerceCourses().filter(c=>match(c.code,c.name,c.discipline)),\n  Discussions:data.posts.filter(p=>match(p.title,p.body,p.code)),\n  Resources:data.resources.filter(r=>match(r.title,r.body,r.code)),\n  Polls:(data.polls||[]).filter(p=>match(p.title,p.code)),\n  Opportunities:(data.opportunities||[]).filter(o=>!o.archived&&match(o.title,o.organiser,o.area)),\n  Members:(data.profiles||[]).filter(u=>match(u.name,u.major,u.headline))\n };\n}\nfunction searchPage(){\n const groups=searchMatches(globalQuery),categories=['All',...Object.keys(groups)];\n const total=Object.values(groups).reduce((n,a)=>n+a.length,0);\n const row=(kind,x)=>kind==='Subjects'?btn(esc(x.code+' · '+x.name),'course','subtle',x.code):\n  kind==='Discussions'?postRow(x):kind==='Resources'?resourceRow(x):kind==='Polls'?pollRow(x):\n  kind==='Members'?btn(esc(x.name)+' · '+esc(x.major||'Commerce student'),'memberOpen','subtle',x.id):oppCard(x);\n return '<div class=\"search-page\"><div class=\"workspace-masthead\"><div class=\"masthead-kicker\">Workspace search</div>'+header('Search results','Results for “'+globalQuery+'”')+'</div>'+\n '<div class=\"tabs horizontal\">'+categories.map(c=>btn(c+(c==='All'?' · '+total:' · '+groups[c].length),'searchCategory',searchCategory===c?'active':'',c)).join('')+'</div>'+\n (total?Object.entries(groups).filter(([k,items])=>items.length&&(searchCategory==='All'||searchCategory===k)).map(([k,items])=>\n '<section class=\"panel search-group\"><div class=\"panelhead\"><h2>'+k+' · '+items.length+'</h2>'+\n (searchCategory==='All'&&items.length>5?btn('View all','searchCategory','subtle',k):'')+'</div>'+\n items.slice(0,searchCategory==='All'?5:100).map(x=>'<div class=\"search-result\">'+row(k,x)+'</div>').join('')+'</section>').join(''):empty('No matching results. Try a course code or a different keyword.'))+'</div>';\n}\nfunction searchSuggestions(q){\n const groups=searchMatches(q);\n return Object.entries(groups).filter(([,xs])=>xs.length).slice(0,4).map(([kind,xs])=>{\n  const x=xs[0],label=x.name||x.title||'';\n  return '<button type=\"button\" class=\"search-suggestion\" data-act=\"searchSuggestion\" data-value=\"'+esc(kind+'|'+(x.id||x.code))+'\"><small>'+kind+'</small><span data-i18n-skip>'+esc(label)+'</span></button>';\n }).join('');\n}\ndocument.addEventListener('input',e=>{\n if(!e.target.closest('#globalSearch'))return;\n const menu=$('#searchSuggestions');if(!menu)return;\n menu.innerHTML=searchSuggestions(e.target.value);menu.hidden=!menu.innerHTML;\n});\ndocument.addEventListener('keydown',e=>{if(e.key==='Escape'){const menu=$('#searchSuggestions');if(menu)menu.hidden=true}});\ndocument.addEventListener('click',e=>{\n const el=e.target.closest('[data-act]'),menu=$('#searchSuggestions');\n if(el?.dataset.act==='searchCategory'){searchCategory=el.dataset.value;render()}\n if(el?.dataset.act==='searchSuggestion'){\n  const [kind,id]=el.dataset.value.split('|');globalQuery=$('#globalSearch input').value.trim();\n  if(kind==='Subjects')go('Commerce Hub',id);\n  else if(kind==='Discussions')go('Discussions',id);\n  else if(kind==='Resources')go('Resources',id);\n  else if(kind==='Polls')go('Community','poll:'+id);\n  else if(kind==='Members')go('Member',id);\n  else if(kind==='Opportunities')opportunityModal(id);\n }\n if(menu&&!e.target.closest('.global-search-wrap'))menu.hidden=true;\n});\ndocument.addEventListener('click',async e=>{\n const el=e.target.closest('[data-act]');if(!el)return;const a=el.dataset.act,v=el.dataset.value||'';\n try{\n if(a==='newTeacherAdvice'){\n  if(!requireUser())return;\n  formModal('Teacher advice','post','<input type=\"hidden\" name=\"type\" value=\"Teacher advice\">'+\n   select('Course (optional)','code',[['','General advice'],...courseOptions()],v)+field('Title','title',{max:120})+\n   area('Advice','body')+\n   '<p class=\"info\">Share general study or exam guidance. Choose a course only if the advice is specific to it.</p>','Publish advice');\n }\n else if(a==='grantTeacher')formModal('Grant teacher access','grantTeacher',field('Registered account email','email',{type:'email'})+'<p class=\"info\">Verify the teacher’s identity before granting access.</p>','Grant access');\n else if(a==='revokeTeacher'){if(!confirm('Revoke teacher access?'))return;await action('revokeTeacher',{id:v});render();toast('Teacher access updated')}\n else if(a==='hubDiscipline'){hubDiscipline=v;render()}\n else if(a==='hubLevel'){hubLevel=v;render()}\n else if(a==='communityTab'){openCommunity(v)}\n else if(a==='communityCourse'){const [tab,code]=v.split('|');openCommunity(tab,code)}\n else if(a==='communityType'){communityType=v;render()}\n else if(a==='adminTab'){adminTab=v;render()}\n else if(a==='editSubject')subjectEditor(v);\n else if(a==='restoreContact'){await action('restoreContact',{id:v});render();toast('Contact restored')}\n else if(a==='reportFilter'){reportFilter=v;render()}\n else if(a==='restoreReportedContent'){await action('restoreReportedContent',{id:v});render();toast('Content restored')}\n else if(a==='resolveReport'||a==='hideReport'){\n  if(a==='hideReport'&&!confirm(translateUI('Apply the moderation action?')))return;\n  await action('resolveReport',{id:v,hide:a==='hideReport'});render();toast('Report resolved');\n }\n }catch(err){toast(err.message)}\n});\ndocument.addEventListener('input',e=>{\n const el=e.target;\n if(el.id==='hubSearch'){hubQuery=el.value;$('#hubResults').innerHTML=hubResults();$('#hubCount').textContent=filteredHubCourses().length+' subjects'}\n if(el.id==='communitySearch'){communityQuery=el.value;$('#communityResults').innerHTML=communityResults()}\n});\ndocument.addEventListener('change',e=>{\n const el=e.target;\n if(el.id==='questionStatus'){questionStatus=el.value;$('#communityResults').innerHTML=communityResults()}\n if(el.id==='communitySort'){communitySort=el.value;$('#communityResults').innerHTML=communityResults()}\n if(el.id==='reviewSort'){reviewSort=el.value;render()}\n if(el.id==='reviewTerm'){reviewTerm=el.value;render()}\n if(el.id==='subjectInfoCode')fillSubjectEditor(el.value);\n});\ndocument.addEventListener('submit',async e=>{\n const f=e.target,kind=f.dataset.form;if(!['editGroup','editSubjectInfo'].includes(kind))return;\n e.preventDefault();const b=Object.fromEntries(new FormData(f).entries()),submit=f.querySelector('[type=submit]');if(submit)submit.disabled=true;\n try{\n  if(kind==='editGroup')b.archived=!!b.archived;\n  await action(kind,b);closeModal();render();toast('Changes saved');\n }catch(err){toast(err.message)}finally{if(submit)submit.disabled=false}\n});\nfunction savedItemsPanel(){\n const ps=data.posts.filter(p=>me().saved.includes(p.id)),rs=data.resources.filter(r=>me().saved.includes(r.id)),os=(data.opportunities||[]).filter(o=>me().saved.includes('opp:'+o.id));\n return '<section class=\"panel\" style=\"margin-top:18px\"><h2>Saved items</h2>'+((ps.map(postRow).join('')+rs.map(resourceRow).join('')+os.map(o=>'<div class=\"item\">'+btn(esc(o.title),'oppOpen','itemtitle',o.id)+'</div>').join(''))||empty('Save discussions, resources and opportunities to find them here.'))+'</section>';\n}\nfunction bilingual(en,zh){\n return '<span data-i18n-skip data-ui-bilingual data-en=\"'+esc(en)+'\" data-zh=\"'+esc(zh||en)+'\">'+esc(uiLanguage==='zh'?(zh||en):en)+'</span>';\n}\nfunction subjectInfoPanel(info){\n const local=x=>x?bilingual(x.en,x.zh):'—';\n const seasons={'semester-1':['Semester 1','第一学期'],'semester-2':['Semester 2','第二学期'],summer:['Summer','夏季'],winter:['Winter','冬季']};\n const kinds={participation:['Participation','课堂参与'],assignment:['Assignment','作业'],exam:['Exam','考试'],quiz:['Quiz','测验'],test:['Test','测试'],presentation:['Presentation','展示'],report:['Report','报告'],project:['Project','项目']};\n const timing=t=>{\n  if(!t)return '';\n  if(t.kind==='week'&&t.from)return ' · '+bilingual('Week '+t.from+(t.to?'–'+t.to:''),'第 '+t.from+(t.to?'–'+t.to:'')+' 周');\n  const names={teaching:['During teaching','教学期间'],exam:['Exam period','考试期间'],early:['Early in term','学期初'],mid:['Mid-term','学期中'],late:['Late in term','学期后期'],end:['End of term','学期末'],assessmentPeriod:['Assessment period','考核期间']};\n  if(t.kind==='other'&&t.text){\n   const other={'Due prior to departure':['Before departure','出发前'],'Due prior to departure and presented during the program':['Before departure; presented during program','出发前提交，项目期间展示'],'Following the teaching period':['After teaching','教学结束后'],'Week 14':['Week 14','第 14 周'],'Between Week 7 to Week 8':['Weeks 7–8','第 7–8 周'],'Between Week 11 to Week 12':['Weeks 11–12','第 11–12 周'],'In lectures throughout the semester':['During lectures','学期内讲座期间'],'In tutorials throughout the semester':['During tutorials','学期内辅导课期间'],'Week 6 or Week 7':['Week 6 or 7','第 6 或 7 周'],'End of the in-country period':['End of in-country period','境内项目结束时'],'Due end of Week 1 of subsequent semester':['Next semester, end of Week 1','下一学期第 1 周末'],'Due end of Week 2 of subsequent semester':['Next semester, end of Week 2','下一学期第 2 周末'],'Career inventories across the semester and final portfolio due Week 12':['Throughout semester; portfolio in Week 12','学期内完成职业测评，第 12 周提交作品集']};\n   return other[t.text]?' · '+bilingual(...other[t.text]):'';\n  }\n  return names[t.kind]?' · '+bilingual(...names[t.kind]):'';\n };\n const offering=info.offerings?.length?info.offerings.map(s=>seasons[s]?bilingual(...seasons[s]):esc(s)).join(' · '):bilingual('No 2027 offering listed in the reference; check the Handbook.','参考数据未列出 2027 开课安排，请查看 Handbook。');\n const components=info.components||[];\n return '<section class=\"panel\"><div class=\"eyebrow\">Subject overview · 2027</div><h2>Subject focus</h2><p class=\"prose\">'+bilingual(info.overview,info.overviewZh)+'</p>'+\n '<div class=\"item\"><b>Availability</b><p class=\"prose\">'+offering+'</p></div>'+\n (info.points?'<div class=\"item\"><b>Credit points</b><p>'+Number(info.points)+'</p></div>':'')+\n (info.requirements?'<div class=\"item\"><b>Prerequisites</b><p class=\"prose\">'+local(info.requirements)+'</p></div>':'')+\n (info.corequisites?'<div class=\"item\"><b>Corequisites</b><p class=\"prose\">'+local(info.corequisites)+'</p></div>':'')+\n (info.teaching?'<div class=\"item\"><b>Teaching information</b><p class=\"prose\">'+esc(info.teaching)+'</p></div>':info.weeklyContactHours?'<div class=\"item\"><b>Weekly contact hours</b><p>'+Number(info.weeklyContactHours)+'</p></div>':'')+\n '<div class=\"item\"><b>Assessment breakdown</b>'+\n (components.length?assessmentChart(components,kinds,timing):\n info.assessment?'<p class=\"prose\">'+esc(info.assessment)+'</p>':'<p class=\"muted\">No assessment breakdown listed for a 2027 offering.</p>')+\n (info.passFail?'<p class=\"meta\">Pass/fail subject</p>':'')+'</div>'+\n '<p class=\"info\">Focus summaries are editorial. Offering and assessment fields use an independent 2027 Handbook reference; confirm your offering in the official Handbook.</p>'+\n '<div class=\"row\">'+link('2027 University Handbook',info.source)+link('Independent reference',info.reference)+'</div>'+\n (info.referenceChecked?'<p class=\"meta\">Reference checked · '+esc(info.referenceChecked)+'</p>':'')+'</section>';\n}\nfunction subjectEditor(code=''){\n if(!data.user?.canEditSubjectInfo)return;\n code=code||commerceCourses()[0]?.code;const s=data.subjectInfo?.[code]||{};\n formModal('Curate subject information','editSubjectInfo','<label class=\"field\">Subject<select name=\"code\" id=\"subjectInfoCode\">'+commerceCourses().map(c=>'<option value=\"'+esc(c.code)+'\" '+(c.code===code?'selected':'')+'>'+esc(c.code+' · '+c.name)+'</option>').join('')+'</select></label>'+\n field('Study period and year','term',{value:s.term||'',placeholder:'Semester 1 2027',max:40})+\n '<label class=\"field\">Overview<textarea name=\"overview\" maxlength=\"3000\">'+esc(s.overview||'')+'</textarea></label>'+\n '<label class=\"field\">Chinese overview<textarea name=\"overviewZh\" maxlength=\"3000\">'+esc(s.overviewZh||'')+'</textarea></label>'+\n '<label class=\"field\">Teaching information<textarea name=\"teaching\" maxlength=\"500\">'+esc(s.teaching||'')+'</textarea></label>'+\n '<label class=\"field\">Assessment and weights<textarea name=\"assessment\" maxlength=\"2000\">'+esc(s.assessment||'')+'</textarea></label>'+\n field('Official source URL','source',{type:'url',value:s.source||''})+field('Source checked','checked',{type:'date',value:s.checked||todayISO()}),'Save subject information');\n}\nfunction fillSubjectEditor(code){\n const f=$('#subjectInfoCode')?.form,s=data.subjectInfo?.[code]||{};if(!f)return;\n for(const k of ['term','overview','overviewZh','teaching','assessment','source','checked'])f.elements[k].value=s[k]||'';\n}\n\n\n\nfunction editCommunityContent(value){\n const [kind,id]=value.split(':'),items=kind==='post'?data.posts:data.resources;\n const item=items.find(x=>x.id===id&&x.mine);if(!item)return;\n const types=kind==='post'?(item.type==='Teacher advice'||item.type==='Study buddy'?[item.type]:['Question','Study advice','Course experience']):RESOURCE_TYPES;\n formModal('Edit '+(kind==='post'?'discussion':'resource'),'editContent',\n '<input type=\"hidden\" name=\"kind\" value=\"'+esc(kind)+'\"><input type=\"hidden\" name=\"id\" value=\"'+esc(id)+'\">'+\n select('Type','type',types.map(t=>[t,t]),item.type)+field('Title','title',{value:item.title,max:120})+\n '<label class=\"field\">Content<textarea name=\"body\" maxlength=\"5000\" required>'+esc(item.body)+'</textarea></label>'+\n (kind==='resource'?field('Semester','term',{value:item.term,required:false,max:40}):'')+\n (kind==='resource'?field('Source / author','source',{value:item.source,required:false,max:250})+field('Public link','url',{type:'url',value:item.url,required:false}):''),'Save changes');\n}\ndocument.addEventListener('click',e=>{\n const el=e.target.closest('[data-act=\"editContent\"]');if(el)editCommunityContent(el.dataset.value);\n});\n\n\nfunction assessmentChart(components,kinds,timing){\n const palette=['#245bb0','#16867a','#8056b3','#cf7330','#b44768','#537b9d'];\n const colorAt=i=>palette[i]||'hsl('+((i*137.508)%360).toFixed(1)+' 56% 43%)';\n const weights=components.map(a=>a.weight===null||a.weight===undefined||a.weight===''?NaN:Number(a.weight));\n const total=weights.reduce((s,w)=>s+(Number.isFinite(w)&&w>0?w:0),0);\n let offset=0;\n const segments=weights.map((w,i)=>{\n  if(!Number.isFinite(w)||w<=0||!total)return '';\n  const share=w/total*100,at=offset;offset+=share;\n  return '<circle cx=\"100\" cy=\"100\" r=\"78\" pathLength=\"100\" fill=\"none\" stroke=\"'+colorAt(i)+'\" stroke-width=\"34\" stroke-dasharray=\"'+share+' '+(100-share)+'\" stroke-dashoffset=\"'+(-at)+'\" transform=\"rotate(-90 100 100)\" data-assessment-index=\"'+i+'\"></circle>';\n }).join('');\n const rows=components.map((a,i)=>{\n  const label=bilingual(...(kinds[a.kind]||[a.kind||'Assessment',a.kind||'考核']))+\n   (a.group?' · '+bilingual('Group','小组'):'')+(a.hurdle?' · '+bilingual('Hurdle','必过要求'):'');\n  const when=timing(a.timing);\n  return '<button type=\"button\" class=\"assessment-legend-row\" data-assessment-index=\"'+i+'\" aria-pressed=\"false\">'+\n   '<span class=\"assessment-dot\" style=\"background:'+colorAt(i)+'\"></span><span class=\"assessment-legend-copy\"><span class=\"assessment-name\">'+label+'</span><span class=\"assessment-meta\">'+when.replace(/^ · /,'')+'</span></span><strong>'+(Number.isFinite(weights[i])?weights[i]+'%':'—')+'</strong></button>';\n }).join('');\n return '<div class=\"assessment-visual\" data-selected=\"\"><div class=\"assessment-layout\">'+\n (total?'<div class=\"assessment-donut\"><svg viewBox=\"0 0 200 200\" aria-hidden=\"true\">'+segments+'</svg><div class=\"assessment-center\">'+\n '<div class=\"assessment-center-default\"><strong>'+components.length+'</strong><span>'+bilingual('Assessments','项考核')+'</span></div>'+\n '<div class=\"assessment-center-detail\" hidden><strong></strong><span></span><small></small></div></div></div>':'')+\n '<div class=\"assessment-legend\">'+rows+'</div></div>'+\n (Math.abs(total-100)>0.01?'<p class=\"assessment-warning\">'+bilingual('Listed weights do not total 100%. The chart shows their relative proportions.','所列权重合计不为 100%，图中显示相对比例。')+'</p>':'')+'</div>';\n}\nfunction showAssessmentSelection(chart,index){\n const def=chart.querySelector('.assessment-center-default'),detail=chart.querySelector('.assessment-center-detail');\n const row=index===''?null:chart.querySelector('button[data-assessment-index=\"'+index+'\"]');\n if(def&&detail){\n  def.hidden=!!row;detail.hidden=!row;\n  if(row){\n   detail.querySelector('strong').textContent=row.querySelector('strong').textContent;\n   detail.querySelector('span').textContent=row.querySelector('.assessment-name').textContent;\n   detail.querySelector('small').textContent=row.querySelector('.assessment-meta').textContent;\n  }\n }\n chart.querySelectorAll('[data-assessment-index]').forEach(el=>el.classList.toggle('assessment-active',el.dataset.assessmentIndex===index));\n}\ndocument.addEventListener('pointerover',e=>{\n const item=e.target.closest?.('[data-assessment-index]'),chart=item?.closest('.assessment-visual');\n if(chart&&e.pointerType!=='touch')showAssessmentSelection(chart,item.dataset.assessmentIndex);\n});\ndocument.addEventListener('pointerout',e=>{\n const item=e.target.closest?.('[data-assessment-index]'),chart=item?.closest('.assessment-visual');\n if(chart&&e.pointerType!=='touch'&&!item.contains(e.relatedTarget))showAssessmentSelection(chart,chart.dataset.selected||'');\n});\ndocument.addEventListener('focusin',e=>{\n const item=e.target.closest?.('button[data-assessment-index]'),chart=item?.closest('.assessment-visual');\n if(chart)showAssessmentSelection(chart,item.dataset.assessmentIndex);\n});\ndocument.addEventListener('focusout',e=>{\n const item=e.target.closest?.('button[data-assessment-index]'),chart=item?.closest('.assessment-visual');\n if(chart)showAssessmentSelection(chart,chart.dataset.selected||'');\n});\ndocument.addEventListener('click',e=>{\n const item=e.target.closest?.('[data-assessment-index]'),chart=item?.closest('.assessment-visual');\n if(!chart)return;\n const index=item.dataset.assessmentIndex;\n chart.dataset.selected=chart.dataset.selected===index?'':index;\n chart.querySelectorAll('button[data-assessment-index]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.assessmentIndex===chart.dataset.selected)));\n showAssessmentSelection(chart,chart.dataset.selected);\n});\n"},"profile.js":{"type":"text/javascript; charset=utf-8","body":"// Profile pages use the same content and privacy settings as the community.\nlet profileTab='Overview',activityFilter='All',savedFilter='All',settingsSection='Account';\nconst initials=name=>(name||'Guest').trim().split(/\\s+/).slice(0,2).map(x=>x[0]?.toUpperCase()||'').join('');\nfunction profileBanner(u,own){\n const cover=/^data:image\\/(png|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(u.cover||'')?u.cover:'';\n if(cover)return '<div class=\"profile-banner\"><img class=\"cover-image\" src=\"'+esc(cover)+'\" alt=\"\"></div>';\n\n return '<div class=\"profile-banner\" aria-hidden=\"true\"><svg viewBox=\"0 0 1000 160\" preserveAspectRatio=\"xMidYMid slice\"><defs><pattern id=\"profileGrid\" width=\"32\" height=\"32\" patternUnits=\"userSpaceOnUse\"><path d=\"M32 0H0V32\" fill=\"none\" stroke=\"#b9d3f1\" stroke-opacity=\".18\"/></pattern></defs><rect width=\"1000\" height=\"160\" fill=\"url(#profileGrid)\"/><g fill=\"none\" stroke=\"#c1daf5\" stroke-opacity=\".37\" stroke-width=\"1.4\"><path d=\"M535 160L675 20l140 140M580 160L720 20l140 140M625 160L765 20l140 140M670 160L810 20l140 140M715 160L855 20l140 140M760 160L900 20l140 140\"/><path d=\"M600 95h340M620 75h300M645 50h250M680 25h180\"/></g></svg></div>';\n}\nfunction avatarMark(u,cls='avatar'){\n const avatar=/^data:image\\/(png|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(u.avatar||'')?u.avatar:'';\n return '<span class=\"'+cls+'\">'+(avatar?'<img src=\"'+esc(avatar)+'\" alt=\"\">':esc(initials(u.name)))+'</span>';\n}\nfunction profileHero(u,own){\n return '<section class=\"profile-hero\">'+profileBanner(u,own)+'<div class=\"profile-intro\">'+(own&&data.user?'<button class=\"avatar-edit-trigger\" data-act=\"changeAvatar\" aria-label=\"Change profile photo\">'+avatarMark(u,'profile-monogram')+'</button>':avatarMark(u,'profile-monogram'))+\n (own?'<div class=\"profile-intro-actions\">'+btn('Change cover','editCover','btn')+btn('Edit introduction','editIntroDialog','btn')+'</div>':\n  u.contactHandle?'<div class=\"profile-intro-actions\">'+btn('Message','contactOpen','primary',u.contactHandle)+'</div>':\n  !data.user?'<div class=\"profile-intro-actions\">'+btn('Sign in','auth','btn')+'</div>':'')+'</div><div class=\"profile-identity\"><h1 data-i18n-skip>'+esc(u.name||'Student')+'</h1>'+\n '<p class=\"profile-headline\" data-i18n-skip>'+esc(u.headline||[u.degree,u.major].filter(Boolean).join(' · ')||'Commerce student')+'</p>'+\n '<p class=\"profile-location\">'+ico('Pin')+' The University of Melbourne'+(u.year?' · Year '+esc(u.year):'')+'</p>'+\n (own&&!data.user?'<p class=\"meta\">Guest workspace · '+btn('Sign in or create account','auth','subtle')+'</p>':'')+'</div></section>';\n}\nlet coverDialogValue='',coverDialogRead=Promise.resolve(),coverDialogGeneration=0;\nfunction openCoverDialog(){\n coverDialogValue=me().cover||'';coverDialogRead=Promise.resolve();coverDialogGeneration++;\n modal('Change cover','<form id=\"coverDialogForm\"><p class=\"muted\">Choose an image for your profile banner.</p>'+\n '<div id=\"dialogCoverPreview\">'+(coverDialogValue?'<img class=\"cover-preview\" alt=\"Cover preview\" src=\"'+esc(coverDialogValue)+'\">':'<div class=\"dialog-cover-default\"></div>')+'</div>'+\n '<label class=\"field\">Upload PNG or JPEG, up to 512 KB<input id=\"dialogCoverFile\" type=\"file\" accept=\"image/png,image/jpeg\"></label>'+\n btn('Restore default cover','defaultCoverDialog','subtle')+'<div class=\"actions\">'+btn('Cancel','close','btn')+'<button class=\"primary\" type=\"submit\">Save cover</button></div></form>');\n}\nfunction openIntroDialog(){\n const u=me();\n modal('Edit introduction','<form id=\"introDialogForm\">'+field('Display name','name',{value:u.name,max:60})+\n field('Headline','headline',{value:u.headline,max:120,required:false,placeholder:'Commerce student · Finance'})+\n '<div class=\"actions\">'+btn('Cancel','close','btn')+'<button class=\"primary\" type=\"submit\">Save changes</button></div></form>');\n}\ndocument.addEventListener('change',e=>{\n if(e.target.id!=='dialogCoverFile'||!e.target.files?.[0])return;\n const file=e.target.files[0],generation=++coverDialogGeneration;\n coverDialogRead=new Promise((resolve,reject)=>{\n  if(!['image/png','image/jpeg'].includes(file.type)||file.size>524288){reject(Error('Choose a PNG or JPEG under 512 KB'));return}\n  const reader=new FileReader();reader.onload=()=>{if(generation===coverDialogGeneration){\n   coverDialogValue=String(reader.result);const preview=$('#dialogCoverPreview');\n   if(preview)preview.innerHTML='<img class=\"cover-preview\" alt=\"Cover preview\" src=\"'+esc(coverDialogValue)+'\">';\n  }resolve()};reader.onerror=()=>reject(Error('Could not read image'));reader.readAsDataURL(file);\n });\n coverDialogRead.catch(err=>{e.target.value='';toast(err.message)});\n});\ndocument.addEventListener('submit',async e=>{\n const f=e.target;if(!['coverDialogForm','introDialogForm'].includes(f.id))return;\n e.preventDefault();const submit=f.querySelector('[type=submit]');submit.disabled=true;\n try{\n  if(f.id==='coverDialogForm'){await coverDialogRead;await saveProfilePart({cover:coverDialogValue})}\n  else{const fd=new FormData(f);await saveProfilePart({name:fd.get('name'),headline:fd.get('headline')})}\n  closeModal();render();toast('Profile updated');\n }catch(err){toast(err.message)}finally{submit.disabled=false}\n});\nfunction profileActivity(uid){\n if(!uid)return {posts:[],resources:[],reviews:[]};\n return {posts:data.posts.filter(x=>x.authorId===uid||(uid===data.user?.id&&x.mine)),resources:data.resources.filter(x=>x.authorId===uid||(uid===data.user?.id&&x.mine)),reviews:data.reviews.filter(x=>x.authorId===uid||(uid===data.user?.id&&x.mine))};\n}\nfunction activityRows(a,filter='All'){\n const items=[\n  ...a.posts.map(x=>({kind:'Discussion',date:x.created,html:()=>postRow(x)})),\n  ...a.resources.map(x=>({kind:'Resource',date:x.created,html:()=>resourceRow(x)})),\n  ...a.reviews.map(x=>({kind:'Review',date:x.created,html:()=>'<div class=\"item\">'+badge('Review')+' <b>'+esc(x.code)+'</b><p class=\"meta\">'+esc(x.term)+' · '+x.rating+'/5</p><p class=\"prose\">'+esc(x.body)+'</p>'+btn('Course details','course','subtle',x.code)+'</div>'}))\n ].filter(x=>filter==='All'||x.kind===filter).sort((x,y)=>bDate(y.date).localeCompare(bDate(x.date)));\n return items.map(x=>x.html()).join('')||empty('No published activity yet.');\n}\nconst bDate=x=>x||'';\nfunction contributionPanel(stats){\n if(!stats)return '';\n return '<section class=\"panel contribution-panel\"><h2>Community contributions</h2><div class=\"contribution-grid\">'+\n [['Discussions',stats.discussions],['Answers',stats.answers],['Accepted answers',stats.accepted],['Shared resources',stats.resources],['Helpful reactions',stats.helpful]].map(([label,n])=>'<div><b>'+Number(n||0)+'</b><small>'+label+'</small></div>').join('')+\n '</div><p class=\"meta\">Public contributions only.</p></section>';\n}\nfunction profileOverview(u,a){\n const section=(part,title,content)=>'<section class=\"panel profile-section\" id=\"profile-'+part+'\"><div class=\"panelhead\"><h2>'+title+'</h2>'+\n  (profileEditing===part?'':btn('Edit','editProfilePart','subtle',part))+'</div>'+(profileEditing===part?profileEditor(part):content)+'</section>';\n const careers=(u.interests||[]).map(x=>'<span class=\"badge\" '+(careerDirections.includes(x)?'':'data-i18n-skip')+'>'+esc(x)+'</span>').join('');\n const visibility=(key,checked)=>data.user?'<label class=\"check profile-share-option\"><input type=\"checkbox\" data-profile-share=\"'+key+'\" '+(checked?'checked':'')+'> Show on my member profile</label>':'';\n return '<div class=\"profile-columns\"><div class=\"list\">'+\n section('About','About',u.bio?'<p class=\"prose\">'+esc(u.bio)+'</p>':'<p class=\"muted\">Add a short introduction to share your study interests.</p>')+\n contributionPanel(u.contributions)+\n section('Careers','Career interests',(careers?'<div class=\"profile-tags\">'+careers+'</div>':'<p class=\"muted\">Add career interests to help personalise opportunities.</p>')+\n  visibility('shareCareerInterests',u.shareCareerInterests))+\n '<section class=\"panel\"><div class=\"panelhead\"><h2>Recent contributions</h2>'+btn('View activity →','profileTab','subtle','Activity')+'</div>'+activityRows(a)+'</section></div>'+\n '<div class=\"list\">'+section('Study','Study profile',\n [['Degree',u.degree],['Major',u.major],...(u.secondMajor?[['Second major',u.secondMajor]]:[]),['Year level',u.year]].map(([label,value])=>'<div class=\"profile-stat\"><b data-i18n-skip>'+esc(value||'Not set')+'</b><span>'+label+'</span></div>').join(''))+\n section('Courses','My courses',((u.courses||[]).length?'<div class=\"profile-tags\">'+u.courses.map(c=>btn(esc(c),'course','course-chip',c)).join('')+'</div>':'<p class=\"muted\">No courses added yet.</p>')+\n  visibility('shareCourses',u.shareCourses))+\n '</div></div>';\n}\ndocument.addEventListener('change',async e=>{\n const key=e.target.dataset.profileShare;if(!['shareCareerInterests','shareCourses'].includes(key))return;\n const checkbox=e.target,value=checkbox.checked,controls=[...document.querySelectorAll('[data-profile-share]')];controls.forEach(c=>c.disabled=true);\n try{await saveProfilePart({[key]:value});render();toast('Profile visibility saved')}\n catch(err){checkbox.checked=!value;toast(err.message)}\n finally{controls.forEach(c=>c.disabled=false)}\n});\nfunction profileSaved(){\n const ps=data.posts.filter(p=>me().saved.includes(p.id)),rs=data.resources.filter(r=>me().saved.includes(r.id)),os=(data.opportunities||[]).filter(o=>me().saved.includes('opp:'+o.id));\n const groups=[['Discussions',ps.map(postRow).join('')],['Resources',rs.map(resourceRow).join('')],['Opportunities',os.map(o=>'<div class=\"item\">'+btn(esc(o.title),'oppOpen','itemtitle',o.id)+'</div>').join('')]];\n return '<div class=\"tabs horizontal\">'+['All',...groups.map(g=>g[0])].map(t=>btn(t,'savedFilter',savedFilter===t?'active':'',t)).join('')+'</div>'+\n (groups.filter(([t,html])=>(savedFilter==='All'||savedFilter===t)&&html).map(([t,html])=>'<section class=\"panel\" style=\"margin-bottom:14px\"><h2>'+t+'</h2>'+html+'</section>').join('')||empty('No saved items in this category.'));\n}\nlet editingCourses=new Set(),editingAvatar='';\nfunction profilePayload(patch={}){\n const u=me();return {name:u.name,headline:u.headline||'',bio:u.bio||'',degree:u.degree||'',major:u.major||'',year:u.year||'',\n  secondMajor:u.secondMajor||'',courses:[...(u.courses||[])],interests:[...(u.interests||[])],shareProfile:!!u.shareProfile,shareCareerInterests:!!u.shareCareerInterests,shareCourses:!!u.shareCourses,avatar:u.avatar||'',cover:u.cover||'',...patch};\n}\nasync function saveProfilePart(patch){await updatePersonal('profile',profilePayload(patch))}\nfunction editCourseResults(query=''){\n const q=query.trim().toLowerCase(),courses=commerceCourses(),areas=[...new Set(courses.map(c=>c.discipline||'Other'))].sort();\n return areas.map(area=>{\n  const list=courses.filter(c=>(c.discipline||'Other')===area&&[c.code,c.name,area].join(' ').toLowerCase().includes(q)).sort((a,b)=>a.code.localeCompare(b.code));\n  return list.length?'<details class=\"picker-area\" '+(q?'open':'')+'><summary>'+esc(area)+' · '+list.length+'</summary>'+\n   list.map(c=>'<label class=\"check\"><input type=\"checkbox\" data-edit-course=\"'+esc(c.code)+'\" '+(editingCourses.has(c.code)?'checked':'')+'> '+esc(c.code+' · '+c.name)+'</label>').join('')+'</details>':'';\n }).join('')||empty('No matching courses.');\n}\nfunction selectedCourseTags(){\n return [...editingCourses].map(c=>btn(esc(c)+' ×','removeEditCourse','course-chip',c)).join('')||'<span class=\"muted\">No courses selected</span>';\n}\nlet profileEditing='',profileDrafts={},editingCustomCareers=[],profileOwner='';\nfunction ensureProfileOwner(){\n const owner=data.user?.id||'guest';if(owner===profileOwner)return;\n profileOwner=owner;profileEditing='';profileDrafts={};editingCustomCareers=[];editingCourses=new Set();avatarGeneration++;avatarRead=Promise.resolve();\n}\nfunction profileChoices(label,name,values,value){\n const choices=[['','Not specified'],...values.map(x=>[x,x])];\n if(value&&!choices.some(([v])=>v===value))choices.push([value,value]);\n return select(label,name,choices,value||'');\n}\nfunction customCareerRows(){\n return editingCustomCareers.map((x,i)=>'<div class=\"custom-career\"><span data-i18n-skip>'+esc(x)+'</span>'+btn('Remove','removeCustomCareer','subtle',String(i))+'</div>').join('');\n}\nfunction profileEditor(part){\n const u=profileDrafts[part]||me();let body='';\n if(part==='Identity'){\n  body=field('Display name','name',{value:u.name,max:60})+field('Headline','headline',{value:u.headline,required:false,max:120,placeholder:'Commerce student · Finance'})+\n   '<label class=\"field\">Profile photo (PNG or JPEG, up to 256 KB)<input type=\"file\" id=\"profileAvatarFile\" accept=\"image/png,image/jpeg\"></label>'+\n   '<label class=\"check\"><input type=\"checkbox\" id=\"shareCommunityAvatar\" '+(u.shareCommunityAvatar?'checked':'')+'> Show photo on named community contributions</label>'+'<div id=\"avatarPreview\">'+avatarMark(u)+'</div>'+btn('Remove photo','removeAvatar','subtle')+\n   '<label class=\"field\">Cover image (PNG or JPEG, up to 512 KB)<input type=\"file\" id=\"profileCoverFile\" accept=\"image/png,image/jpeg\"></label>'+\n   '<div id=\"coverPreview\">'+(u.cover?'<img class=\"cover-preview\" src=\"'+esc(u.cover)+'\" alt=\"Cover preview\">':'')+'</div>'+btn('Restore default cover','removeCover','subtle');\n }else if(part==='About'){\n  body='<label class=\"field\">About<textarea name=\"bio\" rows=\"6\" maxlength=\"2000\" placeholder=\"Introduce your interests, experience and goals.\">'+esc(u.bio||'')+'</textarea></label>';\n }else if(part==='Study'){\n  body='<div class=\"profile-form-grid\">'+profileChoices('Degree','degree',studyDegrees,u.degree)+\n   profileChoices('Year level','year',studyYears,u.year)+profileChoices('Major','major',studyMajors,u.major)+\n   profileChoices('Second major (optional)','secondMajor',studyMajors,u.secondMajor)+'</div>';\n }else if(part==='Careers'){\n  body='<fieldset class=\"profile-fieldset\"><legend>Career directions</legend><div class=\"profile-checkgrid\">'+careerDirections.map(x=>\n   '<label class=\"check\"><input type=\"checkbox\" name=\"careers\" value=\"'+esc(x)+'\" '+((u.interests||[]).includes(x)?'checked':'')+'> '+esc(x)+'</label>').join('')+'</div></fieldset>'+\n   '<div class=\"field\"><label for=\"customCareerInput\">Custom career direction</label><div class=\"custom-career-input\"><input id=\"customCareerInput\" maxlength=\"40\" placeholder=\"Enter a career direction\">'+btn('Add','addCustomCareer','btn')+'</div></div>'+\n   '<div id=\"customCareerItems\">'+customCareerRows()+'</div>';\n }else if(part==='Courses'){\n  body='<label class=\"field\">Search courses<input id=\"editCourseSearch\" type=\"search\" placeholder=\"Code, name or subject area\"></label>'+\n   '<div class=\"eyebrow\">Selected courses</div><div class=\"profile-tags\" id=\"selectedCourseTags\">'+selectedCourseTags()+'</div>'+\n   '<div class=\"picker-results\" id=\"editCourseResults\">'+editCourseResults()+'</div>';\n }\n return '<form data-inline-profile=\"'+esc(part)+'\" class=\"profile-inline-form\">'+body+\n  '<div class=\"actions\">'+btn('Cancel','cancelProfileEdit','btn')+'<button type=\"submit\" class=\"primary\">Save changes</button></div></form>';\n}\nfunction captureProfileDraft(){\n if(!profileEditing)return;\n const f=$('[data-inline-profile]');if(!f)return;\n const fd=new FormData(f),draft={...(profileDrafts[profileEditing]||me())};\n for(const key of ['name','headline','bio','degree','major','secondMajor','year'])if(fd.has(key))draft[key]=fd.get(key);\n if(profileEditing==='Identity')draft.avatar=editingAvatar;\n if(profileEditing==='Careers')draft.interests=[...fd.getAll('careers'),...editingCustomCareers];\n if(profileEditing==='Courses')draft.courses=[...editingCourses];\n profileDrafts[profileEditing]=draft;\n}\nfunction editProfilePart(part){\n captureProfileDraft();\n const u=profileDrafts[part]||{...me(),courses:[...(me().courses||[])],interests:[...(me().interests||[])]};\n profileDrafts[part]=u;profileEditing=part;profileTab='Overview';\n if(part==='Identity'){avatarGeneration++;avatarRead=Promise.resolve();editingAvatar=u.avatar||'';coverGeneration++;coverRead=Promise.resolve();editingCover=u.cover||''}\n if(part==='Courses')editingCourses=new Set(u.courses||[]);\n if(part==='Careers')editingCustomCareers=(u.interests||[]).filter(x=>!careerDirections.includes(x));\n render();\n const section=$('#profile-'+part);section?.scrollIntoView({behavior:'smooth',block:'nearest'});\n section?.querySelector('input,select,textarea')?.focus({preventScroll:true});\n}\nfunction personalProfilePage(){\n ensureProfileOwner();const u=me(),a=profileActivity(data.user?.id);\n return '<div class=\"profile-page\"><div class=\"workspace-masthead\"><div class=\"masthead-kicker\">Student workspace</div>'+header('Profile','Your study profile and contributions.')+'</div>'+profileHero(u,true)+\n '<div class=\"tabs horizontal profile-tabs\">'+['Overview','Activity','Saved items'].map(t=>btn(t,'profileTab',profileTab===t?'active':'',t)).join('')+'</div>'+\n (profileTab==='Saved items'?profileSaved():profileTab==='Activity'?\n '<section class=\"panel\"><h2>My contributions</h2><div class=\"filterbar horizontal\">'+['All','Discussion','Resource','Review'].map(t=>btn(t,'activityFilter',activityFilter===t?'selected':'',t)).join('')+'</div>'+activityRows(a,activityFilter)+'</section>':profileOverview(u,a))+'</div>';\n}\nfunction accountMenuContent(){\n return (data.user?'<div class=\"account-menu-head\"><b>'+esc(me().name)+'</b><small>'+esc(me().headline||me().major||'Commerce student')+'</small></div>':'<div class=\"account-menu-head\">Guest workspace</div>')+\n  btn('View profile','navigate','menu-item','Profile')+btn('Settings','navigate','menu-item','Settings')+\n  (data.user?btn('Sign out','logout','menu-item'):btn('Sign in / Create account','auth','menu-item'));\n}\nfunction settingsPage(){\n const u=me(),sections=['Account','Privacy','Notifications','Integrations','Language'];let body='';\n if(settingsSection==='Account')body='<section class=\"panel\"><h2>Account</h2>'+\n  (data.user?'<p class=\"meta\">Email</p><p>'+esc(u.email)+'</p><div class=\"actions\">'+btn('Change password','changePassword','btn')+btn('Sign out','logout','btn')+'</div>'+\n   '<div class=\"divider\"></div>'+(u.isAdmin?btn('Manage workspace','navigate','btn','Admin'):btn('Enable local administrator','claimAdmin','subtle')):\n   '<p class=\"muted\">Sign in to manage your account across devices.</p>'+btn('Sign in / Create account','auth','primary'))+'</section>';\n if(settingsSection==='Privacy')body='<section class=\"panel\"><h2>Profile visibility</h2><form data-settings-privacy>'+\n  '<p class=\"muted\">Members can open your profile from your named contributions. Anonymous contributions never link to your profile.</p>'+\n  '<label class=\"check\"><input type=\"checkbox\" name=\"shareProfile\" '+(u.shareProfile?'checked':'')+'> Show study details, bio and profile photos</label>'+\n  '<label class=\"check\"><input type=\"checkbox\" name=\"shareCareerInterests\" '+(u.shareCareerInterests?'checked':'')+'> Show career interests on my member profile</label>'+\n  '<label class=\"check\"><input type=\"checkbox\" name=\"shareCourses\" '+(u.shareCourses?'checked':'')+'> Show my courses on my member profile</label>'+\n  '<p class=\"muted\">Your display name remains visible on named contributions. Study details, bio and photos appear when enabled. Career interests are shared only if you choose to show them. Choose anonymous identity when publishing to hide your display name.</p>' +\n  '<div class=\"actions\"><button type=\"submit\" class=\"primary\">Save changes</button></div></form><p class=\"info\">Email, timetable and saved items remain private. University enrolment is not verified.</p></section>'+socialPrivacyPanel(u);\n if(settingsSection==='Notifications')body='<section class=\"panel\"><h2>Notifications</h2>'+\n  (data.user?'<form data-settings-notifications><label class=\"check\"><input type=\"checkbox\" name=\"replies\" '+(u.replyNotifications!==false?'checked':'')+'> Show reply notifications in Notifications</label><div class=\"actions\"><button type=\"submit\" class=\"primary\">Save changes</button></div></form>'+reminderControls():\n   '<p class=\"muted\">Sign in to manage notifications.</p>'+btn('Sign in','auth','btn'))+'</section>';\n if(settingsSection==='Language')body='<section class=\"panel\"><h2>Language</h2><p class=\"muted\">Choose the interface language for this browser.</p>'+languageSelect()+'</section>';\n if(settingsSection==='Integrations'){\n  const c=data.user?.calendar||{};\n  body='<section class=\"panel\"><h2>Canvas calendar</h2><p class=\"muted\">'+(c.connected?'Connected · Read-only calendar sync':'Connect your private Canvas iCal feed to import deadlines.')+'</p>'+\n   (c.error?'<p class=\"warn\">'+esc(c.error)+'</p>':'')+\n   '<div class=\"row\">'+(c.connected?btn('Sync now','canvasSync','btn')+btn('Replace link','canvasReplace','btn')+btn('Disconnect','canvasDisconnect','subtle danger'):btn('Connect Canvas','canvasConnect','primary'))+'</div></section>';\n }\n return header('Settings','Manage your account and preferences.')+'<div class=\"settings-layout\"><nav class=\"settings-nav\" aria-label=\"Settings sections\">'+\n  sections.map(t=>btn(t,'settingsSection',settingsSection===t?'active':'',t)).join('')+'</nav><div>'+body+'</div></div>';\n}\nlet avatarRead=Promise.resolve(),avatarGeneration=0,coverRead=Promise.resolve(),coverGeneration=0,editingCover='';\ndocument.addEventListener('input',e=>{\n if(e.target.id==='editCourseSearch')$('#editCourseResults').innerHTML=editCourseResults(e.target.value);\n});\ndocument.addEventListener('change',e=>{\n const el=e.target;\n if(el.dataset.editCourse){\n  if(el.checked)editingCourses.add(el.dataset.editCourse);else editingCourses.delete(el.dataset.editCourse);\n  $('#selectedCourseTags').innerHTML=selectedCourseTags();\n }\n if(el.id==='profileCoverFile'&&el.files?.[0]){\n  const file=el.files[0],generation=++coverGeneration;\n  coverRead=new Promise((resolve,reject)=>{\n   if(!['image/png','image/jpeg'].includes(file.type)||file.size>524288){reject(Error('Choose a PNG or JPEG under 512 KB'));return}\n   const reader=new FileReader();reader.onload=()=>{if(generation===coverGeneration){editingCover=String(reader.result);const preview=$('#coverPreview');if(preview)preview.innerHTML='<img class=\"cover-preview\" alt=\"Cover preview\" src=\"'+esc(editingCover)+'\">'}resolve()};\n   reader.onerror=()=>reject(Error('Could not read image'));reader.readAsDataURL(file);\n  });\n  coverRead.catch(err=>{el.value='';toast(err.message)});\n }\n if(el.id==='profileAvatarFile'&&el.files?.[0]){\n  const file=el.files[0],generation=++avatarGeneration;\n  avatarRead=new Promise((resolve,reject)=>{\n   if(!['image/png','image/jpeg'].includes(file.type)||file.size>262144){reject(Error('Choose a PNG or JPEG under 256 KB'));return}\n   const reader=new FileReader();reader.onload=()=>{if(generation===avatarGeneration){editingAvatar=String(reader.result);const share=$('#shareCommunityAvatar');if(share)share.checked=true;if(profileDrafts.Identity)profileDrafts.Identity.avatar=editingAvatar;const preview=$('#avatarPreview');if(preview)preview.innerHTML=avatarMark({name:me().name,avatar:editingAvatar})}resolve()};\n   reader.onerror=()=>reject(Error('Could not read image'));reader.readAsDataURL(file);\n  });\n  avatarRead.catch(err=>{el.value='';toast(err.message)});\n }\n});\nfunction addCustomCareer(){\n const input=$('#customCareerInput');if(!input)return;\n const value=input.value.trim();if(!value)return;\n const selected=[...document.querySelectorAll('[data-inline-profile] input[name=\"careers\"]:checked')].map(x=>x.value);\n if([...careerDirections,...editingCustomCareers].some(x=>x.toLowerCase()===value.toLowerCase())){\n  toast('Career direction already exists');return;\n }\n if(selected.length+editingCustomCareers.length>=12){toast('Choose up to 12 career directions');return}\n editingCustomCareers.push(value);input.value='';$('#customCareerItems').innerHTML=customCareerRows();\n}\ndocument.addEventListener('input',e=>{if(e.target.closest('[data-inline-profile]'))captureProfileDraft()});\ndocument.addEventListener('change',e=>{if(e.target.closest('[data-inline-profile]'))captureProfileDraft()});\ndocument.addEventListener('click',e=>{\n const el=e.target.closest('[data-act]'),a=el?.dataset.act,v=el?.dataset.value;\n if(a==='accountMenu'){\n  const menu=$('#account-menu');menu.hidden=!menu.hidden;el.setAttribute('aria-expanded',String(!menu.hidden));return;\n }\n if(!e.target.closest('.account-wrap')){const menu=$('#account-menu');if(menu)menu.hidden=true;$('.account-wrap .account')?.setAttribute('aria-expanded','false')}\n if(a==='editCover'){openCoverDialog();return}\n if(a==='editIntroDialog'){openIntroDialog();return}\n if(a==='defaultCoverDialog'){coverDialogValue='';coverDialogRead=Promise.resolve();coverDialogGeneration++;$('#dialogCoverPreview').innerHTML='<div class=\"dialog-cover-default\"></div>';$('#dialogCoverFile').value='';return}\n if(a==='editProfilePart'){avatarGeneration++;avatarRead=Promise.resolve();editProfilePart(v)}\n if(a==='addCustomCareer'){addCustomCareer();return}\n if(a==='removeCustomCareer'){editingCustomCareers.splice(Number(v),1);$('#customCareerItems').innerHTML=customCareerRows();return}\n if(a==='cancelProfileEdit'){delete profileDrafts[profileEditing];profileEditing='';render();return}\n if(a==='removeCover'){coverGeneration++;editingCover='';coverRead=Promise.resolve();$('#profileCoverFile').value='';$('#coverPreview').innerHTML='';return}\n if(a==='removeAvatar'){avatarGeneration++;editingAvatar='';avatarRead=Promise.resolve();$('#profileAvatarFile').value='';$('#avatarPreview').innerHTML=avatarMark({name:me().name})}\n if(a==='removeEditCourse'){\n  editingCourses.delete(v);$('#selectedCourseTags').innerHTML=selectedCourseTags();\n  $('#editCourseResults').innerHTML=editCourseResults($('#editCourseSearch').value);\n }\n if(a==='settingsSection'){settingsSection=v;render();window.scrollTo(0,0)}\n});\ndocument.addEventListener('keydown',e=>{\n if(e.key==='Escape'){const menu=$('#account-menu');if(menu)menu.hidden=true;$('.account-wrap .account')?.setAttribute('aria-expanded','false')}\n});\ndocument.addEventListener('submit',async e=>{\n const f=e.target,part=f.dataset.inlineProfile;\n if(!part&&!f.hasAttribute('data-settings-privacy')&&!f.hasAttribute('data-settings-notifications'))return;\n e.preventDefault();\n if(part==='Careers'&&$('#customCareerInput')?.value.trim()){try{addCustomCareer()}catch(err){toast(err.message);return}}\n const fd=new FormData(f),submit=f.querySelector('[type=submit]');submit.disabled=true;\n try{\n  if(part){\n   let patch={};\n   if(part==='Identity'){await Promise.all([avatarRead,coverRead]);patch={name:fd.get('name'),headline:fd.get('headline'),avatar:editingAvatar,cover:editingCover,shareCommunityAvatar:!!$('#shareCommunityAvatar')?.checked}}\n   if(part==='About')patch={bio:fd.get('bio')};\n   if(part==='Study'){\n    const major=fd.get('major'),secondMajor=fd.get('secondMajor');\n    if(major&&major===secondMajor)throw Error('Choose different majors');\n    patch={degree:fd.get('degree'),major,secondMajor,year:fd.get('year')};\n   }\n   if(part==='Careers'){\n    const interests=[...fd.getAll('careers'),...editingCustomCareers];\n    if(interests.length>12)throw Error('Choose up to 12 career directions');\n    if($('#customCareerInput')?.value.trim())throw Error('Add or clear the custom career direction');\n    patch={interests};\n   }\n   if(part==='Courses')patch={courses:[...editingCourses,...(me().courses||[]).filter(c=>!commerceCourses().some(x=>x.code===c))]};\n   await saveProfilePart(patch);delete profileDrafts[part];profileEditing='';render();toast('Profile updated');\n  }else if(f.hasAttribute('data-settings-privacy')){\n   await saveProfilePart({shareProfile:fd.has('shareProfile'),shareCareerInterests:fd.has('shareCareerInterests'),shareCourses:fd.has('shareCourses')});render();toast('Privacy settings saved');\n  }else{\n   await action('preferences',{replyNotifications:fd.has('replies')});render();toast('Notification settings saved');\n  }\n }catch(err){toast(err.message)}finally{submit.disabled=false}\n});\nfunction memberProfilePage(id){\n if(id.startsWith('sample:')){\n  const name=id.slice(7),items=[...(data.posts||[]),...(data.resources||[])].filter(x=>x.author===name);\n  if(!name.startsWith('Sample · ')||!items.length)return empty('This profile is private or unavailable.');\n  return '<div class=\"profile-page\">'+profileHero({name},false)+'<section class=\"panel\"><h2>Sample profile</h2><p class=\"muted\">Example contributor</p></section><section class=\"panel\"><h2>Contributions</h2>'+items.map(x=>'<p>'+esc(x.title)+'</p>').join('')+'</section></div>';\n }\n const u=(data.profiles||[]).find(x=>x.id===id);if(!u)return empty('This profile is private or unavailable.');\n return '<div class=\"profile-page\">'+profileHero(u,false)+'<div class=\"list\" style=\"margin-top:18px\">'+\n  '<section class=\"panel\"><h2>About</h2><p class=\"prose\">'+esc(u.bio||'No introduction yet.')+'</p></section>'+contributionPanel(u.contributions)+\n  '<section class=\"panel\"><h2>Career interests</h2>'+((u.interests||[]).length?'<div class=\"profile-tags\">'+u.interests.map(x=>'<span class=\"badge\" data-i18n-skip>'+esc(x)+'</span>').join('')+'</div>':'<p class=\"muted\">No public career interests.</p>')+'</section>'+\n  '<section class=\"panel\"><h2>Study profile</h2>'+[u.major,u.secondMajor].filter(Boolean).map(x=>'<div class=\"profile-stat\"><b data-i18n-skip>'+esc(x)+'</b><span>Major</span></div>').join('')+'</section>'+\n  '<section class=\"panel\"><h2>My courses</h2>'+((u.courses||[]).length?'<div class=\"profile-tags\">'+u.courses.map(c=>btn(esc(c),'course','course-chip',c)).join('')+'</div>':'<p class=\"muted\">No public courses.</p>')+'</section>'+\n  '<section class=\"panel\"><h2>Contributions</h2>'+activityRows(profileActivity(id))+'</section></div></div>';\n}\ndocument.addEventListener('click',e=>{\n const el=e.target.closest('[data-act]');if(!el)return;\n const v=el.dataset.value||'';\n if(el.dataset.act==='profileTab'){captureProfileDraft();profileTab=v;render();window.scrollTo(0,0)}\n if(el.dataset.act==='savedFilter'){savedFilter=v;render()}\n if(el.dataset.act==='activityFilter'){activityFilter=v;render()}\n  if(el.dataset.act==='memberOpen')go(v===data.user?.id?'Profile':'Member',v===data.user?.id?'':v);\n  if(el.dataset.act==='profilePrivacy'){page='Settings';detail='';settingsSection='Privacy';render();window.scrollTo(0,0)}\n});\n\n\nfunction authMailModal(kind){\n if(!data.features?.emailAuth)return;\n const reset=kind==='requestReset';\n formModal(reset?'Reset password':'Resend verification',kind,field('Email','email',{type:'email'}),'Send email');\n}\nfunction handleAccountLink(){\n const match=/^#(verify|reset)=([a-f0-9]{64})$/.exec(location.hash);\n if(!match)return;\n history.replaceState(null,'',location.pathname+location.search);\n const [,purpose,token]=match;\n if(purpose==='verify'){\n  action('verifyEmail',{token}).then(()=>{toast('Email verified. Sign in to continue.');authModal()}).catch(e=>toast(e.message));\n }else{\n  formModal('Set new password','resetPassword','<input type=\"hidden\" name=\"token\" value=\"'+esc(token)+'\">'+field('New password','password',{type:'password'})+'<p class=\"muted\">Use 8–128 characters.</p>','Reset password');\n }\n}\nwindow.addEventListener('load',handleAccountLink);\n\nfunction helpPrivacyPage(){\n return '<div class=\"help-page\"><div class=\"workspace-masthead\"><div class=\"masthead-kicker\">MelbSync guide</div>'+header('Help & privacy','How MelbSync works and how your information is used.')+'</div>'+\n '<div class=\"list\"><section class=\"panel\"><h2>Getting started</h2><div class=\"item\"><b>1. Set up your profile</b><p class=\"muted\">Add your major and current subjects to personalise recommendations.</p>'+btn('Open profile','navigate','subtle','Profile')+'</div>'+\n '<div class=\"item\"><b>2. Connect your calendar</b><p class=\"muted\">Sign in, then connect your private Canvas iCal link from the Dashboard. You can disconnect it at any time.</p>'+btn('Open dashboard','navigate','subtle','Dashboard')+'</div></div>'+\n '<div class=\"item\"><b>3. Explore the community</b><p class=\"muted\">Ask a question, vote in a poll or share resources you have permission to distribute.</p>'+btn('Explore discussions','communityTab','subtle','Discussions')+'</div></section>'+\n '<section class=\"panel\"><h2>Privacy</h2><p class=\"ui-copy\">Your email, timetable, saved items and calendar subscription are private to your account. Your subscription link is encrypted on the server. Profile visibility is optional.</p>'+\n '<p class=\"ui-copy\">Posts, replies, reviews and shared resources show your display name unless you choose anonymous identity. Anonymous identities use a stable pseudonym. Administrators can identify the account when needed. Avoid posting personal details or restricted assessment material. Browser notifications may show event titles on your device.</p>'+\n '<p class=\"muted\">MelbSync is an independent student project. Check the University Handbook, Canvas and my.unimelb for authoritative information.</p></section>'+\n '<section class=\"panel\"><h2>Private contact</h2><p class=\"ui-copy\">Select a contributor’s name to request friendship or send a private message request. Requests require acceptance. Manage contact permissions and blocked contacts in Settings → Privacy.</p></section>'+\n '<section class=\"panel\"><h2>Community guidelines</h2><p class=\"ui-copy\">Be respectful, credit sources and share only material you are authorised to share. Use Report on a post or resource to flag inappropriate content for an administrator.</p></section></div>';\n}\nlet modalPreviousFocus=null;\ndocument.addEventListener('keydown',e=>{\n const dialog=$('.dialog');if(!dialog||e.key!=='Tab')return;\n const focusable=[...dialog.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled])')];\n if(!focusable.length)return;\n const first=focusable[0],last=focusable[focusable.length-1];\n if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}\n else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}\n});\n\nlet avatarDraft='',avatarDraftRead=Promise.resolve(),avatarDraftGeneration=0;\nfunction openAvatarDialog(){\n if(!data.user)return;\n avatarDraft=me().avatar||'';avatarDraftRead=Promise.resolve();avatarDraftGeneration++;\n modal('Change profile photo','<form id=\"avatarDialogForm\"><div id=\"avatarDialogPreview\">'+avatarMark({name:me().name,avatar:avatarDraft},'profile-monogram')+'</div>'+\n '<label class=\"field\">Choose a photo<input id=\"avatarDialogFile\" type=\"file\" accept=\"image/png,image/jpeg\"></label>'+\n '<p class=\"muted\">PNG or JPEG, up to 256 KB.</p><label class=\"check\"><input id=\"avatarDialogShare\" type=\"checkbox\" '+(me().shareCommunityAvatar?'checked':'')+'> Show photo on named community contributions</label>'+\n btn('Remove photo','avatarDialogRemove','subtle')+'<div class=\"actions\">'+btn('Cancel','close','btn')+'<button type=\"submit\" class=\"primary\">Save photo</button></div></form>');\n}\ndocument.addEventListener('click',e=>{\n const a=e.target.closest('[data-act]')?.dataset.act;\n if(a==='changeAvatar')openAvatarDialog();\n if(a==='avatarDialogRemove'){\n  avatarDraftGeneration++;avatarDraft='';avatarDraftRead=Promise.resolve();$('#avatarDialogFile').value='';\n  $('#avatarDialogPreview').innerHTML=avatarMark({name:me().name},'profile-monogram');\n }\n});\ndocument.addEventListener('change',e=>{\n if(e.target.id!=='avatarDialogFile'||!e.target.files?.[0])return;\n const file=e.target.files[0],generation=++avatarDraftGeneration;\n avatarDraftRead=new Promise((resolve,reject)=>{\n  if(!['image/png','image/jpeg'].includes(file.type)||file.size>262144){reject(Error('Choose a PNG or JPEG under 256 KB'));return}\n  const reader=new FileReader();reader.onload=()=>{\n   if(generation===avatarDraftGeneration&&$('#avatarDialogPreview')){\n    avatarDraft=String(reader.result);$('#avatarDialogPreview').innerHTML=avatarMark({name:me().name,avatar:avatarDraft},'profile-monogram');$('#avatarDialogShare').checked=true;\n   }resolve();\n  };reader.onerror=()=>reject(Error('Could not read image'));reader.readAsDataURL(file);\n });\n avatarDraftRead.catch(err=>{e.target.value='';toast(err.message)});\n});\ndocument.addEventListener('submit',async e=>{\n if(e.target.id!=='avatarDialogForm')return;\n e.preventDefault();e.stopImmediatePropagation();const submit=e.target.querySelector('[type=submit]');submit.disabled=true;\n try{await avatarDraftRead;await saveProfilePart({avatar:avatarDraft,shareCommunityAvatar:$('#avatarDialogShare').checked});closeModal();render();toast('Profile photo saved')}\n catch(err){toast(err.message)}finally{submit.disabled=false}\n},true);\n"},"calendar.js":{"type":"text/javascript; charset=utf-8","body":"// Calendar dates are displayed in Melbourne time. Imported entries are read-only.\nlet calendarMonth='',calendarSelected='';\nconst calendarKinds=['Assignment','Quiz','Exam / test','Event'];\nfunction calendarDay(value){\n if(!value)return '';\n if(value.length===10||value.length===16)return value.slice(0,10);\n const d=new Date(value);if(Number.isNaN(d.getTime()))return '';\n return new Intl.DateTimeFormat('sv-SE',{timeZone:'Australia/Melbourne',year:'numeric',month:'2-digit',day:'2-digit'}).format(d);\n}\nfunction calendarTime(event){\n if(event.allDay||event.date.length===10)return 'All day';\n if(event.date.length===16)return event.date.slice(11,16);\n return new Intl.DateTimeFormat(uiLocale(),{timeZone:'Australia/Melbourne',hour:'numeric',minute:'2-digit'}).format(new Date(event.date));\n}\nfunction calendarDate(key){return new Date(key+'T12:00:00Z')}\nfunction calendarKey(d){return d.toISOString().slice(0,10)}\nfunction shiftMonth(key,n){const d=calendarDate(key.slice(0,7)+'-01');d.setUTCMonth(d.getUTCMonth()+n);return calendarKey(d).slice(0,7)}\nfunction calendarEvents(){\n return [\n  ...(data.user?.calendar?.events||[]).map(e=>({...e,source:'Canvas'})),\n  ...(data.user?.examEvents||[]).map(e=>({...e,source:'Exam import'})),\n  ...(me().deadlines||[]).map(d=>({...d,kind:d.kind||'Event',source:'Manual'}))\n ].filter(e=>calendarDay(e.date)).sort((a,b)=>a.date.localeCompare(b.date));\n}\nfunction calendarColor(e){return ['assignment','quiz','exam','event'].find(x=>(e.kind||'').toLowerCase().includes(x))||'event'}\nfunction calendarGrid(events){\n const first=calendarDate(calendarMonth+'-01'),offset=(first.getUTCDay()+6)%7;\n const end=new Date(first);end.setUTCMonth(end.getUTCMonth()+1);end.setUTCDate(0);\n const count=end.getUTCDate(),today=todayISO(),cells=[];\n for(let i=0;i<offset;i++)cells.push('<div class=\"cal-blank\"></div>');\n for(let n=1;n<=count;n++){\n  const key=calendarMonth+'-'+String(n).padStart(2,'0'),items=events.filter(e=>calendarDay(e.date)===key);\n  cells.push('<button type=\"button\" class=\"cal-day '+(key===calendarSelected?'selected ':'')+(key===today?'today':'')+'\" data-act=\"calendarDay\" data-value=\"'+key+'\" aria-label=\"'+key+', '+items.length+' events\"><span>'+n+'</span><div class=\"cal-dots\">'+items.slice(0,5).map(e=>'<i class=\"'+calendarColor(e)+'\"></i>').join('')+'</div></button>');\n }\n return '<div class=\"cal-grid\">'+(uiLanguage==='zh'?['一','二','三','四','五','六','日']:['M','T','W','T','F','S','S']).map(d=>'<div class=\"cal-weekday\">'+d+'</div>').join('')+cells.join('')+'</div>';\n}\nfunction calendarDueLabel(e){\n const today=calendarDate(todayISO()),day=calendarDate(calendarDay(e.date));\n const days=Math.round((day-today)/86400000);\n return days===0?(e.kind==='Exam / test'||e.kind==='Event'?'Today':'Due today'):days===1?'Tomorrow':days>1&&days<=7?'In '+days+' days':'';\n}\nfunction calendarEventRow(e){\n return '<div class=\"cal-event\"><i class=\"cal-mark '+calendarColor(e)+'\"></i><div class=\"cal-event-body\"><b>'+esc(e.title)+'</b><div class=\"meta\">'+esc(calendarDay(e.date))+' · '+esc(calendarTime(e))+(e.code?' · '+esc(e.code):'')+'</div><div class=\"row\">'+badge(e.kind||'Event')+badge(e.source)+(calendarDueLabel(e)?'<span class=\"cal-due\">'+esc(calendarDueLabel(e))+'</span>':'')+'</div></div>'+\n btn('Details','calendarEvent','subtle',e.id)+'</div>';\n}\nfunction academicCalendarPanel(){\n const today=todayISO();if(!calendarMonth)calendarMonth=today.slice(0,7);if(!calendarSelected)calendarSelected=today;\n const events=calendarEvents(),selected=events.filter(e=>calendarDay(e.date)===calendarSelected);\n const upcoming=events.filter(e=>calendarDay(e.date)>=today).slice(0,5),c=data.user?.calendar||{connected:false};\n const monthLabel=new Intl.DateTimeFormat(uiLocale(),{month:'long',year:'numeric',timeZone:'UTC'}).format(calendarDate(calendarMonth+'-01'));\n return '<section class=\"panel academic-calendar\"><div class=\"panelhead\"><div><div class=\"eyebrow\">Study planning</div><h2>Academic Calendar</h2></div><div class=\"row\">'+btn('+ Manual event','deadline','btn')+btn('Import exam ICS','examImport','btn')+btn(c.connected?'Canvas settings':'Connect Canvas','canvasConnect','primary')+'</div></div>'+\n '<div class=\"cal-status\"><span class=\"cal-status-dot '+(c.connected&&!c.error?'connected':'')+'\"></span>'+(c.connected?'Canvas connected · '+(c.lastSynced?'Last synced '+esc(new Intl.DateTimeFormat(uiLocale(),{timeZone:'Australia/Melbourne',dateStyle:'medium',timeStyle:'short'}).format(new Date(c.lastSynced))):'Waiting for sync'):'Canvas not connected')+\n (c.connected?btn('Sync now','canvasSync','subtle'):'')+'</div>'+reminderControls()+\n (c.error?'<p class=\"warn\">'+esc(c.error)+'</p>':'')+\n ((c.changes||[]).length?'<details class=\"cal-changes\"><summary>Recent deadline changes ('+c.changes.length+')</summary>'+c.changes.map(x=>'<div class=\"item\"><b>'+esc(x.title)+'</b><div class=\"meta\">'+esc(calendarDay(x.previous))+' → '+esc(calendarDay(x.date))+'</div></div>').join('')+btn('Mark reviewed','canvasAck','subtle')+'</details>':'')+\n '<div class=\"cal-columns\"><div><div class=\"between cal-month\">'+btn('‹','calendarMonth','btn','-1')+'<h3 data-ui-month=\"'+esc(calendarMonth)+'\">'+esc(monthLabel)+'</h3>'+btn('›','calendarMonth','btn','1')+'</div>'+calendarGrid(events)+\n '<div class=\"cal-legend\">'+calendarKinds.map(k=>'<span><i class=\"'+calendarColor({kind:k})+'\"></i>'+esc(k)+'</span>').join('')+'</div>'+btn('Today','calendarToday','subtle')+'</div>'+\n '<div class=\"cal-agenda\"><h3>'+esc(calendarSelected)+'</h3>'+(selected.map(calendarEventRow).join('')||'<p class=\"muted\">No events on this day.</p>')+\n '<div class=\"divider\"></div><h3>Coming up</h3>'+(upcoming.map(calendarEventRow).join('')||'<p class=\"muted\">No upcoming events. Connect Canvas or add a manual event.</p>')+'</div></div>'+\n '<p class=\"footnote\">Canvas sync runs every 30 minutes while the server is running. Central exams in my.unimelb may not appear in Canvas.</p></section>';\n}\nfunction canvasConnectModal(){\n if(!requireUser())return;\n const c=data.user.calendar||{};\n if(c.connected){\n  return modal('Canvas calendar settings','<p class=\"muted\">Your subscription URL is stored privately and is never displayed.</p><div class=\"actions\">'+btn('Disconnect','canvasDisconnect','btn danger')+btn('Replace link','canvasReplace','btn')+btn('Sync now','canvasSync','primary')+'</div>');\n }\n canvasLinkModal();\n}\nfunction canvasLinkModal(){\n formModal('Connect Canvas Calendar','canvasLink',\n '<p class=\"info\">In Canvas, open Calendar → Calendar Feed, then copy the iCal URL. Use the University of Melbourne Canvas link. Never paste your university password.</p>'+\n field('Canvas iCal subscription URL','url',{type:'url',placeholder:'https://canvas.lms.unimelb.edu.au/feeds/calendars/…ics'})+\n '<p class=\"muted\">The link is a private access key. MelbSync encrypts it on the server and uses it only for read-only calendar sync.</p>','Connect and sync');\n}\ndocument.addEventListener('click',async e=>{\n const el=e.target.closest('[data-act]');if(!el)return;const a=el.dataset.act,v=el.dataset.value||'';\n try{\n  if(a==='calendarDay'){calendarSelected=v;render()}\n  if(a==='calendarMonth'){calendarMonth=shiftMonth(calendarMonth,Number(v));calendarSelected=calendarMonth+'-01';render()}\n  if(a==='calendarToday'){calendarSelected=todayISO();calendarMonth=calendarSelected.slice(0,7);render()}\n  if(a==='canvasConnect')canvasConnectModal();\n  if(a==='examImport')examImportModal();\n  if(a==='clearExams'){\n   if(!confirm('Remove all imported exam events?'))return;\n   await action('clearExams');closeModal();render();toast('Imported exams removed');\n  }\n  if(a==='removeExam'){\n   await action('removeExam',{id:v});closeModal();render();toast('Exam removed');\n  }\n  if(a==='remindersToggle')await toggleReminders();\n  if(a==='canvasReplace')canvasLinkModal();\n  if(a==='canvasSync'){\n   el.disabled=true;await action('syncCanvas');closeModal();render();toast(data.user?.calendar?.error||'Canvas calendar synced');\n  }\n  if(a==='canvasAck'){await action('ackCanvasChanges');render();toast('Changes marked reviewed')}\n  if(a==='canvasDisconnect'){\n   if(!confirm('Disconnect Canvas and remove its synced events? Manual events will remain.'))return;\n   await action('disconnectCanvas');closeModal();render();toast('Canvas disconnected');\n  }\n  if(a==='calendarEvent'){\n   const event=calendarEvents().find(x=>x.id===v);if(!event)return;\n   modal(event.title,'<p class=\"meta\">'+esc(calendarDay(event.date))+' · '+esc(calendarTime(event))+' · '+esc(event.source)+'</p><p class=\"info\">'+esc(event.kind)+'</p>'+\n   '<div class=\"actions\">'+(event.url?link('Open in Canvas',event.url):'')+(event.source==='Manual'?btn('Remove event','removeDeadline','btn danger',event.id):event.source==='Exam import'?btn('Remove exam','removeExam','btn danger',event.id):'')+'</div>');\n  }\n }catch(err){toast(err.message)}finally{el.disabled=false}\n});\ndocument.addEventListener('submit',async e=>{\n const f=e.target;\n if(f.dataset.form==='examImport'){\n  e.preventDefault();const file=new FormData(f).get('file'),submit=f.querySelector('[type=submit]');\n  if(!file?.size||file.size>1024*1024){toast('Choose an ICS file under 1 MB');return}\n  submit.disabled=true;\n  try{await action('importExams',{content:await file.text()});closeModal();render();toast('Exam calendar imported')}\n  catch(err){toast(err.message)}finally{submit.disabled=false}\n  return;\n }\n if(f.dataset.form!=='canvasLink')return;e.preventDefault();\n const submit=f.querySelector('[type=submit]');submit.disabled=true;\n try{await action('connectCanvas',{url:new FormData(f).get('url')});closeModal();render();toast('Canvas calendar connected')}\n catch(err){toast(err.message||'Could not connect Canvas')}\n finally{submit.disabled=false}\n});\nrestoreNavigation();\n(async()=>{try{await refresh();render()}catch(e){$('#main').innerHTML=empty('Unable to connect to the local MelbSync server. Start server.js and reload.')}})();\nsetInterval(async()=>{\n if(page!=='Dashboard'||!data.user?.calendar?.connected||$('#dialogs .dialog')||document.activeElement?.matches('input,textarea,select'))return;\n try{const before=JSON.stringify(data.user.calendar);await refresh();if(before!==JSON.stringify(data.user?.calendar))render()}catch{}\n},60000);\n\nfunction examImportModal(){\n if(!requireUser())return;\n formModal('Import exam calendar','examImport',\n '<p class=\"info\">Upload a personal .ics file containing your exams. This replaces your previous exam import. Recurring entries import only their first occurrence. If you do not have an export, add exams manually.</p>'+\n '<label class=\"field\">Exam calendar file<input name=\"file\" type=\"file\" accept=\".ics,text/calendar\" required></label>'+\n ((data.user.examEvents||[]).length?'<p>'+btn('Clear existing exam import','clearExams','subtle danger')+'</p>':''),\n 'Import exams');\n}\nfunction reminderKey(){return 'melbsync-reminders:'+ (data.user?.id||'guest')}\nfunction remindersEnabled(){try{return localStorage.getItem(reminderKey())==='on'}catch{return false}}\nfunction reminderControls(){\n if(!data.user)return '';\n const supported='Notification' in window&&window.isSecureContext;\n if(!supported)return '<p class=\"meta\">Browser reminders are unavailable in this browser.</p>';\n return '<div class=\"cal-reminder\">'+btn(remindersEnabled()&&Notification.permission==='granted'?'Turn off browser reminders':'Enable browser reminders','remindersToggle','subtle')+\n '<small>Optional · 24 hours and 1 hour before events while this page is open.</small></div>';\n}\nasync function toggleReminders(){\n if(!data.user||!('Notification' in window)||!window.isSecureContext)return;\n if(remindersEnabled()&&Notification.permission==='granted'){\n  localStorage.setItem(reminderKey(),'off');render();toast('Browser reminders off');return;\n }\n const permission=await Notification.requestPermission();\n if(permission!=='granted'){toast('Notifications were not enabled');return}\n localStorage.setItem(reminderKey(),'on');render();toast('Browser reminders enabled');checkReminders();\n}\n// Interpret manually entered and all-day events in Melbourne time.\nfunction melbourneStamp(value){\n if(value.length!==10&&value.length!==16)return new Date(value).getTime();\n const local=value.length===10?value+'T09:00':value;\n const m=/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2})$/.exec(local);if(!m)return NaN;\n const target=Date.UTC(+m[1],+m[2]-1,+m[3],+m[4],+m[5]);let stamp=target;\n for(let i=0;i<3;i++){\n  const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Australia/Melbourne',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date(stamp));\n  const p=Object.fromEntries(parts.filter(x=>x.type!=='literal').map(x=>[x.type,Number(x.value)]));\n  stamp+=target-Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute);\n }\n return stamp;\n}\nfunction checkReminders(){\n if(!data.user||!remindersEnabled()||!('Notification' in window)||Notification.permission!=='granted')return;\n let sent={};try{sent=JSON.parse(localStorage.getItem(reminderKey()+':sent')||'{}')}catch{}\n const now=Date.now();\n for(const event of calendarEvents()){\n  const stamp=melbourneStamp(event.date),left=stamp-now;\n  if(!Number.isFinite(stamp)||left<=0||left>86400000)continue;\n  const threshold=left<=3600000?'1h':'24h',key=event.id+'|'+event.date+'|'+threshold;\n  if(sent[key])continue;\n  try{\n   new Notification('MelbSync · '+(threshold==='1h'?'Due within 1 hour':'Due within 24 hours'),{body:event.title+' · '+calendarDay(event.date)+' '+calendarTime(event),tag:key});\n   sent[key]=now;\n   if(threshold==='1h')sent[event.id+'|'+event.date+'|24h']=now;\n  }catch{}\n }\n try{\n  const recent=Object.entries(sent).filter(([,time])=>now-time<30*86400000).slice(-2000);\n  localStorage.setItem(reminderKey()+':sent',JSON.stringify(Object.fromEntries(recent)));\n }catch{}\n}\nsetInterval(checkReminders,60000);\nsetTimeout(checkReminders,3000);\n"},"navigation.js":{"type":"text/javascript; charset=utf-8","body":"// Keep page navigation shareable and compatible with browser Back and Forward.\nlet restoringNavigation=false,previousRoute='',contentOrigin='';\nfunction routeURL(){\n const url=new URL(location.href);url.search='';\n const q=url.searchParams;\n if(url.hash.startsWith('#reply-')){\n  const rid=decodeURIComponent(url.hash.slice(7));\n  if(page!=='Community'||!detail.startsWith('post:')||!data.posts.find(p=>p.id===detail.slice(5))?.replies?.some(r=>r.id===rid))url.hash='';\n }\n if(url.hash.startsWith('#review-')&&(page!=='Commerce Hub'||section!=='Reviews'||\n  !data.reviews.some(r=>r.code===detail&&r.id===decodeURIComponent(url.hash.slice(8)))))url.hash='';\n if(page!=='Dashboard')q.set('view',page);\n if(detail)q.set('item',detail);\n if(page==='Commerce Hub'&&!detail){if(hubDiscipline!=='All')q.set('area',hubDiscipline);if(hubLevel!=='All')q.set('level',hubLevel)}\n if(page==='Commerce Hub'&&detail&&section!=='Overview')q.set('section',section);\n if(page==='Community'&&/^(post|resource|poll):/.test(detail)&&contentOrigin)q.set('from',contentOrigin);\n if(page==='Community'&&!detail){\n  if(communityTab!=='For you')q.set('tab',communityTab);\n  if(['Discussions','Resources'].includes(communityTab)){if(communitySubject)q.set('subject',communitySubject);else if(communityScope==='My')q.set('scope','mine')}\n }\n if(page==='Settings'&&settingsSection!=='Account')q.set('section',settingsSection);\n if(page==='Profile'&&profileTab!=='Overview')q.set('tab',profileTab);\n if(page==='Admin'&&adminTab!=='Subjects')q.set('tab',adminTab);\n if(page==='Search'&&globalQuery)q.set('q',globalQuery);\n return url;\n}\nfunction syncNavigation(){\n if(restoringNavigation)return;\n const url=routeURL(),route=url.pathname+url.search;\n if(route!==previousRoute){\n  if(!previousRoute)history.replaceState(null,'',url);\n  else history.pushState({from:previousRoute},'',url);\n  previousRoute=route;\n }\n}\nfunction restoreNavigation(){\n restoringNavigation=true;\n try{\n  const q=new URL(location.href).searchParams,view=q.get('view')||'Dashboard';\n  const allowed=['Dashboard','Commerce Hub','Community','Opportunities','Profile','Settings','Notifications','Messages','Admin','Member','Search','Help & privacy'];\n  page=allowed.includes(view)?view:'Dashboard';detail=q.get('item')||'';\n  if(page==='Community'&&detail.startsWith('group:')){detail='';q.delete('tab')} \n  hubDiscipline=Object.hasOwn(disciplineColors,q.get('area'))?q.get('area'):'All';hubLevel=['1','2','3'].includes(q.get('level'))?q.get('level'):'All';\n  section=['Overview','Reviews'].includes(q.get('section'))?q.get('section'):'Overview';\n  communityTab=communityTabs.includes(q.get('tab'))?q.get('tab'):'For you';\n  communitySubject=['Discussions','Resources'].includes(communityTab)?q.get('subject')||'':'';\n  communityScope=communitySubject?'Course':(['Discussions','Resources'].includes(communityTab)&&q.get('scope')==='mine'?'My':'All');communityQuery='';communityType='All types';communitySort='Newest';\n  contentOrigin=safeLocalRoute(q.get('from'));\n  profileTab=['Overview','Activity','Saved items'].includes(q.get('tab'))?q.get('tab'):'Overview';\n  settingsSection=['Account','Privacy','Notifications','Integrations','Language'].includes(q.get('section'))?q.get('section'):'Account';\n  adminTab=['Subjects','Teachers','Reports','Opportunities'].includes(q.get('tab'))?q.get('tab'):'Subjects';\n  globalQuery=q.get('q')||'';\n  previousRoute=location.pathname+location.search;\n }finally{restoringNavigation=false}\n}\nwindow.addEventListener('popstate',()=>{closeModal();restoreNavigation();restoringNavigation=true;try{render()}finally{restoringNavigation=false}window.scrollTo(0,0)});\n\n// Only accept local workspace routes, including links opened directly.\nfunction safeLocalRoute(value){\n if(!value||!value.startsWith('/')||value.startsWith('//')||value.length>1500)return '';\n try{const u=new URL(value,location.origin);return u.origin===location.origin&&u.pathname==='/'?u.pathname+u.search:''}catch{return ''}\n}\nfunction captureContentOrigin(){\n if(page==='Community'&&/^(post|resource|poll):/.test(detail))return contentOrigin;\n const u=routeURL();return u.pathname+u.search;\n}\nfunction returnFromContent(){\n const target=safeLocalRoute(contentOrigin)||'/?view=Community&tab='+(detail.startsWith('resource:')?'Resources':'Discussions');\n if(history.state?.from===target){history.back();return}\n history.pushState({from:previousRoute},'',target);restoreNavigation();restoringNavigation=true;\n try{render()}finally{restoringNavigation=false}window.scrollTo(0,0);\n}\nfunction contentBackLabel(){\n const target=safeLocalRoute(contentOrigin);\n if(!target)return '← Back to '+(detail.startsWith('resource:')?'resources':'discussions');\n const q=new URL(target,location.origin).searchParams,item=q.get('item')||'';\n const view=q.get('view')||'Dashboard';\n if(view==='Community')return '← Back to '+(q.get('tab')||'For you').toLowerCase();\n return '← Back to '+view;\n}\ndocument.addEventListener('click',e=>{\n if(e.target.closest('[data-act=\"contentBack\"]'))returnFromContent();\n});\n"},"polls.js":{"type":"text/javascript; charset=utf-8","body":"function pollRow(p){\n return '<div class=\"item\"><div class=\"row\">'+badge('Anonymous poll')+' <span class=\"code\">'+esc(p.code)+'</span></div><button class=\"itemtitle\" data-act=\"pollOpen\" data-value=\"'+esc(p.id)+'\">'+esc(p.title)+'</button><div class=\"meta\">'+authorLink(p)+' · '+esc(p.created.slice(0,10))+(p.closed?' · Closed':'')+'</div></div>';\n}\nfunction pollDetail(id){\n const p=(data.polls||[]).find(x=>x.id===id);if(!p)return empty('Poll not found.');\n const results=p.results?'<div class=\"list\">'+p.options.map((o,i)=>{\n  const n=p.results.counts[i],pct=Math.round(n/p.results.total*100);\n  return '<div class=\"item\"><div class=\"between\"><b>'+esc(o)+'</b><span>'+pct+'% · '+n+'</span></div><progress value=\"'+n+'\" max=\"'+p.results.total+'\" style=\"width:100%\"></progress></div>';\n }).join('')+'<p class=\"meta\">'+p.results.total+' anonymous votes</p></div>':'<p class=\"muted\">Results appear after at least 3 votes.</p>';\n return btn(contentBackLabel(),'contentBack','subtle')+'<section class=\"panel\"><div class=\"row\">'+badge('Anonymous poll')+btn(p.code,'course','subtle',p.code)+'</div><h1 data-i18n-skip>'+esc(p.title)+'</h1><p class=\"prose\">'+esc(p.description)+'</p><p class=\"meta\">Created by '+authorLink(p)+(p.closes?' · Closes '+esc(new Date(p.closes).toLocaleString()):'')+'</p>'+\n (p.closed?'<p class=\"info\">Voting closed.</p>':!data.user?btn('Sign in to vote','auth','primary'):\n '<form data-poll-vote=\"'+esc(id)+'\">'+p.options.map((o,i)=>'<label class=\"check\"><input type=\"radio\" name=\"option\" value=\"'+i+'\" required '+(p.myVote===i?'checked':'')+'> '+esc(o)+'</label>').join('')+'<button class=\"primary\" type=\"submit\">'+(p.myVote!==null?'Update vote':'Submit anonymous vote')+'</button></form>')+\n '<h2 style=\"margin-top:20px\">Results</h2>'+results+(p.canDelete?btn('Delete poll','pollDelete','subtle danger',id):'')+'</section>';\n}\nfunction pollModal(code){\n if(!requireUser())return;\n modal('New anonymous poll','<form data-poll-create=\"true\">'+select('Course','code',courseOptions(),code||me().courses[0])+field('Question','title',{value:'What mark did you receive?',max:120})+\n '<label class=\"field\">Options, one per line<textarea name=\"options\" required rows=\"6\">80–100%\\n75–79%\\n70–74%\\n65–69%\\n50–64%\\n0–49%</textarea></label>'+\n field('Closing time (optional)','closes',{type:'datetime-local',required:false})+\n anonymousField()+'<p class=\"info\">Votes are anonymous to other users. One vote per account. Results appear after 3 votes. Avoid asking for identifying details.</p><div class=\"actions\">'+btn('Cancel','close','btn')+'<button class=\"primary\" type=\"submit\">Publish poll</button></div></form>');\n}\ndocument.addEventListener('click',async e=>{\n const el=e.target.closest('[data-act]');if(!el)return;\n try{\n  if(el.dataset.act==='newPoll')pollModal(el.dataset.value);\n  if(el.dataset.act==='pollOpen'){contentOrigin=captureContentOrigin();go('Community','poll:'+el.dataset.value)}\n  if(el.dataset.act==='pollDelete'){if(!confirm('Delete this poll and its votes?'))return;await action('deletePoll',{id:el.dataset.value});openCommunity('Discussions');toast('Poll deleted')}\n }catch(err){toast(err.message)}\n});\ndocument.addEventListener('submit',async e=>{\n const f=e.target;if(!f.hasAttribute('data-poll-create')&&!f.hasAttribute('data-poll-vote'))return;\n e.preventDefault();const fd=new FormData(f),b=Object.fromEntries(fd);b.anonymous=fd.has('anonymous');const submit=f.querySelector('[type=submit]');submit.disabled=true;\n try{\n  if(f.hasAttribute('data-poll-create')){\n   b.options=b.options.split(/\\r?\\n/).map(x=>x.trim()).filter(Boolean);if(b.closes)b.closes=new Date(b.closes).toISOString();\n   await action('createPoll',b);closeModal();openCommunity('Discussions',b.code);toast('Poll published');\n  }else{await action('votePoll',{id:f.dataset.pollVote,option:Number(b.option)});render();toast('Vote saved')}\n }catch(err){toast(err.message)}finally{submit.disabled=false}\n});\n"},"course-filter.js":{"type":"text/javascript; charset=utf-8","body":"function communityCourseFilters(){\n const selected=communitySubject?course(communitySubject):null;\n const label=selected?esc(selected.code)+' · '+esc(selected.name):communityScope==='My'?'My courses':'All courses';\n const icon='<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" class=\"course-filter-icon\"><path d=\"M3 5h7v7H3zM14 5h7v7h-7zM3 16h7v5H3zM14 16h7v5h-7z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></svg>';\n return '<div class=\"community-course-field\"><span class=\"filter-label\">Course</span>'+\n  '<button type=\"button\" class=\"community-course-trigger\" data-act=\"coursePicker\" aria-haspopup=\"dialog\">'+icon+'<span class=\"course-trigger-label\">'+label+'</span><span aria-hidden=\"true\">▾</span></button></div>';\n}\n// Course selection for publishing forms.\nfunction publicationCourses(area='All',query=''){\n const words=query.toLowerCase().trim().split(/\\s+/).filter(Boolean);\n return commerceCourses().filter(c=>(area==='All'||(c.discipline||'Other')===area)&&\n  words.every(w=>[c.code,c.name,c.discipline||''].join(' ').toLowerCase().includes(w)))\n  .sort((a,b)=>(a.discipline||'').localeCompare(b.discipline||'')||a.code.localeCompare(b.code));\n}\nfunction publicationCourseResults(mode,area,query,selected){\n if(mode==='browse'&&!area)return '<p class=\"muted\">Choose a subject area to see its courses.</p>';\n if(mode==='search'&&!query.trim())return '<p class=\"muted\">Enter a course code, name or keyword to search all courses.</p>';\n const list=publicationCourses(mode==='browse'?area:'All',mode==='search'?query:'');\n return list.map(c=>'<label class=\"publication-option\"><input type=\"radio\" name=\"publicationChoice\" value=\"'+esc(c.code)+'\" '+(c.code===selected?'checked':'')+'><span><b>'+esc(c.code)+'</b><small>'+esc(c.name)+' · '+esc(c.discipline||'Other')+'</small></span></label>').join('')||'<p class=\"muted\">No courses match your search.</p>';\n}\nfunction publicationCourseField(code=''){\n const selected=commerceCourses().find(c=>c.code===code);\n const areas=[...new Set(commerceCourses().map(c=>c.discipline||'Other'))].sort();\n return '<section class=\"publication-course\"><h3>Choose a course</h3><p class=\"muted\">Search all courses or browse by subject area.</p>'+\n  '<div class=\"publication-modes\" role=\"group\" aria-label=\"Course selection method\"><button type=\"button\" data-publication-mode=\"search\" aria-pressed=\"true\">Search courses</button><button type=\"button\" data-publication-mode=\"browse\" aria-pressed=\"false\">Browse by subject area</button></div>'+\n  '<label class=\"field\" data-publication-search-panel>Search courses<input type=\"search\" data-publication-search placeholder=\"Code, course name or keyword\" autocomplete=\"off\"></label>'+\n  '<label class=\"field\" data-publication-browse-panel hidden>Subject area<select data-publication-area><option value=\"\">Choose a subject area</option>'+areas.map(a=>'<option value=\"'+esc(a)+'\">'+esc(a)+'</option>').join('')+'</select></label>'+\n  '<div class=\"publication-results\" data-publication-results>'+publicationCourseResults('search','','',selected?.code||'')+'</div>'+\n  '<input type=\"hidden\" name=\"code\" value=\"'+esc(selected?.code||'')+'\"><div class=\"publication-selection\"><p class=\"publication-selected\" aria-live=\"polite\">'+publicationSelection(selected?.code||'')+'</p><button type=\"button\" data-publication-clear>Clear selection</button></div></section>';\n}\nfunction publicationSelection(code){\n if(!code)return 'No course selected.';\n const c=commerceCourses().find(x=>x.code===code);return c?'Selected course: '+esc(c.code)+' · '+esc(c.name):'No course selected.';\n}\nfunction updatePublicationCourses(field){\n const mode=field.querySelector('[data-publication-mode][aria-pressed=\"true\"]').dataset.publicationMode;\n const area=field.querySelector('[data-publication-area]').value,query=field.querySelector('[data-publication-search]').value;\n const selected=field.querySelector('input[name=\"code\"]').value;\n field.querySelector('[data-publication-results]').innerHTML=publicationCourseResults(mode,area,query,selected);\n}\ndocument.addEventListener('input',e=>{\n if(e.target.matches('[data-publication-search]'))updatePublicationCourses(e.target.closest('.publication-course'));\n});\ndocument.addEventListener('change',e=>{\n const field=e.target.closest('.publication-course');if(!field)return;\n if(e.target.matches('[data-publication-area]'))updatePublicationCourses(field);\n if(e.target.matches('[name=\"publicationChoice\"]')){\n  field.querySelector('input[name=\"code\"]').value=e.target.value;\n  field.querySelector('.publication-selected').innerHTML=publicationSelection(e.target.value);\n }\n});\ndocument.addEventListener('click',e=>{\n const clear=e.target.closest('[data-publication-clear]');\n if(clear){\n  const field=clear.closest('.publication-course');field.querySelector('input[name=\"code\"]').value='';\n  field.querySelector('.publication-selected').textContent=publicationSelection('');updatePublicationCourses(field);return;\n }\n const b=e.target.closest('[data-publication-mode]');if(!b)return;\n const field=b.closest('.publication-course'),mode=b.dataset.publicationMode;\n for(const x of field.querySelectorAll('[data-publication-mode]'))x.setAttribute('aria-pressed',String(x===b));\n field.querySelector('[data-publication-search-panel]').hidden=mode!=='search';\n field.querySelector('[data-publication-browse-panel]').hidden=mode!=='browse';\n updatePublicationCourses(field);\n});\ndocument.addEventListener('submit',e=>{\n const field=e.target.querySelector('.publication-course');\n if(field&&!field.querySelector('input[name=\"code\"]').value){\n  e.preventDefault();e.stopImmediatePropagation();toast('Choose a course before publishing.');\n }\n},true);\n// The picker keeps a draft until the user confirms it.\nlet pickerBrowse='All',pickerScope='All',pickerCode='';\nfunction pickerScopes(){\n return '<div class=\"picker-scopes\">'+[['All courses','All'],['My courses','My']].map(([label,value])=>\n  '<button type=\"button\" class=\"picker-scope '+(pickerBrowse===value?'current':'')+'\" aria-pressed=\"'+(pickerBrowse===value)+'\" data-act=\"courseScope\" data-value=\"'+value+'\">'+label+'</button>').join('')+'</div>';\n}\nfunction pickerResults(query=''){\n const q=query.trim().toLowerCase(),courses=commerceCourses();\n const matches=c=>[c.code,c.name,c.discipline].join(' ').toLowerCase().includes(q);\n const option=c=>{\n  const selected=pickerScope==='Course'&&pickerCode===c.code;\n  return '<button type=\"button\" class=\"picker-option '+(selected?'current':'')+'\" data-act=\"pickCourse\" data-value=\"'+esc(c.code)+'\" aria-pressed=\"'+selected+'\"><span><b>'+esc(c.code)+'</b><small>'+esc(c.name)+'</small></span></button>';\n };\n const mine=courses.filter(c=>me().courses.includes(c.code)&&matches(c));\n if(pickerBrowse==='My')return mine.map(option).join('')||'<p class=\"muted\">'+(q?'No courses match your search.':'No courses selected yet.')+'</p>';\n const areas=[...new Set(courses.map(c=>c.discipline||'Other'))].sort();\n const sections=areas.map(area=>{\n  const list=courses.filter(c=>(c.discipline||'Other')===area&&matches(c)).sort((a,b)=>a.code.localeCompare(b.code));\n  return list.length?'<details class=\"picker-area\" data-area=\"'+esc(area)+'\" '+((q||list.some(c=>c.code===pickerCode&&pickerScope==='Course'))?'open':'')+'><summary>'+esc(area)+' <small>· '+list.length+'</small></summary>'+list.map(option).join('')+'</details>':'';\n }).join('');\n return (mine.length?'<div class=\"eyebrow\">My courses</div>'+mine.map(option).join(''):'')+\n  (sections?'<div class=\"eyebrow\" style=\"margin-top:14px\">Subject areas</div>'+sections:'<p class=\"muted\">No courses match your search.</p>');\n}\nfunction pickerSummary(){\n if(pickerScope==='Course'){\n  const c=course(pickerCode);return esc(c.code)+' · '+esc(c.name);\n }\n return pickerScope==='My'?'My courses':'All courses';\n}\nfunction showCoursePicker(){\n pickerScope=communitySubject?'Course':communityScope==='My'?'My':'All';\n pickerCode=communitySubject||'';pickerBrowse=pickerScope==='My'?'My':'All';\n modal('Choose a course','<label class=\"field\">Search courses<input id=\"coursePickerSearch\" type=\"search\" placeholder=\"Code, course name or subject area\" autocomplete=\"off\"></label>'+\n  '<div id=\"pickerScopeControls\">'+pickerScopes()+'</div>'+\n  '<div id=\"coursePickerResults\" class=\"picker-results\">'+pickerResults()+'</div>'+\n  '<div class=\"picker-footer\"><div class=\"picker-selection\" aria-live=\"polite\"><small>Selected filter</small><b id=\"pickerSelection\">'+pickerSummary()+'</b></div>'+\n  '<div class=\"actions\">'+btn('Cancel','close','btn')+btn('Confirm','confirmCourseFilter','primary')+'</div></div>');\n setTimeout(()=>$('#coursePickerSearch')?.focus(),0);\n}\nfunction refreshPickerResults(){\n const results=$('#coursePickerResults');if(!results)return;\n const opened=new Set([...results.querySelectorAll('details[open]')].map(d=>d.dataset.area));\n const scroll=results.scrollTop;\n results.innerHTML=pickerResults($('#coursePickerSearch')?.value||'');\n for(const d of results.querySelectorAll('details'))if(opened.has(d.dataset.area))d.open=true;\n results.scrollTop=scroll;\n const summary=$('#pickerSelection');if(summary)summary.innerHTML=pickerSummary();\n}\ndocument.addEventListener('input',e=>{\n if(e.target.id==='coursePickerSearch')$('#coursePickerResults').innerHTML=pickerResults(e.target.value);\n});\ndocument.addEventListener('click',e=>{\n const el=e.target.closest('[data-act]');if(!el)return;\n const a=el.dataset.act;\n if(a==='coursePicker'){showCoursePicker();return}\n if(a==='courseScope'){\n  pickerBrowse=el.dataset.value==='My'?'My':'All';pickerScope=pickerBrowse;pickerCode='';\n  for(const b of $('#pickerScopeControls').querySelectorAll('[data-act=\"courseScope\"]')){\n   const active=b.dataset.value===pickerBrowse;b.classList.toggle('current',active);b.setAttribute('aria-pressed',String(active));\n  }\n  refreshPickerResults();return;\n }\n if(a==='pickCourse'){\n  pickerScope='Course';pickerCode=el.dataset.value;\n  for(const b of $('#coursePickerResults').querySelectorAll('[data-act=\"pickCourse\"]')){\n   const active=b.dataset.value===pickerCode;b.classList.toggle('current',active);b.setAttribute('aria-pressed',String(active));\n  }\n  $('#pickerSelection').innerHTML=pickerSummary();return;\n }\n if(a==='confirmCourseFilter'){\n  communityScope=pickerScope;communitySubject=pickerScope==='Course'?pickerCode:'';\n  closeModal();render();\n }\n});\n"},"notifications.js":{"type":"text/javascript; charset=utf-8","body":"let notificationFilter='All';\nfunction notificationIcon(){\n return '<svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" aria-hidden=\"true\"><path d=\"M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M9 20a3 3 0 0 0 6 0\"/></svg>';\n}\nfunction notificationItems(){return data.user?(data.notifications||[]):[]}\nfunction notificationTime(value){\n const t=Date.parse(value),diff=Date.now()-t;if(!Number.isFinite(t))return '';\n if(diff<60000)return 'Just now';\n if(diff<3600000)return Math.floor(diff/60000)+' min ago';\n if(diff<86400000)return Math.floor(diff/3600000)+' h ago';\n if(diff<7*86400000)return Math.floor(diff/86400000)+' d ago';\n return new Intl.DateTimeFormat(uiLocale(),{timeZone:'Australia/Melbourne',day:'numeric',month:'short',year:'numeric'}).format(new Date(t));\n}\nfunction notificationRow(n){\n const label={reply:'Reply',like:'Like',deadline:'Deadline',change:'Canvas update'}[n.kind]||'Update';\n const tag=['reply','like'].includes(n.kind)?'a':'button';\n const destination=tag==='a'?contentNotificationURL(n):'';\n return '<'+tag+' '+(destination?'href=\"'+esc(destination)+'\" ':'')+'class=\"notification-row '+(n.read?'':'unread')+'\" data-act=\"notificationOpen\" data-value=\"'+esc(n.id)+'\">'+\n  '<span class=\"notification-dot\" aria-label=\"'+(n.read?'Read':'Unread')+'\"></span><span class=\"notification-text\">'+\n  '<small>'+esc(label)+(n.actor?' · '+esc(n.actor):'')+'</small><b>'+esc(n.title)+'</b>'+(n.detail?'<span>'+esc(n.detail)+'</span>':'')+\n  '<small>'+esc(notificationTime(n.created))+'</small></span></'+tag+'>';\n}\nfunction contentNotificationURL(n){\n if(n.kind==='like'&&n.targetKind==='review'){\n  const q=new URLSearchParams({view:'Commerce Hub',item:n.code,section:'Reviews'});\n  return '/?'+q.toString()+'#review-'+encodeURIComponent(n.target);\n }\n if(n.kind==='like'&&n.targetKind==='resource'){\n  const q=new URLSearchParams({view:'Community',item:'resource:'+n.target,from:'/?view=Notifications'});\n  return '/?'+q.toString();\n }\n const q=new URLSearchParams({view:'Community',item:'post:'+n.target,from:'/?view=Notifications'});\n return '/?'+q.toString()+(n.replyId?'#reply-'+encodeURIComponent(n.replyId):'');\n}\nfunction notificationBell(){\n const items=notificationItems(),count=items.filter(n=>!n.read).length;\n return '<div class=\"notification-wrap\" id=\"notification-wrap\"><button class=\"notification-bell\" data-act=\"notificationBell\" aria-label=\"Notifications'+(count?', '+count+' unread':'')+'\" aria-expanded=\"false\" aria-controls=\"notification-menu\">'+notificationIcon()+\n  (count?'<span class=\"notification-count\">'+(count>99?'99+':count)+'</span>':'')+'</button>'+\n  '<div class=\"notification-menu\" id=\"notification-menu\" hidden><div class=\"notification-menu-head\"><b>Notifications</b>'+\n  (count?btn('Mark all read','notificationReadAll','subtle'):'')+'</div>'+\n  (items.length?'<div class=\"notification-menu-list\">'+items.slice(0,5).map(notificationRow).join('')+'</div>':\n   '<p class=\"notification-empty\">'+(data.user?'No notifications yet.':'Sign in to receive notifications.')+'</p>')+\n  '<div class=\"notification-menu-foot\">'+(data.user?btn('View all notifications →','notificationViewAll','subtle'):btn('Sign in','auth','subtle'))+'</div></div></div>';\n}\nfunction notificationPage(){\n const items=notificationItems(),filtered=notificationFilter==='Unread'?items.filter(n=>!n.read):items;\n return header('Notifications','Replies, deadline reminders and calendar updates.',\n  '<div class=\"row\">'+btn('Settings','notificationSettings','btn')+(items.some(n=>!n.read)?btn('Mark all read','notificationReadAll','btn'):'')+'</div>')+\n  (!data.user?'<section class=\"panel\"><p class=\"muted\">Sign in to see your notifications.</p>'+btn('Sign in','auth','primary')+'</section>':\n   '<div class=\"tabs\">'+['All','Unread'].map(t=>btn(t,'notificationFilter',notificationFilter===t?'active':'',t)).join('')+'</div>'+\n   '<section class=\"panel\">'+(filtered.map(notificationRow).join('')||empty(notificationFilter==='Unread'?'No unread notifications.':'No notifications yet.'))+'</section>');\n}\nfunction refreshBell(){\n const wrap=$('#notification-wrap');if(!wrap)return;\n const open=!$('#notification-menu')?.hidden;\n wrap.outerHTML=notificationBell();\n if(open){$('#notification-menu').hidden=false;$('.notification-bell').setAttribute('aria-expanded','true')}\n}\ndocument.addEventListener('click',async e=>{\n const el=e.target.closest('[data-act]'),a=el?.dataset.act,v=el?.dataset.value;\n if(a==='notificationBell'){\n  const menu=$('#notification-menu');menu.hidden=!menu.hidden;el.setAttribute('aria-expanded',String(!menu.hidden));return;\n }\n if(!e.target.closest('.notification-wrap')){\n  const menu=$('#notification-menu');if(menu)menu.hidden=true;\n  $('.notification-bell')?.setAttribute('aria-expanded','false');\n }\n try{\n  if(a==='notificationViewAll'){notificationFilter='All';go('Notifications')}\n  if(a==='notificationFilter'){notificationFilter=v;render()}\n  if(a==='notificationSettings'){page='Settings';detail='';settingsSection='Notifications';render();window.scrollTo(0,0)}\n  if(a==='notificationReadAll'){\n   await action('readNotifications');render();toast('Notifications marked as read');\n  }\n  if(a==='notificationOpen'){\n   const n=notificationItems().find(x=>x.id===v);if(!n)return;\n   if(['reply','like'].includes(n.kind)){\n    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;\n    e.preventDefault();\n    const url=contentNotificationURL(n);\n    history.pushState({from:location.pathname+location.search},'',url);\n    restoreNavigation();render();\n    if(!n.read){try{await action('readNotifications',{id:n.id});refreshBell()}catch(err){toast(err.message)}}\n    return;\n   }\n   if(!n.read)await action('readNotifications',{id:n.id});\n   {\n    if(n.day){calendarSelected=n.day;calendarMonth=n.day.slice(0,7)}\n    go('Dashboard');$('.academic-calendar')?.scrollIntoView({behavior:'smooth',block:'start'});\n   }\n  }\n }catch(err){toast(err.message)}\n});\ndocument.addEventListener('keydown',e=>{\n if(e.key==='Escape'){const menu=$('#notification-menu');if(menu)menu.hidden=true;$('.notification-bell')?.setAttribute('aria-expanded','false')}\n});\n// Refresh the inbox while the page is open without replacing forms in progress.\nlet notificationRefreshRunning=false;\nasync function refreshNotifications(){\n if(!data.user||document.hidden)return;\n if(notificationRefreshRunning)return;\n notificationRefreshRunning=true;\n const owner=data.user.id,generation=sessionGeneration;\n try{\n  const r=await fetch('/api/notifications');if(!r.ok)return;\n  const result=await r.json();if(generation!==sessionGeneration||data.user?.id!==owner)return;data.notifications=result.notifications||[];refreshBell();\n  if(page==='Notifications'&&!$('#dialogs .dialog'))$('#main').innerHTML=notificationPage();\n }catch{}finally{notificationRefreshRunning=false}\n}\nsetInterval(refreshNotifications,30000);\nwindow.addEventListener('focus',refreshNotifications);\ndocument.addEventListener('visibilitychange',refreshNotifications);\n"},"i18n.js":{"type":"text/javascript; charset=utf-8","body":"// Interface translations. User-authored content and official course names remain in their original language.\nconst translations=new Map(`Create account · 1 of 3|创建账号 · 第 1 步，共 3 步\nVerify email · 2 of 3|验证邮箱 · 第 2 步，共 3 步\nSet up account · 3 of 3|设置账号 · 第 3 步，共 3 步\nUniversity email|大学邮箱\nUse your University of Melbourne student email or an approved guest email.|请使用墨大学生邮箱或已获授权的嘉宾邮箱。\nVerification code|验证码\nResend code|重新发送验证码\nChange email|更换邮箱\nVerify code|验证验证码\nUse 8–128 characters. This password is for MelbSync.|请输入 8 至 128 个字符。此密码仅用于 MelbSync。\nEnter a 6-digit code sent to|请输入发送至\n\nSign in to reply.|登录后可以回复。\nSign in to download|登录后下载\nSign in to open resource|登录后打开资料链接\nVerify your email|验证邮箱\nVerification code|验证码\nMelbSync password|MelbSync 密码\nEnter the 6-digit code from your email and your MelbSync password.|输入邮件中的六位验证码和你的 MelbSync 密码。\nEnter verification code|输入验证码\nInvalid or expired code. Request a new code if needed.|验证码错误或已过期，请重新获取。\nCheck your email for the verification code.|请查看邮箱中的验证码。\nIf the account is eligible, a code will be sent.|如果账号符合条件，验证码将发送至邮箱。\nUse your UniMelb student email (@student.unimelb.edu.au). Invited guests may use their approved email.|请使用墨大学生邮箱（@student.unimelb.edu.au）。受邀访客可使用已获授权的邮箱。\nUse your University of Melbourne student email or contact the administrator for access.|请使用墨大学生邮箱，或联系管理员申请访问权限。\nDashboard|首页\nCommerce Hub|商科课程\nCommunity|社区\nOpportunities|职业与活动\nProfile|个人主页\nSettings|设置\nNotifications|通知\nAdmin|管理\nHelp & privacy|帮助与隐私\nFor you|为你推荐\nDiscussions|讨论\nResources|学习资料\nOverview|概览\nActivity|动态\nSaved items|收藏\nAccount|账号\nPrivacy|隐私\nIntegrations|应用连接\nLanguage|语言\nSubjects|课程\nGuides|学习指南\nTeachers|教师\nReports|举报\nAdministration|管理后台\nWORKSPACE|工作台\nMY COURSES|我的课程\nLocal account|本地账号\nGuest workspace|访客工作区\nYour dashboard|学习首页\nSchedule|课表\nMy timetable|我的课表\nCampus map|校园地图\nParkville|Parkville 校区\nDay|日\nWeek|周\nFixed timetable · imported schedule|固定课表 · 已导入\nImport timetable|导入课表\nFind a building|查找教学楼\nBuilding details|楼栋详情\nBuilding|楼栋\nOfficial campus map|官方校园地图\nBetween classes|课间路线\nWalking directions|步行路线\nTime conflict|时间冲突\nTravel warning|路程提醒\nWalking time unavailable|暂无步行时间\nSame building · allow time to change rooms|同一栋楼 · 请预留换教室时间\nNo classes imported for this day.|当天暂无导入的课程。\nNo consecutive classes for this day.|当天暂无连续课程。\nIn progress|上课中\nNext class|下一节课\nAcademic Calendar|学业日历\nStudy planning|学习规划\nManual event|手动添加事项\n+ Manual event|+ 添加事项\nImport exam ICS|导入考试日历\nCanvas settings|Canvas 设置\nConnect Canvas|连接 Canvas\nCanvas connected|Canvas 已连接\nCanvas not connected|尚未连接 Canvas\nSync now|立即同步\nMark reviewed|标为已查看\nToday|今天\nComing up|即将到来\nAll day|全天\nAssignment|作业\nQuiz|测验\nExam / test|考试\nEvent|事项\nManual|手动添加\nExam import|考试导入\nYour course discussions|你的课程讨论\nView all →|查看全部 →\nFollow courses to see related discussions.|关注课程后可查看相关讨论。\nSearch courses, discussions, resources…|搜索课程、讨论、资料…\nSearch workspace|搜索工作台\nSearch results|搜索结果\nSearch|搜索\nCourses|课程\nCourse|课程\nCourse details|课程详情\nCourse (optional)|课程（选填）\nAll courses|全部课程\nMy courses|我的课程\nCourse ▾|选择课程 ▾\nChoose a course|选择课程\nSearch courses|搜索课程\nSearch course code or name|搜索课程代码或名称\nCode, course name or subject area|课程代码、名称或专业方向\nSubject areas|专业方向\nSubject area|专业方向\nAll subjects|全部课程\nAll types|全部类型\nType|类型\nQuestion|问题\nStudy buddy|寻找学习搭子\nStudy advice|学习建议\nTeacher advice|教师建议\nGeneral advice|通用建议\nCourse experience|课程体验\nPoll|投票\nAnonymous poll|匿名投票\nStudent notes|学生笔记\nLecture|讲座课件\nTutorial|辅导课资料\nSample / exam|样题 / 考试\nCheatsheet|速查清单\nOther|其他\nSubject overview|课程概览\nSubject overview · 2027|课程概览 · 2027\nSubject focus|课程重点\nAvailability|开课安排\nCredit points|学分\nPrerequisites|先修要求\nCorequisites|同修要求\nWeekly contact hours|每周接触课时\nAssessment breakdown|考核构成\nPass/fail subject|通过 / 不通过制课程\n2027 University Handbook|2027 墨大 Handbook\nIndependent reference|独立参考来源\nChinese overview|中文概览\nFocus summaries are editorial. Offering and assessment fields use an independent 2027 Handbook reference; confirm your offering in the official Handbook.|课程重点为编辑整理；开课与考核信息来自独立整理的 2027 Handbook 参考数据，请在官方 Handbook 核对具体开课安排。\nNo assessment breakdown listed for a 2027 offering.|参考数据未列出 2027 开课的考核构成。\nNo 2027 reference available. Check the official Handbook.|暂无 2027 参考资料，请查看官方 Handbook。\nStudy guide|学习指南\nStudy Guide|学习指南\nPractice material|练习资料\nExternal link|外部链接\nAll levels|全部级别\nLevel|级别\nAll|全部\nNewest|最新\nNewest first|按最新排序\nMost replies|回复最多\nUnread|未读\nSearch community|搜索社区\n+ Add subject|+ 添加课程\n+ New poll|+ 新建投票\n+ Teacher advice|+ 教师建议\n+ New post|+ 发布讨论\n+ Share resource|+ 分享资料\nNew post|发布讨论\nNew discussion|发布讨论\nDiscussion|讨论\nDiscussions ·|讨论 ·\nResources ·|资料 ·\nPolls ·|投票 ·\nCommerce subjects ·|商科课程 ·\nOpportunities ·|职业与活动 ·\nTitle|标题\nSemester|学期\nSemester (optional)|学期（选填）\nSemester and year|学期和年份\nAdvice|建议\nPublish advice|发布建议\nPublish|发布\nShare|分享\nShare a resource|分享资料\nDescription or original notes|描述或原创笔记\nSource / author (optional)|来源 / 作者（选填）\nSource / author|来源 / 作者\nPublic link (optional)|公开链接（选填）\nPublic link|公开链接\nOriginal attachment (optional, up to 2 MB)|原创附件（选填，最大 2 MB）\nI have permission to share this material.|我有权分享这些资料。\nYour reply|你的回复\nAdd reply|发送回复\nReplies|回复\nReport|举报\nReport content|举报内容\nReason|原因\nSave|收藏\nSaved ✓|已收藏 ✓\nEdit|编辑\nDelete|删除\nCancel|取消\nSave changes|保存修改\nChanges saved|修改已保存\nSign in|登录\nSign out|退出登录\nCreate account|创建账号\nSign in / Create account|登录 / 创建账号\nSign in or create account|登录或创建账号\nDisplay name|显示名称\nEmail|邮箱\nPassword|密码\nForgot password|忘记密码\nResend verification|重发验证邮件\nChange password|修改密码\nCurrent password|当前密码\nNew password|新密码\nReset password|重置密码\nEdit profile|编辑个人主页\nEdit about|编辑个人简介\nAbout|个人简介\nStudy profile|学习信息\nEdit study profile|编辑学习信息\nDegree|学位\nMajor|专业\nYear|年级\nYear level|年级\nHeadline|个人标语\nCareer interests|职业兴趣\nMy courses|我的课程\nEdit my courses|编辑我的课程\nSelected courses|已选课程\nNo courses selected|尚未选择课程\nNo matching courses.|没有匹配的课程。\nNo courses match your search.|没有找到匹配的课程。\nNo courses added yet.|尚未添加课程。\nView profile|查看个人主页\nRecent contributions|近期贡献\nMy contributions|我的贡献\nView activity →|查看动态 →\nResource|资料\nReview|评价\nReviews|评价\nWrite review|撰写评价\nReview a course|评价课程\nYour course experience|你的课程体验\nDifficulty|难度\nWorkload|学习负担\nOverall|总体评价\nAssessment & teaching|考核与教学\nSubject overview|课程概览\nStudent experience|学生体验\nStudent reviews|学生评价\nOpen official Handbook|打开官方课程手册\nOpen subject in University Handbook|在大学课程手册中查看\nCourse details|课程详情\nAccount & privacy|账号与隐私\nPrivacy settings saved|隐私设置已保存\nNotification settings saved|通知设置已保存\nProfile updated|个人资料已更新\nNotifications settings|通知设置\nProfile visibility|个人资料可见性\nMake my member profile visible|公开我的个人资料\nShow reply notifications in Notifications|在通知中心显示回复提醒\nEnable local administrator|启用本地管理员\nManage workspace|管理工作区\nConnected · Read-only calendar sync|已连接 · 只读日历同步\nSync now|立即同步\nReplace link|替换链接\nDisconnect|断开连接\nCanvas calendar|Canvas 日历\nConnect Canvas Calendar|连接 Canvas 日历\nCanvas iCal subscription URL|Canvas iCal 订阅链接\nConnect and sync|连接并同步\nEnable browser reminders|启用浏览器提醒\nTurn off browser reminders|关闭浏览器提醒\nBrowser reminders off|浏览器提醒已关闭\nBrowser reminders enabled|浏览器提醒已启用\nMark all read|全部标为已读\nView all notifications →|查看全部通知 →\nNo notifications yet.|暂无通知。\nNo unread notifications.|暂无未读通知。\nReply|回复\nDeadline|截止提醒\nCanvas update|Canvas 更新\nDue within 1 hour|1 小时内截止\nDue within 24 hours|24 小时内截止\nDeadline passed|已过截止时间\nJust now|刚刚\nResults appear after at least 3 votes.|至少有 3 票后显示统计。\nNew anonymous poll|新建匿名投票\nQuestion|问题\nClosing time (optional)|截止时间（选填）\nPublish poll|发布投票\nSubmit anonymous vote|匿名投票\nUpdate vote|修改投票\nResults|结果\nVoting closed.|投票已结束。\nDelete poll|删除投票\nGrant teacher access|授予教师权限\nTeacher access|教师权限\n+ Grant access|+ 授予权限\nRegistered account email|已注册账号邮箱\nGrant access|授予权限\nRevoke|撤销\nNo teacher accounts yet.|暂无教师账号。\nSearch courses or course name|搜索课程\nNo posts yet.|暂无帖子。\nNo replies yet.|暂无回复。\nNo reviews yet.|暂无评价。\nNo resources yet.|暂无资料。\nNo discussions match.|没有匹配的讨论。\nNo resources match.|没有匹配的资料。\nNo matching activity.|暂无匹配的动态。\nNo published activity yet.|暂无发布记录。\nNo saved items in this category.|此分类暂无收藏。\nNo courses.|暂无课程。\nNo discussions.|暂无讨论。\nNo resources.|暂无资料。\nNo polls.|暂无投票。\nNo opportunities.|暂无机会。\nNo guides yet.|暂无指南。\nNo pending reports.|暂无待处理举报。\nEdit information|编辑信息\n+ Guide|+ 新建指南\nStudy guides|学习指南\nGuide title|指南标题\nEdit study guide|编辑学习指南\nSubject information|课程信息\nCurate subject information|整理课程信息\nStudy period and year|学期与年份\nTeaching information|教学信息\nAssessment and weights|考核与占比\nOfficial source URL|官方来源链接\nSource checked|来源核查日期\nContent reports|内容举报\nDismiss|忽略\nHide content|隐藏内容\nOpportunity management|机会管理\nManage listings|管理机会条目\n+ New listing|+ 新建条目\nDetails|详情\nDetails →|查看详情 →\nExplore →|探索 →\nCategory|类别\nOrganisation|机构\nArea|方向\nSource URL|来源链接\nListing label|条目标记\nEligibility notes|资格说明\nApplication deadline|申请截止\nEvent date|活动日期\nSource last checked|来源核查日期\nNew poll|新建投票\nImport fixed timetable|导入固定课表\nImport schedule|导入课表\nInsert example CSV|插入 CSV 示例\nFind a building|查找楼栋\nAdd deadline|添加截止事项\nDue date and time|截止日期和时间\nRemove event|移除事项\nRemove exam|移除考试\nImport exam calendar|导入考试日历\nClear existing exam import|清除已导入考试\nCanvas calendar settings|Canvas 日历设置\nEdit profile|编辑个人资料\nSave changes|保存修改\nOpen profile|打开个人主页\nOpen dashboard|打开首页\nExplore discussions|浏览讨论\nEnable|启用\nLocal administrator key|本地管理员密钥\n← All courses|← 全部课程\n← Commerce Hub|← 商科课程\nOpen Discussions →|打开讨论 →\nOpen Resources →|打开资料 →\nAsk the community|询问社区\nView reviews →|查看评价 →\nAll semesters|全部学期\nStudy profile|学习信息\nAccount preferences|账号偏好\nSettings & privacy|设置与隐私\nAccepted answer|已采纳答案\nAccept answer|采纳答案\nUnaccept answer|取消采纳\nAnswer accepted|答案已采纳\nAcceptance removed|已取消采纳\nAnswered|已回答\nUnanswered|未采纳\nQuestions|问答状态\nCommunity contributions|社区贡献\nDiscussions|讨论\nAnswers|回答\nAccepted answers|已采纳回答\nShared resources|分享资料\nHelpful reactions|有帮助反馈\nPublic contributions only.|仅统计公开贡献。\nPinned|已置顶\nPin|置顶\nUnpin|取消置顶\nNo unread conversations.|没有未读会话。\nReport issue|反馈问题\nReport resource issue|反馈资料问题\nBroken link|链接失效\nOutdated|内容过时\nPrevious versions|历史版本\nUseful for your courses|与你课程相关的资料\nIssue sent for review|问题已提交审核\n`.trim().split('\\n').map(line=>{const i=line.indexOf('|');return [line.slice(0,i),line.slice(i+1)]}));\nlet uiLanguage='en';\ntry{uiLanguage=localStorage.getItem('melbsync-language')==='zh'?'zh':'en'}catch{}\nfunction uiLocale(){return uiLanguage==='zh'?'zh-CN':'en-AU'}\nfunction translateUI(value,lang=uiLanguage){\n if(lang!=='zh'||typeof value!=='string')return value;\n const direct=translations.get(value);if(direct)return direct;\n const replacements=[\n  [/\\b(\\d+) replies\\b/g,'$1 条回复'],\n  [/\\b(\\d+) student reviews\\b/g,'$1 条学生评价'],\n  [/\\b(\\d+) anonymous votes\\b/g,'$1 票匿名投票'],\n  [/\\b(\\d+) posts\\b/g,'$1 篇帖子'],\n  [/^Open · (\\d+) new$/g,'打开 · $1 条新消息'],\n  [/^Created by /g,'创建者 · '],\n  [/^Overall (?=\\d)/g,'总评 '],\n  [/ · Difficulty (?=\\d)/g,' · 难度 '],\n  [/ · Workload (?=\\d)/g,' · 工作量 ']\n ];\n let formatted=value;for(const [pattern,replacement] of replacements)formatted=formatted.replace(pattern,replacement);\n if(formatted!==value)return formatted;\n if(value.startsWith('Meeting preferences · '))return '交流偏好 · '+value.slice(22).split(', ').map(v=>translations.get(v)||v).join('、');\n if(value.endsWith(' · Melbourne time'))return value.slice(0,-17)+' · 墨尔本时间';\n let m;\n if((m=/^Level (\\d+)$/.exec(value)))return '级别 '+m[1];\n if((m=/^(\\d+) selected$/.exec(value)))return '已选择 '+m[1]+' 门';\n if((m=/^(\\d+) replies$/.exec(value)))return m[1]+' 条回复';\n if((m=/^(\\d+) min ago$/.exec(value)))return m[1]+' 分钟前';\n if((m=/^(\\d+) h ago$/.exec(value)))return m[1]+' 小时前';\n if((m=/^(\\d+) d ago$/.exec(value)))return m[1]+' 天前';\n if((m=/^(Courses|Discussions|Resources|Replies|Polls|Opportunities|Commerce subjects) · (\\d+)$/.exec(value)))return (translations.get(m[1])||m[1])+' · '+m[2];\n if((m=/^In (\\d+) days$/.exec(value)))return m[1]+' 天后';\n if((m=/^Year (\\d+)$/.exec(value)))return m[1]+' 年级';\n return value;\n}\nfunction languageSelect(){\n return '<select class=\"language-select\" data-lang-select aria-label=\"Language\"><option value=\"en\" '+(uiLanguage==='en'?'selected':'')+'>EN</option><option value=\"zh\" '+(uiLanguage==='zh'?'selected':'')+'>中文</option></select>';\n}\nconst textOrigins=new WeakMap(),attrOrigins=new WeakMap();\nconst skipTranslation='script,style,svg,code,pre,[contenteditable],[data-i18n-skip],.itemtitle,.prose,.profile-monogram,.avatar,.notification-text,.picker-option,.course-option,.code';\nfunction translateNode(node){\n if(node.nodeType===3){\n  const parent=node.parentElement;if(!parent||parent.closest(skipTranslation))return;\n  if(parent.tagName==='OPTION'&&!parent.hasAttribute('value'))parent.value=node.nodeValue.trim();\n  const current=node.nodeValue,prior=textOrigins.get(node);\n  const source=prior&&current===prior.output?prior.source:current;\n  const trimmed=source.trim();if(!trimmed)return;\n  const translated=translateUI(trimmed),output=source.replace(trimmed,translated);\n  textOrigins.set(node,{source,output});if(current!==output)node.nodeValue=output;\n  return;\n }\n if(node.nodeType!==1||node.matches(skipTranslation))return;\n let attrs=attrOrigins.get(node);if(!attrs){attrs={};attrOrigins.set(node,attrs)}\n for(const attr of ['placeholder','aria-label','title']){\n  if(!node.hasAttribute(attr))continue;\n  const current=node.getAttribute(attr),prior=attrs[attr],source=prior&&current===prior.output?prior.source:current;\n  const output=translateUI(source);attrs[attr]={source,output};if(current!==output)node.setAttribute(attr,output);\n }\n if(node.tagName==='TEXTAREA')return;\n for(const child of [...node.childNodes])translateNode(child);\n}\nfunction applyLanguage(){\n document.documentElement.lang=uiLanguage==='zh'?'zh-CN':'en';\n for(const el of document.querySelectorAll('[data-ui-bilingual]'))el.textContent=uiLanguage==='zh'?el.dataset.zh:el.dataset.en;\n for(const el of document.querySelectorAll('[data-ui-dashboard-date]'))el.textContent=dateLabel()+' · Melbourne time';\n for(const el of document.querySelectorAll('[data-ui-month]')){\n  el.textContent=new Intl.DateTimeFormat(uiLocale(),{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(el.dataset.uiMonth+'-01T12:00:00Z'));\n }\n for(const [i,el] of [...document.querySelectorAll('.cal-weekday')].entries())el.textContent=(uiLanguage==='zh'?['一','二','三','四','五','六','日']:['M','T','W','T','F','S','S'])[i%7];\n translateNode(document.body);\n for(const el of document.querySelectorAll('[data-lang-select]'))el.value=uiLanguage;\n}\nfunction setUILanguage(lang){\n uiLanguage=lang==='zh'?'zh':'en';\n try{localStorage.setItem('melbsync-language',uiLanguage)}catch{}\n applyLanguage();\n}\ndocument.addEventListener('change',e=>{if(e.target.matches('[data-lang-select]'))setUILanguage(e.target.value)});\nwindow.addEventListener('storage',e=>{if(e.key==='melbsync-language')setUILanguage(e.newValue)});\ndocument.addEventListener('DOMContentLoaded',()=>{\n applyLanguage();\n const observer=new MutationObserver(records=>{\n  for(const record of records){\n   if(record.type==='characterData')translateNode(record.target);\n   else if(record.type==='attributes')translateNode(record.target);\n   else for(const node of record.addedNodes)translateNode(node);\n  }\n });\n observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title']});\n});\n\nfor(const [key,value] of Object.entries({\n \"Mon\": \"周一\",\n \"Tue\": \"周二\",\n \"Wed\": \"周三\",\n \"Thu\": \"周四\",\n \"Fri\": \"周五\",\n \"Sat\": \"周六\",\n \"Sun\": \"周日\",\n \"Monday\": \"星期一\",\n \"Tuesday\": \"星期二\",\n \"Wednesday\": \"星期三\",\n \"Thursday\": \"星期四\",\n \"Friday\": \"星期五\",\n \"Saturday\": \"星期六\",\n \"Sunday\": \"星期日\",\n \"Lecture\": \"讲座\",\n \"Tutorial\": \"辅导课\",\n \"Workshop\": \"工作坊\",\n \"Class\": \"课程\",\n \"Accounting\": \"会计\",\n \"Finance\": \"金融\",\n \"Economics\": \"经济学\",\n \"Business Analytics\": \"商业分析\",\n \"Actuarial Studies\": \"精算学\",\n \"Management\": \"管理学\",\n \"Marketing\": \"市场营销\",\n \"Business Law\": \"商法\",\n \"International Business\": \"国际商务\",\n \"Commerce Core\": \"商科核心课程\",\n \"Consulting\": \"咨询\",\n \"Law\": \"法律\",\n \"Other\": \"其他\",\n \"Jobs\": \"招聘\",\n \"Clubs\": \"社团\",\n \"Events\": \"活动\",\n \"Competitions\": \"比赛\",\n \"Listing\": \"条目\",\n \"All commerce\": \"全部商科方向\",\n \"Following ✓\": \"已关注 ✓\",\n \"+ Follow subject\": \"+ 关注课程\",\n \"+ Follow course\": \"+ 关注课程\",\n \"Follow course\": \"关注课程\",\n \"Following\": \"已关注\",\n \"Semester 1 2027\": \"2027 年第一学期\",\n \"No curated information yet.\": \"暂无整理的信息。\",\n \"Explore commerce subjects and student reviews.\": \"浏览商科课程并查看学生评价。\",\n \"Explore discussions, anonymous polls and learning resources.\": \"浏览讨论、匿名投票和学习资料。\",\n \"Manage MelbSync content and community settings.\": \"管理 MelbSync 内容和社区设置。\",\n \"Manage your account and preferences.\": \"管理账号和偏好设置。\",\n \"Choose the interface language for this browser.\": \"选择当前浏览器的界面语言。\",\n \"How MelbSync works and how your information is used.\": \"了解 MelbSync 的使用方式和信息处理方式。\",\n \"Replies, deadline reminders and calendar updates.\": \"回复、截止提醒和日历更新。\",\n \"Sign in to see your notifications.\": \"登录后查看通知。\",\n \"Sign in to receive notifications.\": \"登录后接收通知。\",\n \"Sign in to manage notifications.\": \"登录后管理通知。\",\n \"Sign in to manage your account across devices.\": \"登录后可跨设备管理账号。\",\n \"Connect your private Canvas iCal feed to import deadlines.\": \"连接私人 Canvas iCal 订阅以导入截止事项。\",\n \"Connected · Read-only calendar sync\": \"已连接 · 只读日历同步\",\n \"Your name, major, headline, bio and photo appear on your member profile when enabled. Published posts still show your display name.\": \"开启后，姓名、专业、标语、简介和照片会显示在个人主页。已发布的帖子仍会显示你的名称。\",\n \"Email, timetable and saved items remain private. University enrolment is not verified.\": \"邮箱、课表和收藏保持私密。网站尚未核实大学学籍。\",\n \"Verify the teacher’s identity before granting access to their registered account.\": \"请先核实教师身份，再向其已注册账号授予权限。\",\n \"Verify the teacher’s identity before granting access.\": \"请先核实教师身份，再授予权限。\",\n \"Share general study or exam guidance. Choose a course only if the advice is specific to it.\": \"可分享通用学习或考试建议。若建议针对某门课，可选择该课程。\",\n \"What mark did you receive?\": \"你获得了多少分？\",\n \"Explore commerce careers, clubs and events.\": \"探索商科职业机会、社团和活动。\",\n \"Explore subject information and manage your course list.\": \"浏览课程信息并管理课程列表。\",\n \"Manage your study background and followed courses.\": \"管理学习信息和关注的课程。\",\n \"Follow courses to see related discussions.\": \"关注课程后可查看相关讨论。\",\n \"Lecture notes, tutorials, practice materials and public learning links.\": \"浏览讲座课件、辅导课资料、练习资料和公开学习链接。\",\n \"Student notes, study guides and public learning links.\": \"学生笔记、学习指南和公开学习链接。\",\n \"Add your courses to your profile to see matching content.\": \"在个人主页添加课程后可查看相关内容。\",\n \"Add a short introduction to share your study interests.\": \"添加简短介绍，分享你的学习兴趣。\",\n \"Save discussions, resources and opportunities to find them here.\": \"收藏讨论、资料和机会后可在此查看。\",\n \"Sign in to share and save across devices\": \"登录后可跨设备分享和保存\",\n \"Guest workspace · Sample timetable and content.\": \"访客工作区 · 示例课表和内容。\",\n \"Travel warnings use a rough distance estimate, not a walking route. Check the official map for entrances and actual travel time.\": \"路程提醒依据距离估算。请查看官方地图确认入口和实际步行时间。\",\n \"Open the official map for this building.\": \"请打开官方地图查看该楼栋。\",\n \"Check the Handbook for the current year’s description, prerequisites and availability.\": \"请在大学课程手册中核对当年的介绍、先修要求和开课情况。\",\n \"No curated information yet. Check the current Handbook and LMS for assessment weights and teaching staff.\": \"暂无整理的信息。请在最新课程手册和 LMS 中查看考核占比和教学人员。\",\n \"No study guide yet. Check the Handbook for the current subject outline.\": \"暂无学习指南，请查看大学课程手册中的课程大纲。\",\n \"Historical information only. Check the current Handbook for this semester.\": \"仅供历史参考，请核对本学期的课程手册。\",\n \"Administrator-maintained information. Confirm your current offering in the Handbook.\": \"由管理员维护，请在大学课程手册中确认当前开课信息。\",\n \"Check the official source for eligibility, including international student requirements.\": \"请查看官方来源确认资格，包括国际学生要求。\",\n \"Use at least 8 characters for your password.\": \"密码至少需要 8 个字符。\",\n \"Use at least 8 characters. Other sessions will be signed out.\": \"密码至少需要 8 个字符，其他登录会话将退出。\",\n \"Discuss concepts and study methods. Do not share restricted assessment answers or personal attacks.\": \"请讨论知识和学习方法，勿分享受限考核答案或进行人身攻击。\",\n \"Votes are anonymous to other users. One vote per account. Results appear after 3 votes. Avoid asking for identifying details.\": \"其他用户无法看到个人投票。每个账号限一票，满 3 票后显示结果。请勿收集身份信息。\",\n \"In Canvas, open Calendar → Calendar Feed, then copy the iCal URL. Use the University of Melbourne Canvas link. Never paste your university password.\": \"在 Canvas 的日历中打开 Calendar Feed，复制墨大的 iCal 链接。请勿输入大学密码。\",\n \"The link is a private access key. MelbSync encrypts it on the server and uses it only for read-only calendar sync.\": \"该链接是私密访问密钥。MelbSync 在服务器上加密保存，仅用于只读日历同步。\",\n \"Choose an ICS file under 1 MB\": \"请选择小于 1 MB 的 ICS 文件\",\n \"Delete this item permanently?\": \"确定永久删除此内容？\",\n \"Delete this poll and its votes?\": \"确定删除此投票及其结果？\",\n \"Disconnect Canvas and remove its synced events? Manual events will remain.\": \"确定断开 Canvas 并移除同步事项？手动事项会保留。\",\n \"Remove all imported exam events?\": \"确定移除全部导入的考试事项？\",\n \"Revoke teacher access?\": \"确定撤销教师权限？\",\n \"Notifications marked as read\": \"通知已标为已读\",\n \"Notifications were not enabled\": \"未启用通知\",\n \"Course list updated\": \"课程列表已更新\",\n \"Password updated\": \"密码已更新\",\n \"Administrator enabled\": \"管理员权限已启用\",\n \"Teacher access updated\": \"教师权限已更新\",\n \"Poll published\": \"投票已发布\",\n \"Vote saved\": \"投票已保存\",\n \"Poll deleted\": \"投票已删除\",\n \"Item deleted\": \"内容已删除\",\n \"Report resolved\": \"举报已处理\",\n \"Canvas disconnected\": \"Canvas 已断开\",\n \"Canvas calendar connected\": \"Canvas 日历已连接\",\n \"Canvas calendar synced\": \"Canvas 日历已同步\",\n \"Search discussions by topic or subject\": \"按主题或课程搜索讨论\",\n \"Search resources by topic or subject\": \"按主题或课程搜索资料\",\n \"Search community by topic or subject\": \"按主题或课程搜索社区\",\n \"Code, course name or subject area\": \"课程代码、名称或专业方向\",\n \"Sign in to save shared changes\": \"登录后可保存共享内容\",\n \"Teacher access required\": \"需要教师权限\",\n \"Administrator access required\": \"需要管理员权限\",\n \"Account not found\": \"未找到该账号\",\n \"Complete the post fields\": \"请填写完整的讨论信息\",\n \"No courses added\": \"尚未添加课程\",\n \"No matching buildings.\": \"没有匹配的楼栋。\",\n \"No matching commerce subjects.\": \"没有匹配的商科课程。\",\n \"No matching opportunities. Try another category or search.\": \"没有匹配的机会，请更换类别或搜索词。\",\n \"Search titles, topics or course codes\": \"搜索标题、主题或课程代码\",\n \"No reviews for this selection.\": \"此筛选下暂无评价。\",\n \"Search courses or course codes\": \"搜索课程名称或代码\",\n \"Profile photo (PNG or JPEG, up to 256 KB)\": \"头像（PNG 或 JPEG，最大 256 KB）\",\n \"Remove photo\": \"移除照片\",\n \"Choose a PNG or JPEG under 256 KB\": \"请选择小于 256 KB 的 PNG 或 JPEG 图片\",\n \"Search course selection\": \"搜索课程\",\n \"Options, one per line\": \"选项，每行一个\",\n \"Closing time\": \"截止时间\",\n \"Settings sections\": \"设置分类\",\n \"Filter by course\": \"按课程筛选\",\n \"Filter subject\": \"筛选课程\",\n \"Search courses and resources\": \"搜索课程和资料\",\n \"University Handbook\": \"大学课程手册\",\n \"Independent reference\": \"独立参考\",\n \"Teaching information\": \"教学信息\",\n \"Assessment breakdown\": \"考核构成\",\n \"Independent study guide\": \"独立学习指南\",\n \"No curated information\": \"暂无整理信息\",\n \"No events on this day.\": \"当天没有事项。\",\n \"No upcoming events. Connect Canvas or add a manual event.\": \"暂无即将到来的事项，请连接 Canvas 或手动添加。\"\n}))translations.set(key,value);\n\nfor(const [key,value] of Object.entries({\n 'Melbourne time':'墨尔本时间',\n 'Recommended activity':'推荐动态',\n 'Explore commerce':'探索商科',\n 'Your courses':'你的课程',\n 'Your discipline':'你的专业方向',\n '← Back to discussions':'← 返回讨论',\n '← Back to resources':'← 返回资料',\n '← Back to for you':'← 返回为你推荐',\n '← Back to Community':'← 返回社区',\n '← Back to Dashboard':'← 返回首页',\n '← Back to Commerce Hub':'← 返回商科课程',\n 'Options, one per line':'选项，每行一个',\n 'Due today':'今天截止',\n 'Tomorrow':'明天',\n 'Recent deadline changes':'最近截止时间变更'\n}))translations.set(key,value);\nfor(const [key,value] of Object.entries({\n 'Share resource':'分享资料',\n 'No matching discussions. Try All or a different search.':'没有匹配的讨论，请选择全部或更换搜索词。',\n 'Post not found.':'未找到帖子。',\n 'Open':'打开',\n 'No matching resources.':'没有匹配的资料。',\n 'Resource not found.':'未找到资料。',\n 'Your profile':'你的个人主页',\n 'Add a missing subject':'添加缺失课程',\n 'Subject code':'课程代码',\n 'Subject name':'课程名称',\n 'Discipline':'专业方向',\n 'Expired / archived':'已过期 / 已归档',\n 'Add deadline to dashboard':'添加截止提醒到首页',\n 'Administrator access required.':'需要管理员权限。',\n '← Opportunities':'← 返回职业与活动',\n 'Poll not found.':'未找到投票。',\n 'Sign in to vote':'登录后投票',\n 'This profile is private or unavailable.':'该个人主页为私密或暂不可用。',\n 'Set new password':'设置新密码',\n 'No subjects.':'暂无课程。',\n '← Back to Profile':'← 返回个人主页',\n '← Back to Dashboard':'← 返回首页',\n '← Back to Opportunities':'← 返回职业与活动'\n}))translations.set(key,value);\nfor(const [key,value] of Object.entries({\n 'Assessment methods':'考核方式',\n 'Weights and tasks vary by year and study period. See Assessment in the Handbook.':'考核占比和任务随年份及学期变化，请查看课程手册的考核部分。',\n 'Teaching staff':'教学人员',\n 'Check the Handbook or your LMS for the current coordinator and teaching team.':'请在课程手册或 LMS 中查看当前课程负责人和教学团队。',\n 'Subject discussions':'课程讨论',\n 'Subject resources':'课程资料',\n 'Download attachment':'下载附件',\n 'Major or discipline':'专业或方向',\n 'Current courses':'当前课程',\n 'Save profile':'保存个人资料',\n 'Use the key in data/admin-key on the server computer.':'请使用服务器电脑上 data/admin-key 中的密钥。',\n 'Community entries are unverified. Check the official Handbook before submitting.':'社区信息未经核实，提交前请查看官方课程手册。',\n 'Eligibility':'申请资格',\n 'Saved opportunities':'收藏的机会',\n 'Description':'介绍',\n 'Your subscription URL is stored privately and is never displayed.':'你的订阅链接会私密保存，不会显示。',\n 'Exam calendar file':'考试日历文件',\n 'Browser reminders are unavailable in this browser.':'当前浏览器不支持提醒。',\n 'Contributions':'贡献',\n 'Getting started':'开始使用',\n 'Add your major and current subjects to personalise recommendations.':'添加专业和当前课程以获取个性化推荐。',\n 'Ask a question, vote in a poll or share resources you have permission to distribute.':'提出问题、参与投票，或分享你有权分发的资料。',\n 'Community guidelines':'社区守则',\n 'Related activity':'相关动态',\n 'Course questions and discussion':'课程问题与讨论',\n 'Shared learning resources':'共享学习资料',\n 'Subject':'课程',\n 'Curated subject information':'整理的课程信息',\n 'Assessment':'考核',\n 'Content':'内容'\n}))translations.set(key,value);\nfor(const [key,value] of Object.entries({\n 'Oldest':'最早',\n 'Sort':'排序',\n 'Sort results':'排序结果',\n 'No courses match your search.':'没有匹配的课程。'\n}))translations.set(key,value);\nfor(const [key,value] of Object.entries({\n 'Selected filter':'已选筛选',\n 'Confirm':'确定',\n 'Cancel':'取消',\n 'No courses selected yet.':'尚未选择课程。'\n}))translations.set(key,value);\nfor(const [key,value] of Object.entries({\n '1. Set up your profile':'1. 设置个人主页',\n '2. Connect your calendar':'2. 连接日历',\n '3. Explore the community':'3. 探索社区',\n 'Sign in, then connect your private Canvas iCal link from the Dashboard. You can disconnect it at any time.':'登录后，在首页连接私人 Canvas iCal 链接。你可以随时断开连接。',\n 'Your email, timetable, saved items and calendar subscription are private to your account. Your subscription link is encrypted on the server. Profile visibility is optional.':'邮箱、课表、收藏和日历订阅仅你可见。订阅链接在服务器上加密保存。个人主页可自行选择是否公开。',\n 'Posts, replies, reviews and shared resources show your display name unless you choose anonymous identity. Anonymous identities use a stable pseudonym. Administrators can identify the account when needed. Avoid posting personal details or restricted assessment material. Browser notifications may show event titles on your device.':'帖子、回复、评价和资料默认显示昵称，也可选择匿名身份。匿名使用固定化名，管理员在需要时可识别账号。请勿发布个人信息或受限考核材料。浏览器通知可能显示事项名称。',\n 'MelbSync is an independent student project. Check the University Handbook, Canvas and my.unimelb for authoritative information.':'MelbSync 是独立学生项目。权威信息请查阅大学课程手册、Canvas 和 my.unimelb。',\n 'Be respectful, credit sources and share only material you are authorised to share. Use Report on a post or resource to flag inappropriate content for an administrator.':'请尊重他人、注明来源，仅分享获授权的资料。可举报帖子或资料，交由管理员处理。',\n 'Private contact':'私密联系',\n 'Select a contributor’s name to request friendship or send a private message request. Requests require acceptance. Manage contact permissions and blocked contacts in Settings → Privacy.':'点击作者昵称可申请好友或发送私信请求。请求需要对方接受。可在设置 → 隐私管理联系权限和屏蔽名单。',\n 'Messages':'私信','Requests':'请求','Friends':'好友',\n 'Private conversations and requests.':'私密对话与请求。',\n 'Sign in to use private messages.':'登录后使用私信。',\n 'Loading messages…':'正在加载私信…',\n 'Message':'消息','Send message':'发送消息','Send':'发送',\n 'No conversations yet.':'暂无对话。','No requests yet.':'暂无请求。','No friends yet.':'暂无好友。',\n 'Friend request':'好友申请','Message request':'私信请求','Accept':'接受','Decline':'拒绝','Pending':'待处理',\n 'View contact':'查看名片','Contact':'联系人','Anonymous identity':'匿名身份','Member':'成员',\n 'Add friend':'添加好友','Request message':'申请私信','Open conversation':'打开对话','Request pending':'请求待处理',\n 'Block':'屏蔽','Report':'举报','Block this person?':'确定屏蔽此人？','Contact blocked':'已屏蔽此人',\n 'Report contact':'举报联系人','Submit report':'提交举报','Report submitted':'举报已提交',\n 'Use anonymous identity':'使用匿名身份','Post as anonymous':'匿名发布',\n 'Your public name and profile will be hidden. Administrators can still identify the account if needed.':'公开昵称和个人主页将被隐藏。管理员在需要时仍可识别账号。',\n 'Request sent':'请求已发送','Request updated':'请求已更新','Contact unavailable':'联系人不可用',\n 'Contact privacy':'联系隐私','Who can send friend requests':'谁可以发送好友申请',\n 'Who can send message requests':'谁可以发送私信请求','Everyone':'所有人','Nobody':'无人',\n 'Everyone can request':'所有人可申请','Friends only':'仅好友',\n 'Allow requests from anonymous identities':'允许匿名身份发送请求',\n 'These settings apply to new requests. Block a contact to stop an existing conversation.':'这些设置适用于新请求。如需停止已有对话，请屏蔽联系人。',\n 'Blocked contacts':'已屏蔽联系人','Unblock':'解除屏蔽','No blocked contacts.':'暂无屏蔽的联系人。',\n 'Contact unblocked':'已解除屏蔽','Sign in to manage contact privacy.':'登录后管理联系隐私。',\n 'Contact requests are disabled':'对方不接受此类请求','Request already pending':'已有待处理请求',\n 'Conversation unavailable':'对话不可用','Sign in to continue':'请先登录',\n 'Too many requests. Try again later':'请求过于频繁，请稍后再试'\n}))translations.set(key,value);\nfor(const [key,value] of Object.entries({\n 'Share my name':'公开我的昵称','Share your display name with this contact?':'确定向此联系人公开你的昵称？',\n 'Name shared':'昵称已公开','Cancel request':'取消请求','Remove friend':'删除好友',\n 'Remove this friend?':'确定删除此好友？','Friend removed':'已删除好友',\n 'Restricted contacts':'已限制联系的账号','Restrict contact':'限制联系','Restore contact':'恢复联系',\n 'Contact restored':'已恢复联系','Apply the moderation action?':'确定执行此管理操作？'\n}))translations.set(key,value);\ntranslations.set('Publish anonymously','匿名发布');\ntranslations.set('Message sent','消息已发送');\ntranslations.set('Private conversations and requests.','私密对话与请求。');\ntranslations.set('Back','返回');\ntranslations.set('Edit','编辑');\ntranslations.set('Unable to connect to the local MelbSync server. Start server.js and reload.','无法连接本地 MelbSync 服务。请启动 server.js 后刷新。');\nfor(const [key,value] of Object.entries({\n 'Edit introduction':'编辑个人资料','Second major':'第二专业','Second major (optional)':'第二专业（选填）',\n 'Not specified':'未选择','Bachelor of Commerce':'商学学士','Bachelor': '学士','Honours':'荣誉学位',\n 'Masters':'硕士','Doctorate':'博士','Undecided':'尚未确定','Graduate':'研究生',\n 'Career directions':'职业方向','Custom career direction':'自定义职业方向','Enter a career direction':'输入职业方向',\n 'Add career interests to help personalise opportunities.':'添加职业兴趣以获取相关机会推荐。',\n 'Introduce your interests, experience and goals.':'介绍你的兴趣、经历和目标。',\n 'Quantitative Finance':'量化金融','Quantitative Research':'量化研究','Quantitative Trading':'量化交易',\n 'Investment Banking':'投资银行','Asset Management':'资产管理','Sales & Trading':'销售与交易',\n 'Data Analytics':'数据分析','Actuarial':'精算','Corporate Finance':'企业金融','Risk Management':'风险管理',\n 'Economics & Policy':'经济与政策','FinTech':'金融科技','Product Management':'产品管理','Entrepreneurship':'创业',\n 'Career direction already exists':'该职业方向已存在','Choose up to 12 career directions':'最多选择 12 个职业方向',\n 'Choose different majors':'请选择不同的专业','Add or clear the custom career direction':'请添加或清除自定义职业方向',\n 'Your name, major, headline, bio and photo appear on your member profile when enabled. Your career interests are also visible. Choose anonymous identity when publishing to hide your display name.':'启用后，昵称、专业、标语、简介、照片和职业兴趣会显示在个人主页。发布内容时可选择匿名。'\n}))translations.set(key,value);\ntranslations.set('Show career interests on my member profile','在个人主页展示职业兴趣');\ntranslations.set('Show my courses on my member profile','在个人主页展示我的课程');\ntranslations.set('Subject area','专业领域');\ntranslations.set('All subject areas','全部专业领域');\ntranslations.set('Code, course name or keyword','课号、课程名称或关键词');\ntranslations.set('Shared on member profile','已在个人主页公开');\ntranslations.set('Private','仅自己可见');\ntranslations.set('Profile visibility','个人资料可见性');\ntranslations.set('No public career interests.','暂无公开的职业兴趣。');\ntranslations.set('No public courses.','暂无公开的课程。');\ntranslations.set('Choose a course','选择课程');\ntranslations.set('Search all courses or browse by subject area.','可以搜索全部课程，或按专业领域浏览。');\ntranslations.set('Search courses','搜索课程');\ntranslations.set('Browse by subject area','按专业浏览');\ntranslations.set('Choose a subject area','选择专业领域');\ntranslations.set('Choose a subject area to see its courses.','选择专业领域后查看课程。');\ntranslations.set('Enter a course code, name or keyword to search all courses.','输入课号、课程名或关键词搜索全部课程。');\ntranslations.set('No course selected.','尚未选择课程。');\ntranslations.set('Show on my member profile','在我的个人主页公开展示');\ntranslations.set('Profile visibility saved','个人资料可见性已保存');\ntranslations.set('Clear selection','清除选择');\ntranslations.set('No courses match your search.','没有匹配的课程。');\ntranslations.set('Your name, major, headline, bio and photo appear on your member profile when enabled. Career interests are shared only if you choose to show them. Choose anonymous identity when publishing to hide your display name.','启用后，昵称、专业、标语、简介和照片会显示在个人主页。职业兴趣可单独选择是否公开。发布时可选择匿名。');\ntranslations.set('Commerce workspace','商科学习空间');\ntranslations.set('Commerce community','商科社区');\nfor(const [key,value] of Object.entries({\n 'Edit timetable':'编辑课表','Create a weekly snapshot of your allocated classes. Changes are saved only when you confirm.':'创建已分配课程的单周课表。确认后才会保存。',\n 'Import from MyTimetable calendar':'从 MyTimetable 日历导入','Calendar file (.ics)':'日历文件（.ics）',\n 'Choose a date in the week to import':'选择要导入的一周中的任意日期','Preview and add classes':'预览并添加课程',\n 'In MyTimetable, open Settings and copy your timetable subscription into a calendar app. Export an .ics file from that app, then choose it here. Keep your subscription link private.':'在 MyTimetable 设置中将课表订阅到日历应用，导出 .ics 文件后在此选择。请妥善保管订阅链接。',\n 'MyTimetable official guide':'MyTimetable 官方指南',\n 'The preview supports timed events and simple weekly repeats. Check the imported rows before saving.':'预览支持带时间的活动和简单每周重复。保存前请核对导入内容。',\n 'Add class':'添加课程','Clear draft':'清空草稿','Save timetable':'保存课表','Class':'课程','Remove':'移除',\n 'Start time':'开始时间','End time':'结束时间','Building':'教学楼','Room (optional)':'教室（选填）','Class type':'课程类型',\n 'Select':'请选择','Lecture':'讲座','Tutorial':'辅导课','Workshop':'工作坊','Seminar':'研讨课','Practical':'实践课',\n 'Google walking directions':'Google 步行导航','Open Google walking directions':'打开 Google 步行导航',\n 'Add image (optional, PNG or JPEG up to 512 KB)':'添加图片（选填，PNG 或 JPEG，最大 512 KB）',\n 'Reply image':'回复图片','Timetable saved':'课表已保存','End time must be after start time':'结束时间必须晚于开始时间'\n}))translations.set(key,value);\nfor(const [key,value] of Object.entries({\n 'Manage timetable':'管理课表','Add classes by date, or repeat weekly until the end of your teaching period.':'按日期添加课程，也可设置每周重复至教学周期结束。',\n 'Add class':'添加课程','Edit class':'编辑课程','Save class':'保存课程','Delete':'删除','Done':'完成',\n 'Course code or name':'课程代码或名称','Search ACCT10001 or a course name':'搜索课程代码或名称，例如 ACCT10001',\n 'Class date':'上课日期','Repeat':'重复','Does not repeat':'不重复','Weekly':'每周','Repeat until':'重复截止日期',\n 'Editing replaces the entire weekly series.':'编辑将更新整组每周课程。',\n 'Choose a repeat end within 26 weeks.':'请选择 26 周以内的重复截止日期。',\n 'Check course, date, building and times.':'请检查课程、日期、教学楼和时间。',\n 'Delete the entire weekly series?':'确定删除整组每周课程？','Delete this class?':'确定删除此课程？',\n 'Class deleted':'课程已删除','Save timetable':'保存课表','Timetable saved':'课表已保存',\n 'Select building':'选择教学楼','Import calendar':'导入日历','Preview week':'预览本周',\n 'Add these classes':'添加这些课程','Jump to date':'跳转日期','No classes for this date.':'这一天没有课程。',\n 'Allocated classes · Melbourne time':'已分配课程 · 墨尔本时间','Overall rating':'总体评分',\n 'Select one to five stars.':'请选择一至五星。','Share your experience, assessment and study advice.':'分享上课体验、考核方式和学习建议。',\n 'Your course experience':'你的课程体验','Review a course':'评价课程','Publish review':'发布评价',\n 'Legacy weekly schedule':'旧版每周课表','Timetable limit is 500 classes.':'课表最多支持 500 条课程记录。'\n}))translations.set(key,value);\nfor(const [key,value] of Object.entries({\n 'Import from MyTimetable':'从 MyTimetable 导入','Customize timetable':'自定义课表',\n 'Customize timetable':'自定义课表','Click or drag an empty time slot to add a class. Select a class to edit it.':'点击或拖动空白时间段添加课程，点击课程块进行编辑。',\n 'Save week':'保存本周','Previous week':'上一周','Next week':'下一周','Repeat weekly':'每周重复',\n 'Changes apply to this occurrence only.':'修改仅应用于本次课程。','Apply class':'应用课程','Delete class':'删除课程',\n 'Apply or close the class editor first.':'请先应用或关闭课程编辑。','Choose a date in this week.':'请选择本周日期。',\n 'Discard unsaved changes?':'放弃未保存的修改？','Discard unsaved changes and change week?':'放弃修改并切换周？',\n 'Import from MyTimetable':'从 MyTimetable 导入',\n 'Export an .ics file from your MyTimetable calendar subscription. A subscription may contain a whole semester. Choose the week to import below. Your private link stays outside MelbSync.':'从 MyTimetable 日历订阅导出 .ics 文件。订阅可能包含整个学期，请在下方选择要导入的一周。请勿分享私人订阅链接。'\n}))translations.set(key,value);\nfor(const [key,value] of Object.entries({\n 'Show extended hours':'显示更多时段','Show standard hours':'显示常用时段','Discard the open class editor?':'放弃当前未应用的课程编辑？'\n}))translations.set(key,value);\n\nfor(const [key,value] of Object.entries({\"Classmates\":\"同班课友\",\"Find classmates\":\"找课友\",\"Class details\":\"课程详情\",\"Show on campus map\":\"在校园地图上显示\",\"Close\":\"关闭\",\"Find students attending the same class. Share only the class you choose.\":\"寻找同一节课的同学。仅分享你选择的课堂。\",\"Your class\":\"你的课堂\",\"Loading classmates…\":\"正在查找课友…\",\"Matching classmates\":\"匹配的课友\",\"Sharing this class lets other opted-in classmates see your name and these class details.\":\"分享后，其他选择分享的同班同学可以看到你的姓名和本节课信息。\",\"Meeting preferences (optional)\":\"见面与交流偏好（选填）\",\"Meeting preferences ·\":\"交流偏好 ·\",\"Meet on campus\":\"校内见面\",\"Study online\":\"线上学习\",\"Before or after class\":\"课前或课后交流\",\"Exchange notes\":\"交换笔记\",\"Stop sharing this class\":\"停止分享本节课\",\"Share this class to find classmates\":\"分享本节课以寻找课友\",\"No matching classmates yet. Other students must share the same class.\":\"暂无匹配课友。其他同学需要先分享同一节课。\",\"Show photo on named community contributions\":\"在实名社区内容中显示头像\",\"Change profile photo\":\"更换头像\",\"Class type\":\"课程类型\",\"Classmates ·\":\"同班课友\",\"Workspace search\":\"搜索工作空间\",\"Student workspace\":\"学生空间\",\"Commerce careers\":\"商科职业\",\"Save cover\":\"保存封面\",\"Find people to study and connect with.\":\"寻找可以一起学习和交流的同学。\",\"View profile\":\"查看主页\",\"Send request\":\"发送请求\",\"Request sent\":\"请求已发送\",\"Friends\":\"好友\",\"Add a class to your timetable to find classmates.\":\"请先在课表中添加课程，再寻找课友。\"}))translations.set(key,value);\n\nfor(const [key,value] of Object.entries({\"Study Buddy\":\"找课友\",\"Change profile photo\":\"更换头像\",\"Choose a photo\":\"选择照片\",\"PNG or JPEG, up to 256 KB.\":\"支持 PNG 或 JPEG，最大 256 KB。\",\"Save photo\":\"保存照片\",\"Profile photo saved\":\"头像已保存\",\"Show photo on named community contributions\":\"在实名社区内容中显示头像\"}))translations.set(key,value);\n\nfor(const [key,value] of Object.entries({\n 'Feedback':'意见箱','Feedback inbox':'意见箱','Feature suggestion':'功能建议','Problem report':'问题反馈','Course resources':'课程资料','Other':'其他','Category':'反馈类别','Your feedback':'你的建议','Submit feedback':'提交反馈','Send a suggestion to the MelbSync administrators. No email is required.':'向 MelbSync 管理员提交建议，无需填写邮箱。','Only administrators can view these submissions.':'只有管理员可以查看这些反馈。','No feedback yet.':'暂无反馈。','Mark resolved':'标记已处理','Mark as new':'标记为待处理','New':'待处理','Resolved':'已处理','Feedback submitted. Thank you.':'反馈已提交，谢谢你的建议。','Feedback updated':'反馈状态已更新','Too many suggestions. Please try again later.':'提交次数过多，请稍后再试。','Choose a category and enter up to 3000 characters.':'请选择类别并输入不超过 3000 字的反馈。'\n}))translations.set(key,value);\n\nfor(const [key,value] of Object.entries({\n 'Administrators can review feedback. Only the site owner can view your email.':'管理员可以查看反馈，只有站点所有者可以查看邮箱。',\n 'Identity':'身份显示','Anonymous':'匿名','Identified':'实名','Display name':'显示名称','Email':'邮箱',\n 'Your account name and email will be included.':'反馈将附上你的账号名称和邮箱。',\n 'Enter a name and valid email.':'请输入名称和有效邮箱。','Invalid identity option.':'身份选项无效。'\n}))translations.set(key,value);\n\nfor(const [key,value] of Object.entries({\n 'Sending code…':'正在发送验证码…','Verifying…':'正在验证…','Creating account…':'正在创建账号…',\n 'We could not send the code. Please wait a minute and try again.':'验证码发送失败，请等待一分钟后重试。',\n 'Connection failed. Please check your connection and try again.':'连接失败，请检查网络后重试。',\n 'Invalid or expired code. Please try again.':'验证码错误或已过期，请重试。',\n 'Please wait before requesting another code.':'请稍等一分钟后重新获取验证码。',\n 'Email delivery failed. Please request a new verification link.':'验证码发送失败，请稍后重试。',\n 'Request failed':'请求失败，请重试。'\n}))translations.set(key,value);\n"},"social.js":{"type":"text/javascript; charset=utf-8","body":"// Private messages and account-backed pseudonyms.\nlet socialData=null,socialOwner='',socialLoading=false,socialThread='',socialTab='Messages',messageFilter='All';\nfunction anonymousField(){\n return '<label class=\"check anonymous-field\"><input type=\"checkbox\" name=\"anonymous\"> Publish anonymously</label><p class=\"muted anonymous-hint\">Your public name and profile will be hidden. Administrators can still identify the account if needed.</p>';\n}\nfunction authorLink(item){\n const name=esc(item.author||'Student');\n const person=item.anonymous?{name:item.author}:item.mine?me():(data.profiles||[]).find(p=>p.id===item.authorId)||{name:item.author};\n const mark=avatarMark({...person,avatar:person.shareCommunityAvatar||item.mine&&me().shareCommunityAvatar?person.avatar:''},'author-avatar');\n const id=!item.anonymous&&(item.authorId||(item.mine?data.user?.id:'')||(String(item.author||'').startsWith('Sample · ')?'sample:'+item.author:''));\n const canContact=!!(item.authorHandle&&data.user&&!item.mine);\n const avatar=canContact?'<button type=\"button\" class=\"author-contact\" data-act=\"contactOpen\" data-value=\"'+esc(item.authorHandle)+'\" aria-label=\"Contact '+name+'\">'+mark+'</button>':mark;\n const label=id?btn('<span>'+name+'</span>','memberOpen','author-link',id).replace('<button ','<button data-i18n-skip '):'<span data-i18n-skip>'+name+'</span>';\n return '<span class=\"author-identity\">'+avatar+label+'</span>';\n}\nfunction socialHeader(){\n if(data.user&&socialOwner!==data.user.id&&!socialLoading)queueMicrotask(()=>loadSocial(page==='Messages'||(page==='Settings'&&settingsSection==='Privacy')));\n const n=socialOwner===data.user?.id?(socialData?.requests||[]).filter(r=>r.incoming).length+(socialData?.threads||[]).reduce((a,t)=>a+t.unread,0):0;\n return '<button type=\"button\" class=\"notification-bell social-bell\" data-act=\"openMessages\" aria-label=\"Messages\" title=\"Messages\">'+\n '<svg class=\"ico\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" aria-hidden=\"true\"><path d=\"M3 5h18v13H8l-5 3z\"/><path d=\"M7 10h10m-10 4h6\"/></svg>'+\n (n?'<span class=\"notification-count\">'+n+'</span>':'')+'</button>';\n}\nasync function loadSocial(updatePage=false){\n const owner=data.user?.id||'';\n if(!owner){socialData=null;socialOwner='';return}\n if(socialLoading)return;\n socialLoading=true;\n try{\n  const res=await fetch('/api/social');if(!res.ok)return;\n  const result=await res.json();if(data.user?.id!==owner)return;\n  socialData=result;socialOwner=owner;\n  if(page==='Messages'&&socialTab==='Messages'&&socialThread&&!document.hidden){\n   const thread=result.threads.find(t=>t.id===socialThread),last=thread?.messages.at(-1);\n   if(thread?.unread&&last){\n    const r=await fetch('/api/action',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'socialRead',id:thread.id,messageId:last.id})});\n    if(r.ok)thread.unread=0;\n   }\n  }\n  const bell=$('.social-bell');if(bell)bell.outerHTML=socialHeader();\n  if(updatePage&&page==='Settings'&&settingsSection==='Privacy'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))render();\n  if(updatePage&&page==='Messages'&&!$('.dialog')&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))$('#main').innerHTML=messagesPage();\n }catch{}finally{socialLoading=false}\n}\nasync function socialAct(kind,values){\n await action(kind,values);await loadSocial(false);\n}\nfunction openMessages(thread=''){\n socialThread=thread;socialTab='Messages';go('Messages');void loadSocial(true);\n}\nfunction messagesPage(){\n if(!data.user)return header('Messages','Private conversations and requests.')+'<section class=\"panel\"><p class=\"muted\">Sign in to use private messages.</p>'+btn('Sign in','auth','primary')+'</section>';\n if(socialOwner!==data.user.id||!socialData)return header('Messages','Private conversations and requests.')+'<p class=\"muted\">Loading messages…</p>';\n const s=socialData,thread=s.threads.find(t=>t.id===socialThread);\n const tabs=['Messages','Requests','Friends'].map(t=>btn(t,'socialTab',socialTab===t?'active':'',t)).join('');\n let body='';\n if(socialTab==='Messages'){\n  body=thread?'<section class=\"panel\"><div class=\"panelhead\"><h2 data-i18n-skip>'+esc(thread.person.name)+'</h2><div class=\"row\">'+(thread.myAnonymous?btn('Share my name','socialReveal','subtle',thread.id):'')+btn('Block','socialBlock','subtle danger',thread.person.handle)+btn('Back','socialBack','subtle')+'</div></div>'+\n   '<div class=\"message-list\">'+thread.messages.map(m=>'<div class=\"message-bubble '+(m.own?'own':'')+'\"><p data-i18n-skip>'+esc(m.body)+'</p><small>'+esc(new Date(m.created).toLocaleString(uiLocale()))+'</small></div>').join('')+'</div>'+\n   '<form data-social-message=\"'+esc(thread.id)+'\"><label class=\"field\">Message<textarea name=\"message\" required maxlength=\"2000\" rows=\"3\"></textarea></label><button class=\"primary\" type=\"submit\">Send message</button></form></section>':\n   '<section class=\"panel\"><div class=\"tabs\">'+['All','Unread'].map(v=>btn(v,'messageFilter',messageFilter===v?'active':'',v)).join('')+'</div>'+\n   ((s.threads.filter(t=>messageFilter!=='Unread'||t.unread).length)?[...s.threads].filter(t=>messageFilter!=='Unread'||t.unread).sort((a,b)=>Number(!!b.pinned)-Number(!!a.pinned)||b.updated.localeCompare(a.updated)).map(t=>'<div class=\"item between\"><div>'+(t.pinned?badge('Pinned'):'')+(t.unread?badge(t.unread+' unread'):'')+'<b data-i18n-skip>'+esc(t.person.name)+'</b><p class=\"muted\" data-i18n-skip>'+esc(t.messages.at(-1)?.body||'')+'</p></div>'+'<div class=\"row\">'+btn(t.pinned?'Unpin':'Pin','pinThread','subtle',t.id)+btn(t.unread?'Open · '+t.unread+' new':'Open','socialThread','subtle',t.id)+'</div></div>').join(''):empty(messageFilter==='Unread'?'No unread conversations.':'No conversations yet.'))+'</section>';\n }else if(socialTab==='Requests'){\n  body='<section class=\"panel\">'+(s.requests.length?s.requests.map(r=>'<div class=\"item\"><div class=\"row\">'+badge(r.kind==='friend'?'Friend request':'Message request')+'<b data-i18n-skip>'+esc(r.person.name)+'</b></div>'+\n   '<p class=\"muted\" data-i18n-skip>'+esc(r.message||'')+'</p>'+(r.incoming?'<div class=\"row\">'+btn('Accept','socialAccept','primary',r.id)+btn('Decline','socialDecline','btn',r.id)+'</div>':'<div class=\"row\"><small>Pending</small>'+btn('Cancel request','socialCancel','subtle',r.id)+'</div>')+'</div>').join(''):empty('No requests yet.'))+'</section>';\n }else{\n  body='<section class=\"panel\">'+(s.friends.length?s.friends.map(f=>'<div class=\"item between\"><b data-i18n-skip>'+esc(f.person.name)+'</b>'+'<div class=\"row\">'+(f.myAnonymous?btn('Share my name','socialReveal','subtle','handle|'+f.person.handle):'')+btn('View contact','contactOpen','subtle',f.person.handle)+btn('Remove friend','socialUnfriend','subtle',f.id)+'</div></div>').join(''):empty('No friends yet.'))+'</section>';\n }\n return header('Messages','Private conversations and requests.')+'<div class=\"tabs horizontal\">'+tabs+'</div>'+body;\n}\nasync function contactOpen(handle){\n if(!requireUser())return;\n const res=await fetch('/api/contact?handle='+encodeURIComponent(handle)),c=await res.json();\n if(!res.ok)throw Error(c.error||'Contact unavailable');\n modal('Contact','<div class=\"contact-card\">'+avatarMark({name:c.name})+'<div><h3 data-i18n-skip>'+esc(c.name)+'</h3><p class=\"muted\">'+(c.anonymous?'Anonymous identity':'Member')+'</p></div></div>'+\n  '<div class=\"row\">'+(c.profileId?btn('View profile','memberOpen','btn',c.profileId):'')+(c.canFriend&&!c.pending?btn('Add friend','socialCompose','primary','friend|'+handle):'')+\n  (c.threadId?btn('Open conversation','socialThread','primary',c.threadId):c.canMessage&&!c.pending?btn(c.isFriend?'Send message':'Request message','socialCompose','primary',(c.isFriend?'direct':'dm')+'|'+handle):'')+\n  (c.pending?'<span class=\"muted\">Request pending</span>':'')+'</div><div class=\"actions\">'+btn('Block','socialBlock','subtle danger',handle)+btn('Report','socialReport','subtle',handle)+'</div>');\n}\nfunction composeContact(value){\n const [kind,handle]=value.split('|');\n modal(kind==='friend'?'Add friend':'Message request','<form data-social-compose=\"'+esc(kind)+'\" data-handle=\"'+esc(handle)+'\">'+\n (kind==='direct'?'':'<label class=\"check\"><input type=\"checkbox\" name=\"anonymous\"> Use anonymous identity</label>')+\n (kind==='friend'?'':'<label class=\"field\">Message<textarea name=\"message\" required maxlength=\"2000\" rows=\"4\"></textarea></label>')+\n '<div class=\"actions\">'+btn('Cancel','close','btn')+'<button class=\"primary\" type=\"submit\">Send</button></div></form>');\n}\ndocument.addEventListener('click',async e=>{\n const el=e.target.closest('[data-act]');if(!el)return;\n const a=el.dataset.act,v=el.dataset.value||'';\n try{\n  if(a==='openMessages')openMessages();\n  if(a==='messageFilter'){messageFilter=v;render();return}\n if(a==='pinThread'){await action('pinThread',{id:v});await loadSocial(false);render();return}\n if(a==='socialTab'){socialTab=v;socialThread='';render()}\n  if(a==='socialBack'){socialThread='';render()}\n  if(a==='socialThread'){closeModal();openMessages(v)}\n  if(a==='contactOpen')await contactOpen(v);\n  if(a==='socialCompose')composeContact(v);\n  if(a==='socialAccept'||a==='socialDecline'){await socialAct('socialRespond',{id:v,accept:a==='socialAccept'});render();toast('Request updated')}\n  if(a==='socialCancel'){await socialAct('socialCancel',{id:v});render();toast('Request updated')}\n  if(a==='socialUnfriend'&&confirm(translateUI('Remove this friend?'))){await socialAct('socialUnfriend',{id:v});render();toast('Friend removed')}\n  if(a==='socialReveal'&&confirm(translateUI('Share your display name with this contact?'))){\n   const byHandle=v.startsWith('handle|');await socialAct('socialReveal',byHandle?{handle:v.slice(7)}:{id:v});render();toast('Name shared');\n  }\n  if(a==='socialBlock'&&confirm(translateUI('Block this person?'))){await socialAct('socialBlock',{handle:v});socialThread='';closeModal();render();toast('Contact blocked')}\n  if(a==='socialReport'){modal('Report contact','<form data-social-report=\"'+esc(v)+'\"><label class=\"field\">Reason<textarea name=\"reason\" required maxlength=\"500\"></textarea></label><button class=\"primary\" type=\"submit\">Submit report</button></form>')}\n  if(a==='socialUnblock'){await socialAct('socialUnblock',{id:v});render();toast('Contact unblocked')}\n }catch(err){toast(err.message)}\n});\ndocument.addEventListener('submit',async e=>{\n const f=e.target;\n if(!f.hasAttribute('data-social-compose')&&!f.hasAttribute('data-social-message')&&!f.hasAttribute('data-social-report')&&!f.hasAttribute('data-social-privacy'))return;\n e.preventDefault();const fd=new FormData(f),submit=f.querySelector('[type=submit]');if(submit)submit.disabled=true;\n try{\n  if(f.hasAttribute('data-social-compose')){\n   const kind=f.dataset.socialCompose;\n   await socialAct(kind==='direct'?'socialFriendMessage':'socialRequest',{kind,handle:f.dataset.handle,anonymous:fd.has('anonymous'),message:fd.get('message')||''});\n   closeModal();toast(kind==='direct'?'Message sent':'Request sent');if(page==='Messages')render();\n  }else if(f.hasAttribute('data-social-message')){\n   await socialAct('socialMessage',{id:f.dataset.socialMessage,message:fd.get('message')});render();\n  }else if(f.hasAttribute('data-social-report')){\n   await socialAct('socialReport',{handle:f.dataset.socialReport,reason:fd.get('reason')});closeModal();toast('Report submitted');\n  }else{\n   await socialAct('socialPrivacy',{friendPolicy:fd.get('friendPolicy'),dmPolicy:fd.get('dmPolicy'),allowAnonymous:fd.has('allowAnonymous')});render();toast('Privacy settings saved');\n  }\n }catch(err){toast(err.message)}finally{if(submit)submit.disabled=false}\n});\nsetInterval(()=>{if(data.user&&!document.hidden)void loadSocial(page==='Messages')},30000);\n\nfunction socialPrivacyPanel(u){\n const p={friendPolicy:u.friendPolicy||'everyone',dmPolicy:u.dmPolicy||'requests',allowAnonymous:u.allowAnonymous!==false};\n if(!data.user)return '<section class=\"panel\"><p class=\"muted\">Sign in to manage contact privacy.</p>'+btn('Sign in','auth','btn')+'</section>';\n const blocks=socialOwner===u.id?(socialData?.blocks||[]):[];\n return '<section class=\"panel\"><h2>Contact privacy</h2><form data-social-privacy>'+\n  select('Who can send friend requests','friendPolicy',[['everyone','Everyone'],['none','Nobody']],p.friendPolicy)+\n  select('Who can send message requests','dmPolicy',[['requests','Everyone can request'],['friends','Friends only'],['none','Nobody']],p.dmPolicy)+\n  '<label class=\"check\"><input type=\"checkbox\" name=\"allowAnonymous\" '+(p.allowAnonymous?'checked':'')+'> Allow requests from anonymous identities</label>'+\n  '<p class=\"muted\">These settings apply to new requests. Block a contact to stop an existing conversation.</p>'+\n  '<button class=\"primary\" type=\"submit\">Save changes</button></form></section>'+\n  '<section class=\"panel\"><h2>Blocked contacts</h2>'+(blocks.length?blocks.map(b=>'<div class=\"item between\"><b data-i18n-skip>'+esc(b.person.name)+'</b>'+btn('Unblock','socialUnblock','subtle',b.id)+'</div>').join(''):empty('No blocked contacts.'))+'</section>';\n}\n"},"profile-options.js":{"type":"text/javascript; charset=utf-8","body":"// Shared choices for study information and career interests.\nconst studyDegrees=['Bachelor of Commerce','Bachelor','Honours','Masters','Doctorate','Other'];\nconst studyMajors=['Accounting','Actuarial Studies','Business Analytics','Economics','Finance','Management','Marketing','Undecided','Other'];\nconst studyYears=['1','2','3','4','5+','Graduate'];\nconst careerDirections=['Quantitative Finance','Quantitative Research','Quantitative Trading','Accounting','Investment Banking','Consulting','Asset Management','Sales & Trading','Data Analytics','Actuarial','Corporate Finance','Risk Management','Economics & Policy','FinTech','Marketing','Entrepreneurship'];\nif(typeof module!=='undefined'&&module.exports)module.exports={studyDegrees,studyMajors,studyYears,careerDirections};\n"},"resource-types.js":{"type":"text/javascript; charset=utf-8","body":"// Shared by the browser and API. Existing Study guide entries remain readable.\nconst RESOURCE_TYPES=['Student notes','Lecture','Tutorial','Sample / exam','Cheatsheet','Practice material','External link','Other'];\nif(typeof module!=='undefined'&&module.exports)module.exports=RESOURCE_TYPES;\n"},"timetable-ics.js":{"type":"text/javascript; charset=utf-8","body":"// Local, read-only iCalendar preview. Only supported weekly occurrences are expanded.\n(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.TimetableICS=factory()})(typeof globalThis!=='undefined'?globalThis:this,function(){\n const zone='Australia/Melbourne', weekdays=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];\n const fmt=new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});\n function parts(ms){const p=Object.fromEntries(fmt.formatToParts(new Date(ms)).map(x=>[x.type,x.value]));return {date:p.year+'-'+p.month+'-'+p.day,time:p.hour+':'+p.minute}}\n function dateNum(s){if(!/^\\d{4}-\\d\\d-\\d\\d$/.test(s))throw Error('Invalid week');const n=Date.parse(s+'T00:00:00Z');if(!Number.isFinite(n)||new Date(n).toISOString().slice(0,10)!==s)throw Error('Invalid week');return n}\n const add=(s,n)=>new Date(dateNum(s)+n*86400000).toISOString().slice(0,10);\n function stamp(v,params=''){\n  const m=/^(\\d{4})(\\d\\d)(\\d\\d)T(\\d\\d)(\\d\\d)(\\d\\d)(Z?)$/.exec(v||'');\n  if(!m)throw Error('Unsupported date');\n  const date=m[1]+'-'+m[2]+'-'+m[3],time=m[4]+':'+m[5];dateNum(date);\n  if(+m[4]>23||+m[5]>59||+m[6]>59)throw Error('Invalid time');\n  if(m[7])return parts(Date.parse(date+'T'+time+':'+m[6]+'Z'));\n  const tz=/TZID=([^;:]+)/i.exec(params)?.[1]?.replace(/\"/g,'');\n  if(tz&&tz!==zone)throw Error('Unsupported timezone');\n  return {date,time};\n }\n function unescapeText(s){return (s||'').replace(/\\\\([nN,;\\\\])/g,(_,c)=>/[nN]/.test(c)?' ':c)}\n function parse(ics,chosen){\n  const n=dateNum(chosen),start=add(chosen,-((new Date(n).getUTCDay()+6)%7)),end=add(start,7);\n  const lines=ics.replace(/\\r?\\n[ \\t]/g,'').split(/\\r?\\n/);\n  if(!lines.some(l=>l.trim()==='BEGIN:VCALENDAR'))throw Error('Invalid calendar file');\n  let events=[],event=null,skipped=0;\n  for(const line of lines){\n   if(line==='BEGIN:VEVENT'){event={};continue}\n   if(line==='END:VEVENT'){if(event)events.push(event);event=null;continue}\n   if(!event)continue;const i=line.indexOf(':');if(i<0)continue;\n   const head=line.slice(0,i),key=head.split(';')[0].toUpperCase(),value=line.slice(i+1);\n   if(key==='EXDATE')(event.ex||=[]).push({head,value});\n   else if(['DTSTART','DTEND','SUMMARY','LOCATION','RRULE','RECURRENCE-ID','UID'].includes(key))event[key]={head,value};\n  }\n  let result=[];\n  const overridden=new Set(events.filter(e=>e['RECURRENCE-ID']&&e.UID).map(e=>e.UID.value));\n  for(const e of events){\n   try{\n    if(e['RECURRENCE-ID']||(e.UID&&overridden.has(e.UID.value)))throw Error('Override');\n    const a=stamp(e.DTSTART?.value,e.DTSTART?.head),b=stamp(e.DTEND?.value,e.DTEND?.head);\n    if(a.date!==b.date||b.time<=a.time)throw Error('Overnight');\n    let dates=[a.date];\n    if(e.RRULE){\n     const rule=Object.fromEntries(e.RRULE.value.split(';').map(x=>x.split('=')));\n     if(rule.FREQ!=='WEEKLY'||Object.keys(rule).some(k=>!['FREQ','INTERVAL','COUNT','UNTIL','WKST'].includes(k)))throw Error('Unsupported recurrence');\n     const interval=Number(rule.INTERVAL||1),count=rule.COUNT?Number(rule.COUNT):Infinity;\n     if(!Number.isInteger(interval)||interval<1||interval>52||!(count>0))throw Error('Invalid recurrence');\n     const diff=Math.round((dateNum(start)-dateNum(a.date))/86400000);\n     const index=Math.max(0,Math.ceil(diff/(7*interval))),d=add(a.date,index*7*interval);\n     dates=index<count?[d]:[];\n     if(rule.UNTIL){const until=rule.UNTIL.length===8?rule.UNTIL.slice(0,4)+'-'+rule.UNTIL.slice(4,6)+'-'+rule.UNTIL.slice(6,8):stamp(rule.UNTIL).date;dates=dates.filter(d=>d<=until)}\n    }\n    const excluded=new Set((e.ex||[]).flatMap(x=>x.value.split(',').map(v=>{try{return stamp(v,x.head).date}catch{return ''}})));\n    for(const d of dates)if(d>=start&&d<end&&!excluded.has(d))result.push({date:d,day:weekdays[new Date(dateNum(d)).getUTCDay()],start:a.time,end:b.time,summary:unescapeText(e.SUMMARY?.value),location:unescapeText(e.LOCATION?.value)});\n   }catch{skipped++}\n  }\n  return {events:result.sort((a,b)=>a.date.localeCompare(b.date)||a.start.localeCompare(b.start)),skipped,start};\n }\n return {parse};\n});\n"},"timetable-editor.js":{"type":"text/javascript; charset=utf-8","body":"// Date-based class editor and local calendar import.\nfunction scheduleCourseField(code=''){\n return '<div class=\"field schedule-course\"><label>Course code or name<input name=\"code\" autocomplete=\"off\" required value=\"'+esc(code)+'\" placeholder=\"Search ACCT10001 or a course name\"></label><div class=\"schedule-suggestions\" hidden></div></div>';\n}\nfunction schedulePlaceField(place=''){\n return '<label class=\"field\">Building<select name=\"place\" required><option value=\"\">Select building</option>'+data.buildings.map(b=>'<option value=\"'+esc(b.id)+'\" '+(b.id===place?'selected':'')+'>'+esc(b.name+' · '+b.id)+'</option>').join('')+'</select></label>';\n}\nlet weekDraft=null;\nfunction timetableEditor(){\n weekDraft={start:scheduleWeekStart(),entries:[],dirty:false,editing:null};\n loadWeekDraft();drawWeekEditor();\n}\nfunction loadWeekDraft(){\n const end=scheduleAddDate(weekDraft.start,6);\n weekDraft.entries=me().schedule.flatMap((r,i)=>{\n  const date=r.date||scheduleAddDate(weekDraft.start,days.indexOf(r.day));\n  return date>=weekDraft.start&&date<=end&&!(r.excludedDates||[]).includes(date)?[{...r,date,_index:i}]:[];\n });\n weekDraft.dirty=false;weekDraft.editing=null;\n}\nfunction weekEditorGrid(){\n const entries=weekDraft.entries,first=Math.min(weekDraft.extended?6:8,...entries.map(r=>Math.floor(minutes(r.start)/60))),last=Math.max(weekDraft.extended?24:18,...entries.map(r=>Math.ceil(minutes(r.end)/60)));\n const height=(last-first)*64;\n const cols=days.map((d,di)=>{\n  const date=scheduleAddDate(weekDraft.start,di),items=entries.map((r,i)=>({r,i})).filter(x=>x.r.date===date).sort((a,b)=>a.r.start.localeCompare(b.r.start));\n  const lanes=[],placed=[];\n  for(const x of items){let lane=lanes.findIndex(t=>t<=minutes(x.r.start));if(lane<0)lane=lanes.length;lanes[lane]=minutes(x.r.end);placed.push({...x,lane})}\n  return '<div class=\"week-slot-area\" tabindex=\"0\" role=\"group\" aria-label=\"Add class on '+date+'\" data-week-date=\"'+date+'\" data-first=\"'+first+'\" style=\"height:'+height+'px;background-size:100% 64px\">'+\n   placed.map(({r,i,lane})=>'<button type=\"button\" class=\"week-edit-block\" data-week-block=\"'+i+'\" style=\"--course:'+color(r.code)+';top:'+((minutes(r.start)-first*60)*64/60)+'px;height:'+Math.max(18,(minutes(r.end)-minutes(r.start))*64/60-2)+'px;left:'+(lane*100/lanes.length)+'%;width:'+(100/lanes.length)+'%\"><b>'+esc(r.code)+'</b><span>'+esc(r.start)+'–'+esc(r.end)+'</span><span>'+esc(building(r.place)?.name||r.place)+'</span></button>').join('')+'</div>';\n });\n return '<div class=\"week-editor-scroll\"><div class=\"week-editor-grid\"><div class=\"time-heading\"></div>'+days.map((d,i)=>'<div class=\"time-heading\">'+d+' '+scheduleAddDate(weekDraft.start,i).slice(5)+'</div>').join('')+\n '<div class=\"week-hour-labels\">'+Array.from({length:last-first},(_,i)=>'<span>'+String(first+i).padStart(2,'0')+':00</span>').join('')+'</div>'+cols.join('')+'</div></div>';\n}\nfunction drawWeekEditor(){\n modal('Customize timetable','<p class=\"muted\">Click or drag an empty time slot to add a class. Select a class to edit it.</p>'+\n '<div class=\"schedule-week-nav\"><button type=\"button\" class=\"btn\" data-week-action=\"prev\" aria-label=\"Previous week\">‹</button><b>'+weekDraft.start+' – '+scheduleAddDate(weekDraft.start,6)+'</b><button type=\"button\" class=\"btn\" data-week-action=\"next\" aria-label=\"Next week\">›</button><button type=\"button\" class=\"subtle\" data-week-action=\"today\">Today</button><button type=\"button\" class=\"subtle\" data-week-action=\"hours\">'+(weekDraft.extended?'Show standard hours':'Show extended hours')+'</button></div>'+\n '<div id=\"weeklyGrid\">'+weekEditorGrid()+'</div><div id=\"weekClassEditor\"></div>'+\n '<div class=\"actions\"><button type=\"button\" class=\"btn\" data-week-action=\"cancel\">Cancel</button><button type=\"button\" class=\"primary\" data-week-action=\"save\">Save week</button></div>');\n}\nfunction drawWeekGrid(){\n const scroll=$('.week-editor-scroll'),top=scroll?.scrollTop||0,left=scroll?.scrollLeft||0;\n $('#weeklyGrid').innerHTML=weekEditorGrid();const next=$('.week-editor-scroll');next.scrollTop=top;next.scrollLeft=left;\n}\nfunction editWeekBlock(index,date,start,end){\n if($('#weekBlockForm')&&!confirm('Discard the open class editor?'))return;\n const r=index===null?{date,start,end}:weekDraft.entries[index];if(!r)return;\n weekDraft.editing=index;\n $('#weekClassEditor').innerHTML='<form id=\"weekBlockForm\" class=\"week-block-form\" data-index=\"'+(index===null?'':index)+'\"><div class=\"between\"><h3>'+(index===null?'Add class':'Edit class')+'</h3><button type=\"button\" class=\"subtle\" data-week-action=\"dismiss\">Close</button></div>'+\n scheduleCourseField(r.code||'')+'<div class=\"schedule-fields\">'+field('Class date','date',{type:'date',value:r.date})+\n field('Start time','start',{type:'time',value:r.start})+field('End time','end',{type:'time',value:r.end})+schedulePlaceField(r.place)+\n field('Room (optional)','room',{value:r.room,required:false,max:40})+select('Class type','type',['Class','Lecture','Tutorial','Workshop','Seminar','Practical'].map(t=>[t,t]),r.type)+'</div>'+\n (index===null?'<label class=\"check\"><input type=\"checkbox\" name=\"repeat\"> Repeat weekly</label><div id=\"weekRepeatUntil\" hidden>'+field('Repeat until','until',{type:'date',required:false})+'</div>':'<p class=\"muted\">Changes apply to this occurrence only.</p>')+\n '<div class=\"actions\">'+(index!==null?'<button type=\"button\" class=\"subtle danger\" data-week-action=\"delete\" data-index=\"'+index+'\">Delete class</button>':'')+'<button type=\"submit\" class=\"primary\">Apply class</button></div></form>';\n $('#weekClassEditor').scrollIntoView({block:'nearest',behavior:'smooth'});\n}\nfunction changedWeekRows(){\n const original=me().schedule,output=[],entries=weekDraft.entries;\n const fields=['code','date','day','start','end','place','room','type'];\n const byIndex=new Map(entries.filter(r=>r._index!==undefined).map(r=>[r._index,r]));\n original.forEach((r,i)=>{\n  const date=r.date||scheduleAddDate(weekDraft.start,days.indexOf(r.day));\n  const inWeek=date>=weekDraft.start&&date<=scheduleAddDate(weekDraft.start,6)&&!(r.excludedDates||[]).includes(date);\n  if(!inWeek){output.push(r);return}\n  const draft=byIndex.get(i);\n  const unchanged=draft&&fields.filter(k=>k!=='day').every(k=>(draft[k]||'')===(k==='date'?date:(r[k]||'')))&& !draft._until;\n  if(unchanged){output.push(r);return}\n  if(!r.date)output.push({...r,excludedDates:[...(r.excludedDates||[]),date]});\n  if(draft){const clean=Object.fromEntries(fields.filter(k=>k!=='day').map(k=>[k,draft[k]||'']));clean.day=scheduleWeekday(clean.date);\n   output.push(...expandClass({...clean,repeat:draft._until?'weekly':'none',until:draft._until}));}\n });\n for(const r of entries.filter(x=>x._index===undefined))output.push(...expandClass({...r,repeat:r._until?'weekly':'none',until:r._until}));\n return output;\n}\nfunction scheduleWeekday(date){return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date(date+'T00:00:00Z').getUTCDay()]}\nfunction expandClass(b){\n const {date,start,end,place,code,room,type}=b;\n if(!data.courses.some(c=>c.code===code.trim().toUpperCase())||!building(place)||!date||end<=start)throw Error('Check course, date, building and times.');\n const base={code:code.trim().toUpperCase(),start,end,place,room,type};\n if(b.repeat!=='weekly')return [{...base,date,day:scheduleWeekday(date)}];\n if(!b.until||b.until<date||b.until>scheduleAddDate(date,7*26))throw Error('Choose a repeat end within 26 weeks.');\n const seriesId=crypto.randomUUID(),out=[];\n for(let d=date;d<=b.until;d=scheduleAddDate(d,7))out.push({...base,date:d,day:scheduleWeekday(d),seriesId,seriesStart:date,seriesEnd:b.until});\n return out;\n}\nfunction removeClassGroup(index){\n const r=me().schedule[index];if(!r)return [...me().schedule];\n return me().schedule.filter((x,i)=>r.seriesId?x.seriesId!==r.seriesId:i!==index);\n}\nfunction scheduleImportEditor(){\n modal('Import from MyTimetable','<p class=\"muted\">Export an .ics file from your MyTimetable calendar subscription. A subscription may contain a whole semester. Choose the week to import below. Your private link stays outside MelbSync.</p>'+\n link('MyTimetable official guide','https://students.unimelb.edu.au/course-admin/class-timetable/how-to-view-your-class-timetable')+\n '<label class=\"field\">Calendar file (.ics)<input id=\"scheduleIcs\" type=\"file\" accept=\".ics,text/calendar\"></label>'+\n '<label class=\"field\">Choose a date in the week to import<input id=\"scheduleWeekDate\" type=\"date\" value=\"'+todayISO()+'\"></label>'+\n '<button class=\"btn\" type=\"button\" data-sched-action=\"preview\">Preview week</button><p id=\"scheduleStatus\" class=\"muted\" role=\"status\"></p>'+\n '<div id=\"schedulePreview\"></div><div class=\"actions\"><button type=\"button\" class=\"btn\" data-sched-action=\"importBack\">Close</button></div>');\n}\nfunction importRow(ev){\n const code=data.courses.find(c=>new RegExp('\\\\b'+c.code+'\\\\b','i').test(ev.summary))?.code||'';\n const place=data.buildings.find(b=>ev.location.toLowerCase().includes(b.name.toLowerCase())||new RegExp('(?:building|bldg)\\\\s*'+b.id+'(?:\\\\b|$)','i').test(ev.location))?.id||'';\n const type=['Lecture','Tutorial','Workshop','Seminar','Practical'].find(t=>ev.summary.toLowerCase().includes(t.toLowerCase()))||'Class';\n return '<div class=\"schedule-row\"><b>'+esc(ev.date)+' · '+esc(ev.start)+'–'+esc(ev.end)+'</b><p class=\"meta\" data-i18n-skip>'+esc(ev.summary+' · '+ev.location)+'</p>'+\n scheduleCourseField(code)+schedulePlaceField(place)+'<input type=\"hidden\" name=\"date\" value=\"'+esc(ev.date)+'\"><input type=\"hidden\" name=\"start\" value=\"'+esc(ev.start)+'\"><input type=\"hidden\" name=\"end\" value=\"'+esc(ev.end)+'\"><input type=\"hidden\" name=\"type\" value=\"'+esc(type)+'\"></div>';\n}\nfunction showCourseSuggestions(input){\n const box=input.closest('.schedule-course')?.querySelector('.schedule-suggestions');if(!box)return;\n const q=input.value.trim().toLowerCase(),matches=data.courses.filter(c=>q?(c.code+' '+c.name).toLowerCase().includes(q):me().courses.includes(c.code)).slice(0,8);\n box.innerHTML=matches.map(c=>'<button type=\"button\" data-sched-action=\"pick\" data-code=\"'+esc(c.code)+'\"><b>'+esc(c.code)+'</b> · '+esc(c.name)+'</button>').join('');\n box.hidden=!matches.length;\n}\ndocument.addEventListener('input',e=>{\n if(e.target.matches('.schedule-course input'))showCourseSuggestions(e.target);\n});\ndocument.addEventListener('focusin',e=>{\n if(e.target.matches('.schedule-course input'))showCourseSuggestions(e.target);\n});\nlet weekDrag=null;\ndocument.addEventListener('pointerdown',e=>{\n const area=e.target.closest('.week-slot-area');if(!area||e.target.closest('[data-week-block]')||e.button!==0)return;\n const rect=area.getBoundingClientRect(),y=Math.max(0,Math.min(rect.height-1,e.clientY-rect.top));\n weekDrag={area,id:e.pointerId,y,first:Number(area.dataset.first),height:rect.height};\n const ghost=document.createElement('div');ghost.className='week-drag-preview';area.appendChild(ghost);\n weekDrag.ghost=ghost;ghost.style.top=y+'px';ghost.style.height='16px';\n area.setPointerCapture(e.pointerId);e.preventDefault();\n});\ndocument.addEventListener('pointermove',e=>{\n if(!weekDrag||e.pointerId!==weekDrag.id)return;\n const {area,y,height,ghost}=weekDrag,y2=Math.max(0,Math.min(height-1,e.clientY-area.getBoundingClientRect().top));\n ghost.style.top=Math.min(y,y2)+'px';ghost.style.height=Math.max(16,Math.abs(y-y2))+'px';\n});\ndocument.addEventListener('pointerup',e=>{\n if(!weekDrag||e.pointerId!==weekDrag.id)return;\n const {area,y,first,height,ghost}=weekDrag;ghost.remove();weekDrag=null;\n const y2=Math.max(0,Math.min(height-1,e.clientY-area.getBoundingClientRect().top));\n const snap=v=>Math.floor(v/64*4)*15+first*60;\n const start=snap(Math.min(y,y2)),end=Math.min(1439,Math.max(start+15,Math.abs(y-y2)<5?start+60:snap(Math.max(y,y2))+15));\n const fmt=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');\n editWeekBlock(null,area.dataset.weekDate,fmt(start),fmt(end));\n});\ndocument.addEventListener('pointercancel',()=>{weekDrag?.ghost?.remove();weekDrag=null});\ndocument.addEventListener('keydown',e=>{\n if(e.target.matches('.week-slot-area')&&['Enter',' '].includes(e.key)){e.preventDefault();editWeekBlock(null,e.target.dataset.weekDate,'09:00','10:00')}\n});\ndocument.addEventListener('click',async e=>{\n const block=e.target.closest('[data-week-block]'),wa=e.target.closest('[data-week-action]');\n if(block){editWeekBlock(Number(block.dataset.weekBlock));return}\n if(wa&&weekDraft){\n  const a=wa.dataset.weekAction;\n  try{\n   if(a==='dismiss'){$('#weekClassEditor').innerHTML='';return}\n   if(a==='hours'){weekDraft.extended=!weekDraft.extended;drawWeekGrid();wa.textContent=weekDraft.extended?'Show standard hours':'Show extended hours';return}\n   if(a==='delete'){weekDraft.entries.splice(Number(wa.dataset.index),1);weekDraft.dirty=true;$('#weekClassEditor').innerHTML='';drawWeekGrid();return}\n   if(a==='cancel'){closeModal();return}\n   if(['prev','next','today'].includes(a)){\n    if((weekDraft.dirty||$('#weekBlockForm'))&&!confirm('Discard unsaved changes and change week?'))return;\n    const today=todayISO();\n    weekDraft.start=a==='today'?scheduleAddDate(today,-((new Date(today+'T00:00:00Z').getUTCDay()+6)%7)):scheduleAddDate(weekDraft.start,a==='prev'?-7:7);\n    loadWeekDraft();drawWeekEditor();return;\n   }\n   if(a==='save'){\n    if($('#weekBlockForm')){toast('Apply or close the class editor first.');return}\n    const rows=changedWeekRows();if(rows.length>500)throw Error('Timetable limit is 500 classes.');\n    wa.disabled=true;await updatePersonal('schedule',{rows});\n    const today=todayISO(),base=scheduleAddDate(today,-((new Date(today+'T00:00:00Z').getUTCDay()+6)%7));\n    timetableWeekOffset=Math.round((Date.parse(weekDraft.start+'T00:00:00Z')-Date.parse(base+'T00:00:00Z'))/604800000);\n    weekDraft=null;closeModal();render();toast('Timetable saved');return;\n   }\n  }catch(err){toast(err.message)}finally{wa.disabled=false}return;\n }\n const target=e.target.closest('[data-sched-action]');\n if(!target){if(!e.target.closest('.schedule-course'))document.querySelectorAll('.schedule-suggestions').forEach(b=>b.hidden=true);return}\n const a=target.dataset.schedAction;\n try{\n  if(a==='pick'){const field=target.closest('.schedule-course');field.querySelector('input').value=target.dataset.code;field.querySelector('.schedule-suggestions').hidden=true;return}\n  if(a==='importBack'){closeModal();return}\n  if(a==='preview'){\n   const file=$('#scheduleIcs').files[0],date=$('#scheduleWeekDate').value,status=$('#scheduleStatus'),preview=$('#schedulePreview');\n   preview.innerHTML='';\n   if(!file||file.size>2000000||!date)throw Error('Choose an .ics file under 2 MB and a week.');\n   const parsed=TimetableICS.parse(await file.text(),date);\n   status.textContent=parsed.events.length+' events found. Skipped: '+parsed.skipped+'. Check each course and building.';\n   if(parsed.events.length>500)throw Error('Too many classes');\n   if(parsed.events.length)preview.innerHTML='<form id=\"scheduleImportForm\">'+parsed.events.map(importRow).join('')+'<button class=\"primary\" type=\"submit\">Add these classes</button></form>';\n  }\n }catch(err){toast(err.message)}\n});\ndocument.addEventListener('change',e=>{\n if(e.target.closest('#weekBlockForm')&&e.target.name==='repeat'){\n  $('#weekRepeatUntil').hidden=!e.target.checked;$('#weekRepeatUntil input').required=e.target.checked;\n }\n});\ndocument.addEventListener('submit',async e=>{\n const f=e.target;if(!['weekBlockForm','scheduleImportForm'].includes(f.id))return;e.preventDefault();\n const submit=f.querySelector('[type=submit]');submit.disabled=true;\n try{\n  if(f.id==='weekBlockForm'){\n   const b=Object.fromEntries(new FormData(f));b.code=b.code.trim().toUpperCase();\n   const until=b.repeat?b.until:'';\n   expandClass({...b,repeat:until?'weekly':'none',until});\n   if(b.date<weekDraft.start||b.date>scheduleAddDate(weekDraft.start,6))throw Error('Choose a date in this week.');\n   const idx=f.dataset.index===''?null:Number(f.dataset.index),old=idx===null?{}:weekDraft.entries[idx];\n   const entry={...old,code:b.code,date:b.date,day:scheduleWeekday(b.date),start:b.start,end:b.end,place:b.place,room:b.room,type:b.type,_until:until};\n   if(idx===null)weekDraft.entries.push(entry);else weekDraft.entries[idx]=entry;\n   weekDraft.dirty=true;$('#weekClassEditor').innerHTML='';drawWeekGrid();return;\n  }\n  const additions=[...f.querySelectorAll('.schedule-row')].map(row=>{\n   const b=Object.fromEntries([...row.querySelectorAll('input,select')].map(x=>[x.name,x.value]));return expandClass(b)[0];\n  });\n  const updated=[...me().schedule];\n  for(const r of additions)if(!updated.some(x=>x.date===r.date&&x.code===r.code&&x.start===r.start&&x.end===r.end&&x.place===r.place))updated.push(r);\n  if(updated.length>500)throw Error('Timetable limit is 500 classes.');\n  await updatePersonal('schedule',{rows:updated});closeModal();render();toast('Timetable saved');\n }catch(err){toast(err.message)}finally{submit.disabled=false}\n});\ndocument.addEventListener('change',e=>{\n if(e.target.id!=='scheduleJump'||!e.target.value)return;\n const date=e.target.value,today=todayISO(),base=scheduleAddDate(today,-((new Date(today+'T00:00:00Z').getUTCDay()+6)%7));\n timetableWeekOffset=Math.floor((Date.parse(date+'T00:00:00Z')-Date.parse(base+'T00:00:00Z'))/604800000);\n day=scheduleWeekday(date);pin='';render();\n});\n\nfunction confirmWeekClose(){\n if(!$('#weeklyGrid'))return true;\n if(weekDraft&&(weekDraft.dirty||$('#weekBlockForm'))&&!confirm('Discard unsaved changes?'))return false;\n weekDraft=null;return true;\n}\n"},"style.css":{"type":"text/css; charset=utf-8","body":":root{--ink:#172b48;--muted:#62738a;--blue:#245bb0;--nav:#142b4c;--line:#dce4ef;--bg:#f4f7fb;--white:#fff;--soft:#eaf1fc;--danger:#a33732;--radius:15px}*{box-sizing:border-box}body{margin:0;color:var(--ink);background:var(--bg);font:14px/1.5 Inter,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif}button,input,select,textarea{font:inherit}button{cursor:pointer;color:inherit;border:0;background:none}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid #76a4f5;outline-offset:2px}a{color:var(--blue);text-decoration:none}a:hover{text-decoration:underline}h1,h2,h3,p{margin:0}h1{font-size:34px;letter-spacing:-1.6px;line-height:1.2}h2{font-size:20px;letter-spacing:-.6px}h3{font-size:16px;letter-spacing:-.2px}.muted,small{color:var(--muted)}.muted{font-size:13px}.eyebrow{font-size:10px;font-weight:750;letter-spacing:1.6px;text-transform:uppercase;color:var(--muted)}#app{display:flex;min-height:100vh}#sidebar{width:232px;flex:none;background:var(--nav);color:#d1ddef;position:sticky;top:0;height:100vh;display:flex;flex-direction:column;padding:25px 16px;overflow:auto}.brand{display:flex;align-items:center;gap:12px;color:white;font-size:25px;font-weight:750;letter-spacing:-1.4px;margin:0 8px 35px}.brandmark{width:35px;height:35px;color:#a9c8ff}.sidecaption{padding:12px 12px 8px;font-size:10px;letter-spacing:1.6px;color:#92a9c8;font-weight:700}.navitem,.quick{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:11px 12px;border-radius:9px;color:#d1ddef;margin:2px 0;font-weight:550}.navitem.active,.navitem:hover,.quick:hover{background:#29476e;color:white}.navitem.active{box-shadow:inset 3px 0 #91b6ff}.ico{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none}.quick{font-size:13px;padding:9px 12px}.swatch{width:9px;height:9px;border-radius:3px;background:var(--blue);flex:none}.sidebottom{margin-top:auto;border-top:1px solid #385071;padding-top:16px}.sidebottom small{color:#a4b7d0}.avatar{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:#dce9ff;color:#254e94;font-weight:750;flex:none}.workspace{min-width:0;flex:1}#header{height:70px;background:white;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 34px;gap:16px;position:sticky;top:0;z-index:2}.global{display:flex;align-items:center;gap:10px;background:#f3f6fa;border:1px solid #e0e7f0;border-radius:10px;padding:9px 12px;width:min(440px,65%);color:var(--muted)}.global input{border:0;background:transparent;outline:none;width:100%;min-width:0;color:var(--ink)}.account{display:flex;align-items:center;gap:9px;font-weight:650}.mainpad,#main{max-width:1600px;margin:0 auto;padding:30px 34px 50px}.pagetitle{display:flex;justify-content:space-between;align-items:center;gap:14px;margin-bottom:24px}.pagetitle p{margin-top:5px}.row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.between{display:flex;justify-content:space-between;align-items:center;gap:12px}.panel{background:white;border:1px solid var(--line);border-radius:var(--radius);padding:21px;min-width:0;box-shadow:0 2px 5px #203c6205}.panelhead{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:16px}.dashboardgrid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(280px,1fr);gap:18px;align-items:start}.lowergrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:18px}.btn,.primary,.subtle{display:inline-flex;justify-content:center;align-items:center;gap:7px;border:1px solid var(--line);border-radius:9px;padding:9px 13px;background:white;font-weight:650;font-size:13px;white-space:nowrap}.primary{background:var(--blue);border-color:var(--blue);color:white}.primary:hover{background:#194990}.subtle{background:transparent;border-color:transparent;color:var(--blue);padding:6px}.seg{display:inline-flex;background:#edf2f8;border-radius:9px;padding:3px;gap:2px}.seg button{border-radius:7px;padding:5px 11px;font-size:12px;font-weight:650;color:var(--muted)}.seg button.active{background:white;color:var(--ink);box-shadow:0 1px 4px #203c621c}.daystrip{display:flex;gap:4px;margin:12px 0 15px}.daystrip button{flex:1;padding:7px 3px;border-radius:8px;font-size:12px;color:var(--muted)}.daystrip button.active{background:var(--soft);color:var(--blue);font-weight:700}.classitem{display:flex;gap:12px;padding:13px 0;border-top:1px solid var(--line);align-items:flex-start}.classitem.selected .classbox{border-color:#91b2ec;background:#f0f5ff}.clock{font-size:12px;font-weight:700;min-width:45px;padding-top:7px;color:var(--muted)}.classbox{border:1px solid var(--line);border-left:4px solid var(--course,#5686d2);border-radius:10px;background:#f8faff;padding:10px 12px;text-align:left;flex:1;min-width:0}.classbox b{display:block;color:var(--course,#245bb0)}.classbox .muted{margin-top:3px}.badge{display:inline-flex;align-items:center;border-radius:20px;padding:3px 9px;background:var(--soft);color:var(--blue);font-size:11px;font-weight:700}.warn{background:#fff2de;color:#885313;border-radius:9px;padding:10px 12px;font-size:12px;margin:10px 0}.info{background:var(--soft);border-radius:10px;padding:12px;color:#31517d;font-size:13px;margin:12px 0}.mapframe{width:100%;height:215px;border:1px solid var(--line);border-radius:11px;background:#e9f0e8;display:block}.locationlist{display:flex;flex-direction:column;gap:6px;margin-top:12px}.location{padding:8px 10px;border-radius:8px;text-align:left;display:flex;align-items:center;gap:9px;border:1px solid var(--line);font-size:13px}.location.active{background:var(--soft);border-color:#a9c4ee}.item{border-top:1px solid var(--line);padding:13px 0}.item:first-child{border-top:0}.itemtitle{font-weight:680;font-size:15px;text-align:left;padding:0}.itemtitle:hover{color:var(--blue)}.meta{font-size:12px;color:var(--muted);margin-top:4px}.toolbar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:18px}.field,input.control,select.control,textarea.control{border:1px solid #c9d5e5;border-radius:9px;background:white;padding:10px 12px;color:var(--ink)}.field{display:flex;flex-direction:column;gap:5px;margin:12px 0;font-size:13px;font-weight:650;border:0;padding:0}.field input,.field select,.field textarea{border:1px solid #c9d5e5;border-radius:9px;padding:10px 12px;background:white;color:var(--ink);width:100%}.field textarea{min-height:110px;resize:vertical}.grow{flex:1;min-width:140px}.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:15px}.coursecard{display:flex;flex-direction:column;gap:8px;border-top:4px solid var(--course,#5686d2)}.code{font-size:12px;font-weight:750;letter-spacing:.7px;color:var(--blue)}.tabs{display:flex;gap:6px;border-bottom:1px solid var(--line);margin-bottom:20px;overflow:auto}.tabs button{padding:10px 12px;white-space:nowrap;color:var(--muted);font-weight:650;border-bottom:2px solid transparent}.tabs button.active{color:var(--blue);border-color:var(--blue)}.detailgrid{display:grid;grid-template-columns:2fr 1fr;gap:18px}.list{display:flex;flex-direction:column;gap:12px}.prose{white-space:pre-wrap;overflow-wrap:anywhere;margin:12px 0}.empty{padding:20px;color:var(--muted);font-size:13px;text-align:center;background:#f6f8fc;border-radius:10px}.overlay{position:fixed;inset:0;background:#10233b80;z-index:5;display:grid;place-items:center;padding:15px}.dialog{width:min(100%,520px);max-height:90vh;overflow:auto;background:white;border-radius:17px;padding:22px;box-shadow:0 15px 55px #10233b35}.dialog .between{margin-bottom:10px}.actions{display:flex;justify-content:flex-end;gap:8px;margin-top:18px}.weekgrid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}.weekcol{background:#f3f6fb;border-radius:9px;padding:7px;min-width:0}.weekcol .classbox{width:100%;margin-top:7px;padding:7px;font-size:11px;overflow-wrap:anywhere}.footnote{font-size:12px;color:var(--muted);margin-top:20px}.rating{font-size:23px;font-weight:750}.ratinggrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.ratinggrid>div{background:#f1f5fb;border-radius:9px;padding:12px}.check{display:flex;gap:8px;align-items:flex-start;margin:10px 0}.check input{margin-top:4px}#toast{position:fixed;bottom:18px;right:18px;z-index:10;background:var(--nav);color:white;padding:12px 18px;border-radius:10px;display:none;max-width:90vw}.danger{color:var(--danger)}.divider{border-top:1px solid var(--line);margin:15px 0}.mobilebrand{display:none}\n@media(max-width:1100px){#sidebar{width:190px;padding:22px 12px}#main{padding:24px}.dashboardgrid{grid-template-columns:1fr}.mapframe{height:240px}}@media(max-width:700px){#app{display:block}#sidebar{position:static;width:100%;height:auto;padding:12px;display:block}.brand{margin:0 4px 9px;font-size:21px}.brandmark{width:28px;height:28px}.sidenav{display:flex;overflow:auto}.navitem{width:auto;white-space:nowrap;padding:8px;gap:6px;font-size:12px}.sidecaption,.quicklist,.sidebottom{display:none}#header{height:57px;padding:0 14px}.global{width:70%}.account span:not(.avatar){display:none}#main{padding:16px}.lowergrid,.detailgrid{grid-template-columns:1fr}.panel{padding:15px}h1{font-size:27px}.pagetitle{align-items:flex-start}.weekgrid{grid-template-columns:1fr}.ratinggrid{grid-template-columns:1fr 1fr}}\n.opp-tabs{margin-bottom:14px}.opp-section{margin:20px 0 26px}.opp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:15px}.opp-card{display:flex;flex-direction:column;gap:9px;align-items:flex-start}.opp-card .between,.opp-card-foot{width:100%}.opp-card h3{font-size:19px;line-height:1.3}.opp-card-foot{margin-top:auto;padding-top:9px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:7px;flex-wrap:wrap}.opp-card .row{gap:5px}\n.horizontal{overflow-x:auto;white-space:nowrap;scrollbar-width:thin}.horizontal button{flex:none}.filterbar{display:flex;gap:7px;padding:2px 0 14px;margin-bottom:12px}.filterbar button{border:1px solid var(--line);background:white;border-radius:20px;padding:7px 13px;color:var(--muted);font-weight:600;font-size:13px}.filterbar button.selected{background:var(--blue);border-color:var(--blue);color:white}.tabs.horizontal{scrollbar-width:thin}.coursecard .row{margin-top:auto}summary{cursor:pointer}\n\n.travel-leg{border-left:3px solid #a9c4ee;background:#f1f5fc;color:var(--ink);border-radius:8px;padding:9px 12px;font-size:12px;margin:7px 0 7px 12px}\n.travel-leg small{display:block}.route-list .travel-leg{margin-left:0}.route-list .warn a,.travel-leg a{font-size:12px;font-weight:650}.clock{white-space:nowrap;line-height:1.6}\n\n.assessment-bar{height:10px;display:flex;overflow:hidden;border-radius:8px;margin:12px 0}.assessment-row{font-size:13px;padding:7px 0;border-bottom:1px solid var(--line)}.assessment-row:last-child{border:0}\n\n/* Personal profiles */\n.profile-page{max-width:1120px;margin:0 auto}.profile-hero{background:white;border:1px solid var(--line);border-radius:18px;overflow:hidden;box-shadow:0 3px 10px #142b4c0a}\n.profile-banner{height:145px;background:linear-gradient(110deg,#142b4c,#24568e 65%,#387cb1);overflow:hidden}.profile-banner svg{width:100%;height:100%;display:block}\n.profile-intro{display:flex;align-items:flex-start;justify-content:space-between;padding:0 28px;height:45px}.profile-intro>.btn{margin-top:15px}\n.profile-monogram{width:96px;height:96px;display:grid;place-items:center;position:relative;top:-45px;border:5px solid white;border-radius:50%;background:#dbe9fb;color:#204b83;font-weight:750;font-size:30px;letter-spacing:-1px;box-shadow:0 2px 8px #142b4c22}\n.profile-identity{padding:0 28px 25px}.profile-identity h1{font-size:29px;letter-spacing:-1px}.profile-headline{font-size:16px;color:#304663;margin-top:4px}.profile-location{display:flex;align-items:center;gap:5px;color:var(--muted);font-size:13px;margin-top:8px}.profile-location .ico{width:15px;height:15px}\n.profile-tabs{margin:18px 0 20px}.profile-columns{display:grid;grid-template-columns:minmax(0,1.8fr) minmax(230px,1fr);gap:18px;align-items:start}.profile-tags{display:flex;gap:7px;flex-wrap:wrap;margin-top:12px}.profile-tags .badge,.course-chip{background:#eaf1fc;color:#245bb0;border-radius:20px;padding:5px 10px;font-size:12px;font-weight:650}.course-chip:hover{background:#d7e5fa}\n.profile-stat{display:flex;flex-direction:column;border-bottom:1px solid var(--line);padding:11px 0}.profile-stat span{font-size:12px;color:var(--muted)}\n.profile-fieldset{border:0;border-top:1px solid var(--line);padding:12px 0;margin:14px 0}.profile-fieldset legend{font-size:13px;font-weight:700;padding-right:10px}.profile-checkgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:0 12px}.profile-checkgrid .check{margin:5px 0;font-size:13px}\n@media(max-width:760px){.profile-columns{grid-template-columns:1fr}.profile-banner{height:110px}.profile-intro,.profile-identity{padding-left:16px;padding-right:16px}}\n\n/* Academic calendar */\n.academic-calendar{margin-top:18px}.cal-status{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:12px;margin:0 0 16px;flex-wrap:wrap}.cal-status-dot{width:9px;height:9px;border-radius:50%;background:#a5b0bf}.cal-status-dot.connected{background:#25845b}\n.cal-columns{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(240px,.85fr);gap:22px;align-items:start}.cal-month{margin-bottom:10px}.cal-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px}.cal-weekday{text-align:center;color:var(--muted);font-size:11px;font-weight:700;padding:5px 0}\n.cal-day,.cal-blank{min-height:46px;border-radius:8px}.cal-day{display:flex;flex-direction:column;align-items:center;justify-content:center;border:1px solid transparent;font-size:13px;font-weight:600}.cal-day:hover{background:var(--soft)}.cal-day.today{border-color:#83a9e1}.cal-day.selected{background:#245bb0;color:white}.cal-dots{display:flex;gap:3px;height:7px;align-items:center}.cal-dots i,.cal-legend i,.cal-mark{display:inline-block;width:7px;height:7px;border-radius:50%;background:#75889e}\n.cal-dots .assignment,.cal-legend .assignment,.cal-mark.assignment{background:#397ac4}.cal-dots .quiz,.cal-legend .quiz,.cal-mark.quiz{background:#8c61b9}.cal-dots .exam,.cal-legend .exam,.cal-mark.exam{background:#bd5941}.cal-dots .event,.cal-legend .event,.cal-mark.event{background:#32887b}\n.cal-legend{display:flex;gap:12px;flex-wrap:wrap;margin:12px 0;font-size:11px;color:var(--muted)}.cal-legend span{display:flex;align-items:center;gap:5px}\n.cal-agenda{background:#f5f8fc;border:1px solid var(--line);border-radius:12px;padding:15px}.cal-event{display:flex;align-items:flex-start;gap:8px;padding:11px 0;border-bottom:1px solid var(--line)}.cal-mark{width:9px;height:9px;flex:none;margin-top:6px}.cal-event-body{flex:1;min-width:0;overflow-wrap:anywhere}.cal-event .badge{font-size:10px;padding:2px 6px}.cal-event .subtle{padding:3px;font-size:11px}.cal-changes{margin-bottom:12px;color:var(--blue);font-size:13px}\n@media(max-width:850px){.cal-columns{grid-template-columns:1fr}.academic-calendar .panelhead{align-items:flex-start;flex-wrap:wrap}}\n.cal-due{font-size:10px;font-weight:700;color:#865416;background:#fff0d5;border-radius:12px;padding:2px 7px}\n.cal-reminder{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:-8px 0 14px}.cal-reminder small{font-size:11px}\n\n/* Course accents follow the discipline, including courses not followed by the user. */\n.coursecard{background:color-mix(in srgb,var(--course,#5686d2) 4%,white);border-top-color:var(--course,#5686d2)}\n.coursecard .code{color:var(--course,#245bb0);background:color-mix(in srgb,var(--course,#5686d2) 11%,white);border-radius:7px;padding:4px 8px;align-self:flex-start}\n\n.coursecard.slytherin{box-shadow:inset 0 -2px 0 #aeb5bd,0 2px 5px #203c6205}.coursecard.slytherin .code{border:1px solid #aeb5bd}\n\n.course-picker-group{border:1px solid var(--line);border-radius:9px;padding:10px;margin-top:8px}\n.course-picker-group summary{cursor:pointer;font-weight:650}\n.course-picker-group .profile-checkgrid{grid-template-columns:repeat(auto-fit,minmax(220px,1fr));margin-top:8px}\n.course-option[hidden],.course-picker-group[hidden]{display:none}\n#hubResults{margin-top:16px}\n\n.course-filter{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:-4px 0 16px}\n.course-filter button{border:1px solid var(--line);background:white;border-radius:20px;padding:7px 13px;font-size:13px;font-weight:650;color:var(--muted)}\n.course-filter button.selected{background:var(--soft);border-color:#a9c4ee;color:var(--blue)}\n.picker-results{max-height:48vh;overflow:auto}\n.picker-option{display:block;width:100%;text-align:left;border:1px solid transparent;border-radius:8px;padding:8px 10px}\n.picker-option:hover,.picker-option.current{background:var(--soft);border-color:#a9c4ee}\n.picker-option small{display:block;color:var(--muted)}\n.picker-area{border-top:1px solid var(--line);padding:8px 0}\n.picker-area summary{font-weight:650;padding:4px}\n.publication-results{max-height:240px;overflow:auto;border:1px solid var(--line);border-radius:10px;padding:8px;background:white}\n.publication-option{display:flex;align-items:center;gap:10px;padding:9px 10px;border:1px solid transparent;border-radius:8px;cursor:pointer}\n.publication-option:hover,.publication-option:has(input:checked){background:var(--soft);border-color:#a9c4ee}\n.publication-option input{accent-color:var(--blue)}.publication-option small{display:block}\n.publication-course{border:1px solid var(--line);border-radius:12px;padding:14px;margin:12px 0}\n.publication-modes{display:flex;gap:5px;background:var(--bg);padding:4px;border-radius:9px;margin:12px 0}\n.publication-modes button{flex:1;border-radius:7px;padding:8px;font-weight:650;color:var(--muted)}\n.publication-modes button[aria-pressed=true]{background:white;color:var(--blue);box-shadow:0 1px 4px #172b4820}\n.publication-course [hidden]{display:none!important}\n.publication-selected{border-top:1px solid var(--line);margin-top:10px;padding-top:8px;font-size:13px;font-weight:650}\n.publication-selection{display:flex;align-items:center;justify-content:space-between;gap:8px}\n.publication-selection button{color:var(--blue);font-size:12px;white-space:nowrap}\n.profile-share-option{font-size:13px;color:var(--muted);margin-bottom:0}\n\n/* Account menu and section-based profile editing */\n.account-wrap{position:relative}\n.account-menu{position:absolute;right:0;top:calc(100% + 8px);width:220px;background:white;border:1px solid var(--line);border-radius:12px;padding:7px;box-shadow:0 8px 24px #142b4c25;z-index:4}\n.account-menu[hidden]{display:none}\n.account-menu-head{padding:9px 10px;border-bottom:1px solid var(--line);margin-bottom:5px}\n.account-menu-head small{display:block;color:var(--muted);margin-top:3px}\n.menu-item{display:block;width:100%;text-align:left;padding:9px 10px;border-radius:7px;font-size:13px}\n.menu-item:hover{background:var(--soft);color:var(--blue)}\n.avatar,.profile-monogram{overflow:hidden}\n.avatar img,.profile-monogram img{width:100%;height:100%;object-fit:cover}\n.settings-layout{display:grid;grid-template-columns:185px minmax(0,1fr);gap:18px;align-items:start}\n.settings-nav{display:flex;flex-direction:column;gap:4px;background:white;border:1px solid var(--line);border-radius:12px;padding:8px}\n.settings-nav button{text-align:left;padding:10px 12px;border-radius:8px;color:var(--muted);font-weight:650}\n.settings-nav button.active{background:var(--soft);color:var(--blue)}\n.dialog .picker-results .check{font-weight:500;padding-left:8px}\n@media(max-width:700px){.settings-layout{grid-template-columns:1fr}.settings-nav{flex-direction:row;overflow:auto}.settings-nav button{white-space:nowrap}}\n\n/* Notification inbox */\n.header-tools{display:flex;align-items:center;gap:16px}\n.notification-wrap{position:relative}\n.notification-bell{position:relative;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;color:var(--ink)}\n.notification-bell:hover{background:var(--soft)}\n.notification-count{position:absolute;top:-2px;right:-4px;min-width:17px;height:17px;padding:0 4px;border-radius:12px;background:#b82f38;color:white;font-size:10px;line-height:17px;font-weight:700;text-align:center}\n.notification-menu{position:absolute;right:0;top:calc(100% + 8px);width:min(360px,calc(100vw - 30px));background:white;border:1px solid var(--line);border-radius:13px;box-shadow:0 8px 28px #142b4c26;overflow:hidden;z-index:4}\n.notification-menu[hidden]{display:none}\n.notification-menu-head,.notification-menu-foot{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid var(--line)}\n.notification-menu-foot{justify-content:center;border-bottom:0;border-top:1px solid var(--line)}\n.notification-menu-list{max-height:55vh;overflow:auto}\n.notification-empty{text-align:center;color:var(--muted);padding:22px 12px;font-size:13px}\n.notification-row{display:flex;gap:10px;width:100%;text-align:left;padding:13px 14px;border-bottom:1px solid var(--line);background:white;text-decoration:none;color:inherit}\n.notification-row:last-child{border-bottom:0}\n.notification-row:hover,.notification-row.unread{background:#f0f5fd}\n.notification-dot{width:8px;height:8px;border-radius:50%;margin-top:7px;flex:none;background:transparent}\n.notification-row.unread .notification-dot{background:var(--blue)}\n.notification-text{display:flex;flex-direction:column;gap:3px;min-width:0;overflow-wrap:anywhere}\n.notification-text small,.notification-text span{color:var(--muted);font-size:12px}\n.notification-text b{font-size:14px;font-weight:650}\n@media(max-width:700px){.header-tools{gap:6px}.notification-menu{right:-45px}.account span:not(.avatar){display:none}}\n\n.language-select{border:1px solid var(--line);border-radius:8px;background:white;color:var(--ink);padding:6px 8px;font-size:13px;font-weight:650}\n@media(max-width:700px){.header-tools{gap:4px}.language-select{padding:5px 4px}.notification-menu{right:-45px}}\n\n/* Community filters */\n.community-course-field,.community-type-field{margin:0 0 18px}\n.filter-label{display:block;font-size:13px;font-weight:650;color:var(--ink);margin-bottom:7px}\n.community-course-trigger{display:flex;align-items:center;gap:10px;min-height:42px;width:min(100%,390px);padding:8px 12px;border:1px solid #c4d3e5;border-radius:8px;background:var(--white);text-align:left;font-weight:600}\n.community-course-trigger:hover{border-color:var(--blue)}\n.course-filter-icon{width:18px;height:18px;color:var(--blue);flex:none}\n.course-trigger-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.community-type-options{flex-wrap:wrap;padding:0;margin:0;gap:7px}\n.community-type-options button{white-space:nowrap}\n.community-results-head{display:flex;justify-content:space-between;align-items:center;gap:12px;border-top:1px solid var(--line);padding:14px 0}\n.community-sort{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:13px}\n.community-sort select{min-height:36px;padding:5px 9px;border-radius:8px}\n.picker-scopes{display:flex;gap:8px;margin:4px 0 14px}\n.picker-scope{padding:8px 12px;border:1px solid var(--line);border-radius:8px;background:white;font-weight:600}\n.picker-scope.current{background:var(--soft);border-color:#a9c4ee;color:var(--blue)}\n\n.picker-footer{border-top:1px solid var(--line);margin-top:14px;padding-top:12px}\n.picker-selection{display:flex;flex-direction:column;gap:2px;overflow-wrap:anywhere}\n.picker-selection small{color:var(--muted)}\n.picker-footer .actions{margin-top:10px}\n.picker-option b{display:block}\n.overlay:has(#coursePickerResults) .dialog{animation:picker-appear .16s ease-out}\n@keyframes picker-appear{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}\n@media(prefers-reduced-motion:reduce){.overlay:has(#coursePickerResults) .dialog{animation:none}}\n\n.author-link{padding:0;color:var(--blue);font:inherit;text-align:left;text-decoration:underline;text-decoration-color:transparent;text-underline-offset:3px}\n.author-link:hover{text-decoration-color:currentColor}\n.anonymous-field{margin-top:12px}\n.anonymous-hint{font-size:12px;margin:3px 0 10px}\n.contact-card{display:flex;align-items:center;gap:12px;margin:10px 0 18px}\n.contact-card h3,.contact-card p{margin:0}\n.message-list{display:flex;flex-direction:column;gap:10px;margin:14px 0;max-height:52vh;overflow:auto}\n.message-bubble{align-self:flex-start;background:var(--bg);border-radius:12px;padding:8px 12px;max-width:85%;overflow-wrap:anywhere}\n.message-bubble.own{align-self:flex-end;background:var(--soft)}\n.message-bubble p{white-space:pre-wrap;margin:0}\n.message-bubble small{color:var(--muted)}\n\n/* Profile sections expand in place. */\n.profile-section{scroll-margin-top:18px}\n.profile-page>.profile-section{margin-top:16px}\n.profile-inline-form{border-top:1px solid var(--line);padding-top:16px;margin-top:12px}\n.profile-inline-form .field{margin-bottom:14px}\n.profile-inline-form textarea{width:100%;resize:vertical;min-height:120px}\n.profile-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px}\n.profile-inline-form .profile-fieldset{border-top:0;padding:0;margin:0 0 15px}\n.profile-inline-form .profile-checkgrid{grid-template-columns:repeat(auto-fit,minmax(145px,1fr))}\n.custom-career-input{display:flex;gap:8px;align-items:center}\n.custom-career-input input{flex:1;min-width:0}\n.custom-career{display:flex;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid var(--line);padding:6px 0}\n.profile-inline-form .picker-results{max-height:340px}\n@media(max-width:760px){.profile-form-grid{grid-template-columns:1fr}}\n.profile-columns .profile-form-grid{grid-template-columns:1fr}\n\n/* Editorial campus system */\n:root{\n --ink:#172b42;--muted:#586b7d;--blue:#174b83;--nav:#173450;\n --line:#d9dfdf;--bg:#f4f3ee;--white:#fffefa;--soft:#e5eef5;\n --gold:#c59b50;--paper:#fbfaf6;--display:Georgia,\"Times New Roman\",\"Noto Serif SC\",serif;\n --radius:12px\n}\nbody{font-family:Inter,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;font-size:15px}\n#app{background:var(--bg)}\n#sidebar{width:222px;background:var(--paper);color:var(--ink);border-right:1px solid var(--line);padding:24px 14px}\n.brand{color:var(--ink);gap:10px;margin:0 7px 27px;letter-spacing:-1.1px;font-size:24px}\n.brandmark{width:40px;height:40px;color:var(--nav);flex:none}\n.brand-type{display:flex;flex-direction:column;line-height:1.05}\n.brand-type small{font:650 9px/1.5 Inter,-apple-system,sans-serif;letter-spacing:1.1px;text-transform:uppercase;color:var(--muted);margin-top:3px}\n.sidecaption{color:#667684;font-size:10px;letter-spacing:1.5px;padding:14px 11px 7px}\n.navitem,.quick{color:#42566a;border-radius:7px;font-weight:550;gap:10px}\n.navitem.active,.navitem:hover,.quick:hover{background:#e4ebef;color:var(--nav)}\n.navitem.active{box-shadow:inset 3px 0 var(--blue);font-weight:700}\n.sidebottom{border-color:var(--line)}\n.sidebottom small{color:var(--muted)}\n#header{background:var(--paper);height:66px;padding:0 30px}\n.global{background:white;border-color:var(--line)}\n#main{padding:26px 30px 48px;max-width:1500px}\n.panel{background:var(--white);border:1px solid var(--line);border-radius:var(--radius);box-shadow:0 1px 2px #172b4208}\n.primary{background:var(--blue);border-radius:8px}\n.primary:hover{background:#103c6d}\n.btn,.control{border-radius:8px}\n.eyebrow{color:#5f6f7e;letter-spacing:1.4px}\n.pagetitle h1{letter-spacing:-1.4px}\n\n/* Dashboard: a compact editorial cover above an asymmetric grid. */\n.dashboard-page,.community-page{max-width:1340px;margin:0 auto}\n.dashboard-masthead{\n position:relative;display:flex;justify-content:space-between;align-items:center;\n gap:16px;overflow:hidden;background:#173450;color:#fffefa;\n border:1px solid #254661;border-radius:15px;padding:24px 30px;margin-bottom:20px\n}\n.masthead-copy{position:relative;z-index:1;min-width:0}\n.masthead-kicker{font-size:10px;text-transform:uppercase;letter-spacing:2px;font-weight:700;color:#936d2d}\n.dashboard-masthead .masthead-kicker{color:#e3bd72}\n.dashboard-masthead h1,.community-masthead h1{\n font-family:var(--display);font-weight:500;letter-spacing:-.045em;line-height:1.1\n}\n.dashboard-masthead h1{font-size:clamp(34px,4vw,54px);margin:7px 0 5px}\n.dashboard-masthead p{color:#d5e1eb;font-size:14px}\n.masthead-art{width:clamp(150px,24%,320px);flex:none;align-self:stretch;display:flex;align-items:center}\n.editorial-mark{width:100%;height:auto;overflow:visible}\n.mark-grid{stroke:#a7c2d7;stroke-width:.7;opacity:.25}\n.mark-lines{stroke:#c7d9e7;stroke-width:1;opacity:.7}\n.mark-point{fill:#e3bd72}.mark-rule{stroke:#e3bd72;stroke-width:1.5}\n.dashboard-guest{margin-bottom:16px}\n.dashboard-bento{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:16px;align-items:start}\n.dash-tile{min-width:0}\n.dash-tile>.panel{height:100%;margin:0}\n.dash-timetable{grid-column:span 7}.dash-map{grid-column:span 5}\n.dash-calendar{grid-column:span 8}.dash-discussions{grid-column:span 4}\n.dashboard-page .panel{padding:20px}\n.dashboard-page .panelhead{padding-bottom:12px;border-bottom:1px solid var(--line);margin-bottom:14px}\n.dashboard-page .panelhead h2{font-size:21px;font-weight:650;letter-spacing:-.6px}\n.dashboard-page .panelhead .eyebrow{margin-bottom:3px}\n.dashboard-page .mapframe{border-radius:8px}\n.dashboard-page .classbox{background:var(--paper);border-color:var(--line)}\n.dashboard-page .cal-columns{grid-template-columns:1fr}\n.dash-tile-footer{border-top:1px solid var(--line);padding-top:10px;margin-top:12px}\n.dashboard-page .footnote{max-width:78ch}\n\n/* Community: print-inspired masthead, focused search and readable stories. */\n.community-masthead{border-top:3px solid var(--nav);padding-top:15px}\n.community-masthead .pagetitle{margin:5px 0 17px}\n.community-masthead h1{font-size:clamp(38px,4.2vw,58px)}\n.community-page>.tabs{border-bottom:1px solid var(--line);margin-bottom:18px}\n.community-page>.tabs button{padding:11px 15px;font-weight:600}\n.community-filter-panel{\n background:var(--paper);border:1px solid var(--line);border-radius:12px;\n padding:16px 18px;margin-bottom:14px\n}\n.community-filter-panel .toolbar{margin:0 0 13px}\n.community-filter-panel .community-course-field,.community-filter-panel .community-type-field{margin-bottom:12px}\n.community-filter-panel .community-course-trigger{background:white}\n.community-filter-panel .filter-label{font-size:11px;letter-spacing:1px;text-transform:uppercase;color:var(--muted)}\n.community-filter-panel .community-results-head{padding:10px 0 0;margin-top:12px}\n.community-story-list,.community-recommended{\n background:var(--white);border:1px solid var(--line);border-radius:12px;overflow:hidden\n}\n.community-story,.community-recommended>.recommended-group{padding:18px 20px}\n.community-story+.community-story,.recommended-group+.recommended-group{border-top:1px solid var(--line)}\n.story-kicker,.story-meta{display:flex;align-items:center;gap:9px;flex-wrap:wrap}\n.story-kicker{margin-bottom:8px}\n.story-code{font:600 11px/1.4 ui-monospace,SFMono-Regular,monospace;letter-spacing:.3px;color:var(--muted)}\n.story-title{display:block;text-align:left;padding:0;font-size:20px;font-weight:650;letter-spacing:-.55px;line-height:1.3;color:var(--ink)}\n.story-title:hover{color:var(--blue);text-decoration:underline;text-underline-offset:3px}\n.story-excerpt{margin:7px 0 0;color:#485b6c;max-width:80ch;line-height:1.55;overflow-wrap:anywhere}\n.story-meta{margin-top:12px;color:var(--muted);font-size:12px}\n.story-meta span+span:before,.story-meta>.author-link+span:before{content:\"·\";margin-right:9px;color:#86929b}\n.community-resource-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:14px}\n.community-resource-story{background:var(--white);border:1px solid var(--line);border-radius:12px}\n.community-recommended>h2{padding:18px 20px 12px;font-size:22px}\n.community-recommended .recommended-group{border-top:1px solid var(--line);padding:14px 20px}\n.recommended-group>.community-story{padding:14px 0}\n.community-poll-story .itemtitle{font-size:19px;font-weight:650}\n.community-page .community-story-list>.empty,.community-page .community-resource-grid>.empty{padding:22px}\n\n@media(min-width:1350px){.dashboard-page .dash-calendar .cal-columns{grid-template-columns:minmax(0,1.1fr) minmax(200px,.9fr)}}\n@media(max-width:1100px){\n #sidebar{width:190px}\n .dashboard-page .dashboard-bento{grid-template-columns:repeat(2,minmax(0,1fr))}\n .dash-timetable,.dash-map,.dash-calendar,.dash-discussions{grid-column:span 1}\n .dash-calendar{grid-column:span 2}\n}\n@media(max-width:850px){\n .dashboard-page .dashboard-bento{grid-template-columns:1fr}\n .dash-timetable,.dash-map,.dash-calendar,.dash-discussions{grid-column:auto}\n}\n@media(max-width:700px){\n #sidebar{width:100%;padding:10px 12px;border-right:0;border-bottom:1px solid var(--line)}\n .brand{margin:0 3px 8px;font-size:20px}.brandmark{width:31px;height:31px}.brand-type small{font-size:8px}\n #header{height:55px;padding:0 12px}#main{padding:16px 12px 32px}\n .dashboard-masthead{padding:17px 18px;border-radius:12px}.masthead-art{width:100px}\n .dashboard-page .panel{padding:15px}.dashboard-bento{gap:12px}\n .community-masthead .pagetitle{flex-wrap:wrap}\n .community-filter-panel{padding:12px}.community-story,.community-recommended>.recommended-group{padding:15px}\n .story-title{font-size:18px}\n}\n\n/* Independent columns keep compact cards close together on wide screens. */\n.dashboard-bento{grid-template-columns:minmax(0,7fr) minmax(0,5fr);align-items:start}\n.dash-column{display:flex;flex-direction:column;gap:16px;min-width:0}\n.dash-tile{grid-column:auto}\n@media(max-width:850px){\n .dashboard-page .dashboard-bento{display:flex;flex-direction:column}\n .dash-column{display:contents}\n .dash-tile{width:100%}\n .dash-timetable{order:1}.dash-map{order:2}.dash-calendar{order:3}.dash-discussions{order:4}\n}\n\n.dashboard-page .classbox{border-left-color:var(--course,#5686d2)}\n\n\n/* Luxe Lookbook typography and blue glass surfaces */\n:root{\n --ink:#162b45;--muted:#506277;--blue:#245bb5;--nav:#173450;\n --line:#d2deeb;--bg:#f3f6fb;--white:#fff;--soft:#e1edff;\n --paper:#f8faff;--gold:#c9a96e;--radius:12px;\n --display:\"Playfair Display\",Georgia,\"Times New Roman\",\"Noto Serif SC\",serif\n}\n#app{background:linear-gradient(145deg,#e9f1fc 0%,#f7f9fd 42%,#edf3fc 100%)}\n#sidebar{\n background:rgba(240,246,255,.82);backdrop-filter:blur(22px) saturate(145%);\n -webkit-backdrop-filter:blur(22px) saturate(145%);\n border-color:#c6d7ed;box-shadow:3px 0 20px rgba(43,78,126,.045)\n}\n#header{\n background:rgba(235,244,255,.78);backdrop-filter:blur(20px) saturate(145%);\n -webkit-backdrop-filter:blur(20px) saturate(145%);\n border-color:#c6d7ed\n}\n.brandmark{color:#2058a1}\n.navitem.active,.navitem:hover,.quick:hover{\n background:linear-gradient(110deg,#cfe1ff,#e6f0ff);color:#164d96\n}\n.navitem.active{box-shadow:inset 3px 0 #245bb5}\n.global,.community-filter-panel{\n background:rgba(249,252,255,.80);backdrop-filter:blur(16px);\n -webkit-backdrop-filter:blur(16px)\n}\n.panel,.profile-hero,.community-story-list,.community-recommended,.community-resource-story{\n background:#fff;border:1px solid var(--line);box-shadow:none\n}\n.primary{background:#245bb5;border-color:#245bb5}\n.primary:hover{background:#194990}\n.dashboard-masthead{\n background:#173450;border-color:#315370;\n box-shadow:0 6px 18px rgba(23,52,80,.12),inset 0 1px 0 rgba(255,255,255,.1)\n}\n.dashboard-guest{background:rgba(218,234,255,.8);color:#244d82;border:1px solid #c9dff7}\n.pagetitle h1,.community-masthead h1,.profile-identity h1{\n font-family:var(--display);font-weight:400;letter-spacing:-.045em\n}\n.community-masthead{border-top:1px solid #829dbb}\n.community-masthead .masthead-kicker,.dashboard-masthead .masthead-kicker{\n color:var(--gold);letter-spacing:.23em\n}\n.community-story-list,.community-resource-grid{counter-reset:plate}\n.community-story-list>.community-story,.community-resource-grid>.community-story{\n counter-increment:plate;position:relative\n}\n.community-story-list>.community-story:after,.community-resource-grid>.community-story:after{\n content:counter(plate,decimal-leading-zero);\n position:absolute;right:20px;top:18px;\n font:400 18px/1 var(--display);color:#687f9b;pointer-events:none\n}\n.community-story-list>.community-story .story-kicker,.community-resource-grid>.community-story .story-kicker{padding-right:32px}\n.story-title{font-family:var(--display);font-weight:500;font-size:22px;letter-spacing:-.025em}\n.community-story+.community-story{border-top:1px solid #d7e1ed}\n.overlay{background:rgba(17,40,70,.37);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px)}\n.dialog,.notification-menu{\n background:rgba(250,253,255,.96);border:1px solid #c6d9ee;\n box-shadow:0 16px 50px rgba(27,58,100,.16)\n}\n@media(prefers-reduced-transparency:reduce){\n #sidebar,#header,.global,.community-filter-panel{background:#f3f7fd;backdrop-filter:none;-webkit-backdrop-filter:none}\n}\n\n/* Lookbook system across workspace pages */\n#main .pagetitle:not(.community-masthead .pagetitle){\n border-top:1px solid #829dbb;padding-top:19px;margin-bottom:24px\n}\n#main .pagetitle h1{font-family:var(--display);font-weight:400;font-size:clamp(32px,3.6vw,52px);line-height:1.12}\n#main .pagetitle p{max-width:68ch;line-height:1.6}\n#main .cards{gap:16px}\n#main .coursecard{\n border:1px solid var(--line);border-top:3px solid var(--course,var(--blue));\n border-radius:6px;padding:20px;box-shadow:none;position:relative\n}\n#main .coursecard h3{font:400 22px/1.25 var(--display);letter-spacing:-.025em}\n#main .coursecard .code{letter-spacing:1.2px}\n#main .coursecard .row{margin-top:auto;padding-top:12px;border-top:1px solid var(--line)}\n#main .panel:not(.dashboard-page .panel){border-radius:6px;box-shadow:none}\n#main .panel>h2,#main .panelhead h2,.profile-section h2{\n font-family:var(--display);font-weight:400;letter-spacing:-.025em\n}\n#main .panelhead{border-bottom:1px solid var(--line);padding-bottom:12px}\n#main .profile-hero{border-radius:8px;overflow:hidden}\n.profile-banner{background:linear-gradient(110deg,#173450,#245bb5)}\n.profile-intro,.profile-identity{background:#fff}\n.profile-page .profile-stat,.profile-page .profile-section{border-color:var(--line)}\n.profile-page .profile-tags .badge{background:#e4efff;color:#194c94}\n#main .itemtitle{font-weight:600}\n#main .tabs{border-color:#c6d7ea}\n#main .tabs button.active{border-color:var(--blue);color:var(--blue)}\n#main .field input,#main .field select,#main .field textarea{\n border-radius:5px;border-color:#c5d5e8;background:#fff\n}\n#main .control,.dialog .control{border-radius:5px}\n#main .btn,.dialog .btn{border-radius:6px}\n#main .primary,.dialog .primary{border-radius:6px}\n#main .profile-inline-form{border-top:1px solid var(--line)}\n#main .opportunity-card,#main .opportunitycard{border-radius:6px}\n#main .panel .prose{max-width:80ch;line-height:1.7}\n@media(max-width:700px){\n #main .pagetitle:not(.community-masthead .pagetitle){padding-top:12px}\n #main .pagetitle{flex-wrap:wrap}\n}\n\n/* Page-specific compositions */\n.opportunities-page .opp-tabs{border-bottom:1px solid #a8bdd6}\n.opportunities-page .opp-section{margin:26px 0}\n.opportunities-page .opp-section>.panelhead{\n border-bottom:1px solid #9db2ce;padding-bottom:12px;margin-bottom:16px\n}\n.opportunities-page .opp-section h2{font:400 28px/1.2 var(--display)}\n.opportunities-page .opp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px}\n.opportunities-page .opp-card{\n border:1px solid #c8d8ec;border-top:3px solid #3970b8;\n border-radius:6px;background:#fff;box-shadow:none;display:flex;flex-direction:column;gap:9px\n}\n.opportunities-page .opp-card h3{font:400 24px/1.22 var(--display);letter-spacing:-.025em}\n.opportunities-page .opp-card-foot{margin-top:auto;border-top:1px solid var(--line);padding-top:12px}\n#main[data-page=\"Commerce Hub\"] .coursecard{background:linear-gradient(145deg,#fff 70%,#f0f6ff)}\n#main[data-page=\"Commerce Hub\"] .tabs{background:rgba(255,255,255,.55);padding:5px 8px;border-radius:6px}\n#main[data-page=\"Settings\"] .settings-nav{\n background:rgba(236,245,255,.8);border:1px solid #c6d8ed;border-radius:8px;padding:10px\n}\n#main[data-page=\"Settings\"] .settings-layout .panel{padding:26px;border-top:3px solid #3970b8}\n#main[data-page=\"Profile\"] .profile-columns .panel{border-top:2px solid #bbcee6}\n#main[data-page=\"Profile\"] .profile-intro h1{font-family:var(--display);font-weight:400}\n\n.workspace-masthead{border-top:3px solid var(--nav);padding-top:15px}\n.workspace-masthead .pagetitle{margin:5px 0 17px;border:0!important;padding-top:0!important}\n.workspace-masthead .masthead-kicker,.community-masthead .masthead-kicker{\n color:#936d2d;letter-spacing:2px\n}\n.workspace-masthead h1,.community-masthead h1{\n font-family:var(--display);font-weight:400;font-size:clamp(38px,4.2vw,58px)!important;\n line-height:1.12;letter-spacing:-.045em\n}\n.opportunities-page .opp-tabs{border-bottom:1px solid var(--line)}\n\n/* Profile and help share the community's editorial masthead. */\n.profile-page>.workspace-masthead,.help-page>.workspace-masthead{margin-bottom:20px}\n.profile-intro-actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}\n.profile-banner{position:relative;height:180px}\n.profile-banner .cover-image{width:100%;height:100%;display:block;object-fit:cover}\n.cover-preview{display:block;width:min(100%,460px);height:110px;object-fit:cover;border:1px solid var(--line);border-radius:6px}\n.help-page .panel h2{font:400 26px/1.25 var(--display)}\n.help-page .panel{padding:24px;border-radius:6px}\n.help-page .item{padding:16px 0}\n@media(max-width:700px){.profile-intro-actions{gap:4px}.profile-banner{height:120px}}\n\n.dialog-cover-default{height:110px;width:min(100%,460px);background:linear-gradient(110deg,#173450,#245bb5);border-radius:6px}\n#dialogCoverPreview{margin:14px 0}\n.dialog #coverDialogForm .field,.dialog #introDialogForm .field{margin:14px 0}\n\n.reaction-btn{display:inline-flex;align-items:center;gap:5px;padding:6px 11px;border:1px solid var(--line);border-radius:20px;color:var(--muted);font-size:13px;background:#fff}\n.reaction-btn:hover,.reaction-btn.reacted{background:var(--soft);border-color:#9bbce9;color:var(--blue)}\n.reaction-btn:disabled{opacity:.6;cursor:wait}\n\n.contribution-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:8px;margin:12px 0}\n.contribution-grid>div{display:flex;flex-direction:column;padding:10px;border-top:1px solid var(--line)}\n.contribution-grid b{font:400 26px var(--display);color:var(--blue)}\n.reply-item{scroll-margin-top:90px}\n.reply-item.linked-reply{background:#edf4ff;box-shadow:inset 3px 0 0 var(--blue);border-radius:6px}\n\n.global-search-wrap{position:relative;width:min(440px,65%);min-width:0}\n.global-search-wrap .global{width:100%}\n.search-suggestions{position:absolute;top:calc(100% + 5px);left:0;right:0;background:#fff;border:1px solid var(--line);border-radius:8px;box-shadow:0 10px 28px #17345024;z-index:5;padding:6px}\n.search-suggestions[hidden]{display:none}\n.search-suggestion{display:flex;flex-direction:column;text-align:left;width:100%;padding:8px 12px;border-radius:5px}\n.search-suggestion:hover,.search-suggestion:focus-visible{background:var(--soft)}\n.search-group{margin:14px 0}\n.search-result+.search-result{border-top:1px solid var(--line)}\n\n.resource-history{border-top:1px solid var(--line);margin-top:16px;padding-top:12px}.resource-history summary{cursor:pointer;color:var(--blue)}\n\n.rating-distribution{max-width:400px;margin:12px 0}.rating-distribution>div{display:flex;align-items:center;gap:10px;font-size:12px}.rating-distribution progress{flex:1;accent-color:var(--blue);height:8px}.rating-distribution small{min-width:20px}\n.map-preview{display:block;position:relative}.map-preview iframe{pointer-events:none}.map-preview span{position:absolute;right:10px;bottom:10px;background:#fff;color:var(--blue);border:1px solid var(--line);border-radius:7px;padding:5px 9px;font-weight:650;box-shadow:0 2px 8px #172b4825}.reply-image{display:block;max-width:min(100%,560px);max-height:380px;object-fit:contain;border-radius:10px;margin:10px 0;border:1px solid var(--line)}\n.schedule-import{border:1px solid var(--line);border-radius:10px;padding:12px;margin:14px 0}.schedule-import summary{cursor:pointer;font-weight:700;color:var(--blue)}.schedule-import p{margin:8px 0}.schedule-row{border-top:1px solid var(--line);padding:12px 0}.schedule-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px}.schedule-fields .field{margin:5px 0}.schedule-fields select,.schedule-fields input{min-width:0}.dialog:has(#scheduleEditor){width:min(100%,680px)}\n.schedule-week-nav{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin:8px 0}.schedule-week-nav b{font-size:13px}.review-summary{display:flex;align-items:center;gap:28px;flex-wrap:wrap}.review-stars,.star-picker span[aria-hidden]{color:#b77b18;letter-spacing:2px;font-size:21px}.review-summary .rating-distribution{flex:1;min-width:170px}.star-field{border:0;padding:0;margin:14px 0}.star-field legend{font-weight:700}.star-picker{display:flex;gap:5px}.star-picker label{position:relative;cursor:pointer}.star-picker input{position:absolute;opacity:0;width:100%;height:100%;inset:0;cursor:pointer}.star-picker span[aria-hidden]{font-size:34px;color:#aeb9c8;letter-spacing:0}.star-picker label:focus-within{outline:2px solid var(--blue);border-radius:4px}.sr-only{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}\n.star-picker:has(input[value=\"1\"]:checked) label:nth-child(-n+1) span[aria-hidden]{color:#b77b18}\n.star-picker:has(input[value=\"2\"]:checked) label:nth-child(-n+2) span[aria-hidden]{color:#b77b18}\n.star-picker:has(input[value=\"3\"]:checked) label:nth-child(-n+3) span[aria-hidden]{color:#b77b18}\n.star-picker:has(input[value=\"4\"]:checked) label:nth-child(-n+4) span[aria-hidden]{color:#b77b18}\n.star-picker:has(input[value=\"5\"]:checked) label:nth-child(-n+5) span[aria-hidden]{color:#b77b18}\n.star-picker:has(label:nth-child(1):hover) label:nth-child(-n+1) span[aria-hidden]{color:#b77b18}\n.star-picker:has(label:nth-child(2):hover) label:nth-child(-n+2) span[aria-hidden]{color:#b77b18}\n.star-picker:has(label:nth-child(3):hover) label:nth-child(-n+3) span[aria-hidden]{color:#b77b18}\n.star-picker:has(label:nth-child(4):hover) label:nth-child(-n+4) span[aria-hidden]{color:#b77b18}\n.star-picker:has(label:nth-child(5):hover) label:nth-child(-n+5) span[aria-hidden]{color:#b77b18}\n.schedule-toolbar{margin:14px 0}.schedule-manage{max-height:50vh;overflow:auto}.schedule-manage-row{display:flex;align-items:center;justify-content:space-between;gap:12px;border-top:1px solid var(--line);padding:12px 0}.schedule-course{position:relative}.schedule-suggestions{position:absolute;top:100%;left:0;right:0;z-index:8;background:white;border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px #172b4825;max-height:220px;overflow:auto}.schedule-suggestions button{display:block;text-align:left;width:100%;padding:9px 12px}.schedule-suggestions button:hover,.schedule-suggestions button:focus{background:var(--soft)}.dialog:has(#datedClassForm),.dialog:has(.schedule-manage),.dialog:has(#scheduleImportForm){width:min(100%,640px)}#repeatUntil[hidden],.schedule-suggestions[hidden]{display:none}\n.schedule-week-nav input{border:1px solid var(--line);border-radius:7px;padding:5px;background:white;color:var(--ink);max-width:145px}.time-calendar{overflow:auto;border:1px solid var(--line);border-radius:10px;margin:12px 0}.time-calendar-grid{display:grid;grid-template-columns:48px repeat(7,minmax(88px,1fr));min-width:665px}.time-heading{padding:8px 3px;text-align:center;font-size:11px;font-weight:700;background:#f1f5fb;border-bottom:1px solid var(--line)}.time-labels{display:flex;flex-direction:column}.time-labels span{height:48px;padding:2px 3px;font-size:10px;color:var(--muted)}.time-column{position:relative;border-left:1px solid var(--line);background-image:linear-gradient(to bottom,var(--line) 1px,transparent 1px)}.time-event{position:absolute;overflow:hidden;text-align:left;background:#eaf1fc;border-left:3px solid var(--course);border-radius:5px;padding:3px 4px;display:flex;flex-direction:column;font-size:10px;line-height:1.25}.time-event b{color:var(--course)}.time-event span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}\n.dialog:has(#weeklyGrid){width:min(1180px,100%);max-height:94vh}\n.week-editor-scroll{overflow:auto;max-height:53vh;border:1px solid var(--line);border-radius:10px;margin:12px 0;overscroll-behavior:contain}\n.week-editor-grid{display:grid;grid-template-columns:52px repeat(7,minmax(122px,1fr));min-width:910px;align-items:start}\n.week-editor-grid .time-heading{position:sticky;top:0;z-index:3;font-size:12px;padding:9px 3px}\n.week-hour-labels{display:flex;flex-direction:column}.week-hour-labels span{height:64px;padding:3px 5px;color:var(--muted);font-size:11px}\n.week-slot-area{position:relative;cursor:crosshair;touch-action:pan-y;border-left:1px solid var(--line);background-image:linear-gradient(to bottom,var(--line) 1px,transparent 1px);outline-offset:-2px}\n.week-slot-area:hover{background-color:#f6f9ff}\n.week-edit-block{position:absolute;overflow:hidden;text-align:left;background:#e7effb;border-left:4px solid var(--course);border-radius:5px;padding:4px 5px;display:flex;flex-direction:column;font-size:11px;line-height:1.25;cursor:pointer}\n.week-edit-block b{color:var(--course)}.week-edit-block span{max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.week-edit-block:hover,.week-edit-block:focus-visible{box-shadow:inset 0 0 0 2px var(--course)}\n.week-block-form{border:1px solid var(--line);border-radius:12px;background:#f8faff;padding:15px;margin-top:12px}\n#weekRepeatUntil[hidden]{display:none}.week-block-form .schedule-suggestions{top:100%}\n.week-drag-preview{position:absolute;left:2px;right:2px;pointer-events:none;background:#326cc333;border:1px dashed var(--blue);border-radius:4px;z-index:2}\n\n\n.assessment-layout{display:flex;align-items:center;gap:clamp(16px,3vw,32px);margin:16px 0}\n.assessment-donut{position:relative;width:clamp(150px,25vw,220px);flex:0 0 auto;aspect-ratio:1}\n.assessment-donut svg{display:block;width:100%;height:100%;overflow:visible}\n.assessment-donut circle{cursor:pointer;transition:opacity .16s}\n.assessment-donut:has(.assessment-active) circle:not(.assessment-active){opacity:.55}\n.assessment-center{position:absolute;inset:24%;display:flex;align-items:center;justify-content:center;text-align:center;pointer-events:none;color:var(--ink)}\n.assessment-center strong,.assessment-center span,.assessment-center small{display:block;overflow-wrap:anywhere}\n.assessment-center strong{font-size:clamp(22px,3vw,34px);line-height:1.15;color:var(--ink)}\n.assessment-center span{font-size:13px;line-height:1.2;margin-top:3px}\n.assessment-center small{font-size:11px;line-height:1.2;color:var(--muted);margin-top:3px}\n.assessment-center [hidden]{display:none!important}\n.assessment-legend{flex:1;min-width:0}\n.assessment-legend-row{display:flex;align-items:center;gap:10px;width:100%;border:0;border-bottom:1px solid var(--line);border-radius:0;padding:9px 6px;background:transparent;text-align:left;color:var(--ink);font:inherit;cursor:pointer}\n.assessment-legend-row:last-child{border-bottom:0}\n.assessment-legend-row:hover,.assessment-legend-row.assessment-active,.assessment-legend-row:focus-visible{background:var(--soft);border-radius:7px}\n.assessment-dot{width:11px;height:11px;border-radius:50%;flex:none}\n.assessment-legend-copy{flex:1;min-width:0}\n.assessment-meta{display:block;font-size:12px;color:var(--muted);margin-top:2px}\n.assessment-legend-row strong{white-space:nowrap}\n.assessment-warning{font-size:12px;color:var(--muted)}\n@media(max-width:540px){.assessment-layout{flex-direction:column;align-items:stretch;gap:12px}.assessment-donut{width:180px;align-self:center}.assessment-center strong{font-size:28px}}\n@media(prefers-reduced-motion:reduce){.assessment-donut circle{transition:none}}\n\n.buddy-link{display:inline-flex;align-items:center;border:1px solid #b5cbe8;border-radius:8px;background:#e8f1ff;color:#174c9a;padding:5px 10px;font-size:.8rem;font-weight:600;cursor:pointer;margin:4px 0}.buddy-link:hover{background:#d8e8ff}\n\n.avatar-edit-trigger{border:0;background:transparent;padding:0;cursor:pointer;border-radius:50%}.avatar-edit-trigger:focus-visible{outline:3px solid #5687de}.author-avatar{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:#dce8fa;color:#244b81;font-weight:700;font-size:12px;overflow:hidden;flex:none}.author-avatar img{width:100%;height:100%;object-fit:cover}.author-link,.author-identity,.buddy-person{display:inline-flex;align-items:center;gap:8px}.selected-class-panel{margin-top:12px;border-left:3px solid var(--accent,#2860b7)}\n\n#avatarDialogPreview{display:flex;justify-content:center;margin:12px 0}.avatar-edit-trigger{position:relative}.avatar-edit-trigger:hover{outline:2px solid #5687de}\n\n/* Keep the avatar button's focus ring aligned with its visible image. */\n.profile-intro > .avatar-edit-trigger{\n position:relative;top:-45px;width:96px;height:96px;min-width:96px;min-height:96px;\n padding:0;border:0;display:block;flex:none;line-height:normal;background:transparent;\n outline:none;box-shadow:none;\n}\n.profile-intro > .avatar-edit-trigger .profile-monogram{position:relative;top:0}\n.profile-intro > .avatar-edit-trigger:hover{outline:none;box-shadow:none}\n.profile-intro > .avatar-edit-trigger:focus-visible{outline:2px solid #5687de;outline-offset:3px}\n#avatarDialogPreview .profile-monogram{top:0}\n\n.author-contact{display:inline-flex;align-items:center;border:0;background:transparent;padding:0;min-height:0;cursor:pointer;border-radius:50%}.author-contact:hover{box-shadow:0 0 0 2px #a9c6ef}\n\n.feedback-fab{position:fixed;right:20px;bottom:20px;z-index:15;border:1px solid #c7d6e9;border-radius:24px;background:#fff;color:#2359a8;padding:10px 18px;font:600 14px inherit;box-shadow:0 3px 12px #18345320;cursor:pointer}.feedback-fab:hover{background:#edf4ff}.feedback-fab:focus-visible{outline:2px solid #2359a8;outline-offset:3px}#feedbackError{color:#a52d31} @media(max-width:600px){.feedback-fab{right:12px;bottom:12px}}\n\n/* Keep feedback controls away from dialogs and transient notices. */\nbody:has(#dialogs .overlay) .feedback-fab{display:none}\n#toast{left:50%;right:auto;bottom:18px;transform:translateX(-50%);z-index:100;max-width:min(90vw,520px)}\n.signup-form-error{color:#a3212a;font-size:14px;line-height:1.45;margin:0 0 12px;overflow-wrap:anywhere}\n.signup-form-error:empty{display:none}\n"},"feedback.js":{"type":"application/javascript; charset=utf-8","body":"\ndocument.getElementById('feedbackEntry').addEventListener('click',()=>{\n const categories=['Feature suggestion','Problem report','Course resources','Other'];\n modal('Feedback inbox','<p class=\"muted\">Administrators can review feedback. Only the site owner can view your email.</p><form id=\"feedbackForm\">'+select('Category','category',categories.map(x=>[x,x]))+select('Identity','identity',[['anonymous','Anonymous'],['identified','Identified']],'anonymous')+\n '<div id=\"feedbackIdentity\" hidden>'+(data.user?'<p class=\"muted\">Your account name and email will be included.</p>':field('Display name','name',{max:60})+field('Email','email',{type:'email',max:254}))+'</div>'+\n area('Your feedback','message',3000)+'<p id=\"feedbackError\" role=\"alert\"></p><div class=\"actions\">'+btn('Cancel','close','btn')+'<button type=\"submit\" class=\"primary\">Submit feedback</button></div></form>');\n const form=document.getElementById('feedbackForm'), identity=form.elements.identity, contact=document.getElementById('feedbackIdentity');\n const updateIdentity=()=>{const show=identity.value==='identified';contact.hidden=!show;contact.querySelectorAll('input').forEach(el=>{el.disabled=!show;el.required=show})};\n identity.addEventListener('change',updateIdentity);updateIdentity();\n form.addEventListener('submit',async e=>{\n  e.preventDefault();const values=Object.fromEntries(new FormData(form)),button=form.querySelector('[type=submit]'),error=form.querySelector('#feedbackError');\n  button.disabled=true;error.textContent='';\n  try{\n   const r=await fetch('/api/action',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'feedbackSubmit',...values,page:typeof page==='string'?page:''})});\n   const result=await r.json();if(!r.ok)throw Error(result.error||'Request failed');\n   closeModal();toast('Feedback submitted. Thank you.');\n  }catch(err){error.textContent=err.message;button.disabled=false}\n });\n});\n"}};
var schema = [
  "CREATE TABLE IF NOT EXISTS ms_version (id INTEGER PRIMARY KEY, rev INTEGER NOT NULL)",
  "INSERT OR IGNORE INTO ms_version(id,rev) VALUES(1,0)",
  "CREATE TABLE IF NOT EXISTS ms_records (k TEXT NOT NULL, part INTEGER NOT NULL, v TEXT NOT NULL, PRIMARY KEY(k,part))",
  "CREATE TABLE IF NOT EXISTS ms_files (k TEXT NOT NULL, part INTEGER NOT NULL, v TEXT NOT NULL, PRIMARY KEY(k,part))",
  "CREATE TABLE IF NOT EXISTS ms_guard (expected INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS ms_rate (k TEXT NOT NULL, bucket INTEGER NOT NULL, n INTEGER NOT NULL, PRIMARY KEY(k,bucket))",
  "CREATE TABLE IF NOT EXISTS ms_key_escrow (id INTEGER PRIMARY KEY, fingerprint TEXT NOT NULL, iv TEXT NOT NULL, tag TEXT NOT NULL, ciphertext TEXT NOT NULL, updated TEXT NOT NULL)",
  `CREATE TRIGGER IF NOT EXISTS ms_guard_check BEFORE INSERT ON ms_guard BEGIN
    SELECT CASE WHEN (SELECT rev FROM ms_version WHERE id=1) != NEW.expected THEN RAISE(ABORT,'revision_conflict') END;
    UPDATE ms_version SET rev=rev+1 WHERE id=1;
  END`
];
var digest = /* @__PURE__ */ __name((s) => crypto.createHash("sha256").update(s).digest("hex"), "digest");
var schemaReady;
async function ensureSchema(db) {
  schemaReady ||= db.batch(schema.map((s) => db.prepare(s))).catch((e) => {
    schemaReady = null;
    throw e;
  });
  await schemaReady;
}
__name(ensureSchema, "ensureSchema");
async function durableLimit(db, key, windowMs, limit, master) {
  const bucket = Math.floor(Date.now() / windowMs) * windowMs + windowMs;
  const hashed = crypto.createHmac("sha256", master).update("rate:" + key).digest("hex");
  const row = await db.prepare("INSERT INTO ms_rate(k,bucket,n) VALUES(?,?,1) ON CONFLICT(k,bucket) DO UPDATE SET n=n+1 RETURNING n").bind(hashed, bucket).first();
  return row.n <= limit;
}
__name(durableLimit, "durableLimit");
async function guardRequest(request, env) {
  if (request.method !== "POST") return null;
  const path2 = new URL(request.url).pathname;
  if (path2 !== "/api/action" && path2 !== "/api/resource-upload") return null;
  if (!env.DB || !/^[a-f0-9]{64}$/i.test(env.MELBSYNC_MASTER_KEY || "")) return new Response("Service unavailable", { status: 503 });
  await ensureSchema(env.DB);
  const master = Buffer2.from(env.MELBSYNC_MASTER_KEY, "hex"), ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const limited = /* @__PURE__ */ __name(() => new Response(JSON.stringify({ error: "Too many requests. Please try again later." }), { status: 429, headers: { "Content-Type": "application/json", "Retry-After": "60", "Cache-Control": "no-store" } }), "limited");
  if (!await durableLimit(env.DB, "ip:" + ip, 6e4, 120, master)) return limited();
  if (path2 === "/api/resource-upload" && !await durableLimit(env.DB, "upload:" + ip, 6e4, 10, master)) return limited();
  return null;
}
__name(guardRequest, "guardRequest");
async function authLimit(env, ip, b) {
  if (!["login", "register", "verifyCode", "verifyEmail", "requestVerification", "requestReset", "resetPassword", "signupStart", "signupVerify", "signupFinish"].includes(b?.action)) return true;
  const master = Buffer2.from(env.MELBSYNC_MASTER_KEY, "hex");
  if (!await durableLimit(env.DB, "auth-ip:" + ip, 9e5, 60, master)) return false;
  const email = typeof b.email === "string" ? b.email.trim().toLowerCase().slice(0, 254) : "";
  return !email || await durableLimit(env.DB, "auth-email:" + email, 9e5, 30, master);
}
__name(authLimit, "authLimit");
async function escrowKeys(env) {
  if (!/^[a-f0-9]{64}$/i.test(env.BACKUP_ENCRYPTION_KEY || "")) throw Error("Backup encryption key missing");
  const key = Buffer2.from(env.BACKUP_ENCRYPTION_KEY, "hex");
  const payload = JSON.stringify(Object.fromEntries(["MELBSYNC_MASTER_KEY", "RESEND_API_KEY", "TEACHER_ALLOWED_EMAILS", "TEST_ACCESS_PASSWORD"].filter((k) => env[k]).map((k) => [k, env[k]])));
  const fingerprint = crypto.createHmac("sha256", key).update(payload).digest("hex");
  const existing = await env.DB.prepare("SELECT fingerprint FROM ms_key_escrow WHERE id=1").first();
  if (existing?.fingerprint === fingerprint) return;
  const iv = crypto.randomBytes(12), cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  cipher.setAAD(Buffer2.from("melbsync-key-escrow-v1"));
  const ciphertext = Buffer2.concat([cipher.update(payload, "utf8"), cipher.final()]);
  await env.DB.prepare("INSERT INTO ms_key_escrow(id,fingerprint,iv,tag,ciphertext,updated) VALUES(1,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET fingerprint=excluded.fingerprint,iv=excluded.iv,tag=excluded.tag,ciphertext=excluded.ciphertext,updated=excluded.updated").bind(fingerprint, iv.toString("base64"), cipher.getAuthTag().toString("base64"), ciphertext.toString("base64"), (/* @__PURE__ */ new Date()).toISOString()).run();
}
__name(escrowKeys, "escrowKeys");
function unpack(rows) {
  const pieces = /* @__PURE__ */ new Map();
  for (const r of rows) {
    if (!pieces.has(r.k)) pieces.set(r.k, []);
    pieces.get(r.k).push(Buffer2.from(r.v, "base64"));
  }
  return new Map([...pieces].map(([k, chunks]) => [k, Buffer2.concat(chunks).toString("utf8")]));
}
__name(unpack, "unpack");
function statements(db, table, before, after) {
  const out = [];
  for (const k of /* @__PURE__ */ new Set([...before.keys(), ...after.keys()])) {
    const old = before.get(k), next = after.get(k);
    if (old === next) continue;
    out.push(db.prepare("DELETE FROM " + table + " WHERE k=?").bind(k));
    if (next == null) continue;
    const bytes = Buffer2.from(next, "utf8");
    for (let offset = 0, part = 0; offset < bytes.length || part === 0; offset += 48e3, part++) {
      out.push(db.prepare("INSERT INTO " + table + "(k,part,v) VALUES(?,?,?)").bind(k, part, bytes.subarray(offset, offset + 48e3).toString("base64")));
    }
  }
  return out;
}
__name(statements, "statements");
function decodeDb(records) {
  const manifest = JSON.parse(records.get("manifest") || "{}"), db = {};
  for (const [name, item] of Object.entries(manifest)) {
    if (item.kind === "array") db[name] = item.keys.map((k) => JSON.parse(records.get(k)));
    else db[name] = JSON.parse(records.get(item.key));
  }
  return Object.keys(manifest).length ? db : null;
}
__name(decodeDb, "decodeDb");
function encodeDb(db, records) {
  const manifest = {};
  for (const [name, value] of Object.entries(db)) {
    const prefix = "db:" + name + ":";
    if (Array.isArray(value)) {
      const keys = value.map((item, i) => {
        const id = item && typeof item === "object" ? item.id || item.code || "index:" + i : "index:" + i;
        const key = prefix + String(id);
        if (records.has(key)) throw Error("Duplicate record key");
        records.set(key, JSON.stringify(item));
        return key;
      });
      manifest[name] = { kind: "array", keys };
    } else {
      const key = prefix + "@";
      records.set(key, JSON.stringify(value));
      manifest[name] = { key };
    }
  }
  records.set("manifest", JSON.stringify(manifest));
}
__name(encodeDb, "encodeDb");
function responseAdapter() {
  let status = 200, sent = false, result = null;
  const headers = new Headers();
  return {
    get headersSent() {
      return sent;
    },
    setHeader(k, v) {
      headers.set(k, v);
    },
    writeHead(code, values = {}) {
      status = code;
      for (const [k, v] of Object.entries(values)) headers.set(k, v);
      return this;
    },
    end(body = "") {
      sent = true;
      result = new Response(body, { status, headers });
      return this;
    },
    get status() {
      return status;
    },
    get response() {
      return result || new Response("No response", { status: 500 });
    },
    replaceError(message, code = 503) {
      status = code;
      headers.set("Content-Type", "application/json");
      headers.set("Cache-Control", "no-store");
      this.end(JSON.stringify({ error: message }));
    }
  };
}
__name(responseAdapter, "responseAdapter");
function requestAdapter(request) {
  const url = new URL(request.url), headers = Object.fromEntries(request.headers.entries());
  headers.host = url.host;
  return {
    method: request.method,
    bodyStream: request.body,
    url: url.pathname + url.search,
    headers,
    socket: { remoteAddress: request.headers.get("CF-Connecting-IP") || "unknown" },
    async *[Symbol.asyncIterator]() {
      if (!request.body) return;
      const reader = request.body.getReader();
      for (; ; ) {
        const { done, value } = await reader.read();
        if (done) return;
        yield Buffer2.from(value);
      }
    }
  };
}
__name(requestAdapter, "requestAdapter");
async function execute(request, env, scheduled = false) {
  if (!env.DB || !/^[a-f0-9]{64}$/i.test(env.MELBSYNC_MASTER_KEY || ""))
    return new Response("Set the DB binding and MELBSYNC_MASTER_KEY secret first.", { status: 503 });
  const hasMail = !!(env.RESEND_API_KEY && env.MAIL_FROM && env.PUBLIC_ORIGIN);
  if (!hasMail && env.ALLOW_UNVERIFIED_TEST_ACCOUNTS !== "true")
    return new Response("Configure email or explicitly enable test accounts.", { status: 503 });
  const origin = env.PUBLIC_ORIGIN || (request ? new URL(request.url).origin : "https://melbsync.invalid");
  const config = {
    NODE_ENV: hasMail ? "production" : "test",
    PUBLIC_ORIGIN: origin,
    RESEND_API_KEY: env.RESEND_API_KEY || "",
    MAIL_FROM: env.MAIL_FROM || "",
    UNIMELB_ONLY: env.UNIMELB_ONLY || "",
    TEACHER_ALLOWED_EMAILS: env.TEACHER_ALLOWED_EMAILS || ""
  };
  if (!origin.startsWith("https://")) return new Response("HTTPS origin required", { status: 503 });
  const db = env.DB;
  await ensureSchema(db);
  const fileMatch = request && new URL(request.url).pathname.match(/^\/api\/(?:files|reply-images)\/([a-f0-9-]{36})$/);
  const fileId = fileMatch?.[1] || "";
  const [version, rows, fileRows] = await db.batch([
    db.prepare("SELECT rev FROM ms_version WHERE id=1"),
    db.prepare("SELECT k,part,v FROM ms_records ORDER BY k,part"),
    db.prepare("SELECT k,part,v FROM ms_files WHERE k=? ORDER BY part").bind(fileId)
  ]);
  const revision = version.results[0].rev, before = unpack(rows.results), filesBefore = unpack(fileRows.results);
  const sessions = new Map([...before].filter(([k]) => k.startsWith("session:")).map(([k, v]) => [k.slice(8), JSON.parse(v)]));
  const files = new Map(filesBefore), keyFiles = /* @__PURE__ */ new Map();
  const master = Buffer2.from(env.MELBSYNC_MASTER_KEY, "hex");
  const derive = /* @__PURE__ */ __name((label) => crypto.createHmac("sha256", master).update("melbsync:" + label).digest(), "derive");
  keyFiles.set("/data/admin-key", Buffer2.from(derive("admin").toString("hex")));
  keyFiles.set("/data/calendar-key", derive("calendar"));
  keyFiles.set("/data/poll-key", derive("poll"));
  const fs = {
    mkdirSync() {
    },
    existsSync(p) {
      return keyFiles.has(p) || files.get(path.basename(p)) != null;
    },
    readFileSync(p, encoding) {
      const bytes = keyFiles.get(p) || Buffer2.from(files.get(path.basename(p)) || "", "base64");
      return encoding ? bytes.toString(encoding) : bytes;
    },
    writeFileSync(p, bytes) {
      if (keyFiles.has(p)) throw Error("Cannot replace keys");
      files.set(path.basename(p), Buffer2.from(bytes).toString("base64"));
    },
    unlinkSync(p) {
      files.set(path.basename(p), null);
    }
  };
  const store = {
    load: /* @__PURE__ */ __name(() => decodeDb(before), "load"),
    legacy: /* @__PURE__ */ __name(() => null, "legacy"),
    save() {
    },
    attach(value) {
      this.working = value;
    },
    session(token) {
      const s = sessions.get(digest(token));
      return s && s.expires > Date.now() ? s : null;
    },
    addSession(token, uid, expires) {
      sessions.set(digest(token), { uid, expires });
    },
    removeSession(token) {
      if (token) sessions.delete(digest(token));
    },
    removeUserSessions(uid) {
      for (const [k, s] of sessions) if (s.uid === uid) sessions.delete(k);
    }
  };
  const resourceFiles={
    async put(id,req,size) {
      if(!env.RESOURCE_BUCKET||!req.bodyStream) throw Error("File storage is not configured");
      const fixed=new FixedLengthStream(size);
      const [object]=await Promise.all([env.RESOURCE_BUCKET.put("uploads/"+id,fixed.readable,{httpMetadata:{contentType:"application/octet-stream"}}),req.bodyStream.pipeTo(fixed.writable)]);
      return object.size;
    },
    async peek(id) {const o=await env.RESOURCE_BUCKET.get("uploads/"+id,{range:{offset:0,length:16}});if(!o)throw Error("Upload missing");return new Uint8Array(await o.arrayBuffer());},
    async get(id) {if(!env.RESOURCE_BUCKET)return null;const o=await env.RESOURCE_BUCKET.get("uploads/"+id);return o?.body||null;},
    async delete(id) {if(env.RESOURCE_BUCKET)await env.RESOURCE_BUCKET.delete("uploads/"+id);}
  };
  const res = responseAdapter(), mailQueue = [];
  await run({
    env: config,
    fs,
    store,
    resourceFiles,
    uploadLimit: uid=>durableLimit(db,"upload-user:"+uid,3600000,6,master),
    scheduled,
    req: request ? requestAdapter(request) : null,
    res,
    feedbackLimit: ()=>durableLimit(db,"feedback:"+(request?.headers.get("CF-Connecting-IP")||"unknown"),3600000,5,master),
    authLimit: /* @__PURE__ */ __name((b) => authLimit(env, request?.headers.get("CF-Connecting-IP") || "unknown", b), "authLimit"),
    queueMail(args) {
      mailQueue.push(args);
    },
    async asset(req, out, url) {
      const name = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
      if (!Object.hasOwn(ASSETS, name)) {
        out.writeHead(404);
        out.end("Not found");
        return;
      }
      const asset = ASSETS[name];
      out.writeHead(200, { "Content-Type": asset.type, "Cache-Control": "no-cache" });
      out.end(asset.body);
    }
  });
  if (!scheduled && res.status >= 400) return res.response;
  const working = store.working;
  if (!working) throw Error("Missing working state");
  const after = /* @__PURE__ */ new Map();
  encodeDb(working, after);
  for (const [k, v] of sessions) after.set("session:" + k, JSON.stringify(v));
  const updates = [...statements(db, "ms_records", before, after), ...statements(db, "ms_files", filesBefore, files)];
  if (updates.length) {
    try {
      await db.batch([
        db.prepare("INSERT INTO ms_guard(expected) VALUES(?)").bind(revision),
        ...updates,
        db.prepare("DELETE FROM ms_guard")
      ]);
    } catch (e) {
      if (String(e).includes("revision_conflict")) return new Response(JSON.stringify({ error: "Another change was saved. Please retry." }), { status: 409, headers: { "Content-Type": "application/json" } });
      throw e;
    }
  }
  for (const args of mailQueue) {
    try {
      await mailService.sendLink(...args);
    } catch {
      if (!scheduled) {
        res.replaceError("Email delivery failed. Please request a new verification link.");
        return res.response;
      }
    }
  }
  return scheduled ? new Response("OK") : res.response;
}
__name(execute, "execute");
// Each backup object is independently authenticated and encrypted.
function sealBackup(env,bytes,label){
  if(!/^[a-f0-9]{64}$/i.test(env.BACKUP_ENCRYPTION_KEY||''))throw Error('Backup key missing');
  const key=Buffer2.from(env.BACKUP_ENCRYPTION_KEY,'hex'),iv=crypto.randomBytes(12);
  const cipher=crypto.createCipheriv('aes-256-gcm',key,iv);
  cipher.setAAD(Buffer2.from(label));
  const encrypted=Buffer2.concat([cipher.update(bytes),cipher.final()]);
  return Buffer2.concat([Buffer2.from('MSB1'),iv,cipher.getAuthTag(),encrypted]);
}
async function snapshotDatabase(env){
  if(!env.BACKUP_BUCKET||!env.RESOURCE_BUCKET)return;
  const bucket=env.BACKUP_BUCKET,db=env.DB,day=new Date().toISOString().slice(0,10);
  const manifestKey='snapshots/'+day+'/manifest.json';
  if(await bucket.head(manifestKey))return;
  await ensureSchema(db);await escrowKeys(env);
  const rev=(await db.prepare('SELECT rev FROM ms_version WHERE id=1').first()).rev;
  const prefix='snapshots/'+day+'/'+crypto.randomUUID()+'/';
  const parts=[];
  for(const table of ['ms_records','ms_files']){
    for(let offset=0;;offset+=50){
      const rows=(await db.prepare('SELECT k,part,v FROM '+table+' ORDER BY k,part LIMIT 50 OFFSET ?').bind(offset).all()).results;
      if(!rows.length)break;
      const name=prefix+table+'-'+offset+'.enc';
      await bucket.put(name,sealBackup(env,Buffer2.from(JSON.stringify(rows)),name));
      parts.push(name);
      if(rows.length<50)break;
    }
  }
  const escrow=await db.prepare('SELECT * FROM ms_key_escrow WHERE id=1').first();
  const end=(await db.prepare('SELECT rev FROM ms_version WHERE id=1').first()).rev;
  if(rev!==end||!escrow){if(parts.length)await bucket.delete(parts);return}
  const keyPart=prefix+'escrow.enc';
  await bucket.put(keyPart,sealBackup(env,Buffer2.from(JSON.stringify(escrow)),keyPart));
  parts.push(keyPart);
  await bucket.put(manifestKey,JSON.stringify({format:1,day,revision:rev,parts}),{httpMetadata:{contentType:'application/json'}});
}
async function backupResourceObjects(env){
  if(!env.BACKUP_BUCKET||!env.RESOURCE_BUCKET)return;
  let cursor, copied=0;
  do{
    const page=await env.RESOURCE_BUCKET.list({prefix:'uploads/',limit:100,cursor});
    for(const item of page.objects){
      const name='objects/'+item.key+'.enc';
      if(await env.BACKUP_BUCKET.head(name))continue;
      const obj=await env.RESOURCE_BUCKET.get(item.key);if(!obj)continue;
      const bytes=Buffer2.from(await obj.arrayBuffer());
      await env.BACKUP_BUCKET.put(name,sealBackup(env,bytes,name));
      if(++copied>=5)return;
    }
    cursor=page.truncated?page.cursor:undefined;
  }while(cursor);
}

var escrowReady;
function prepareEscrow(env) {
  return escrowReady ||= ensureSchema(env.DB).then(() => escrowKeys(env)).catch((e) => {
    escrowReady = null;
    console.error("Key escrow failed:", e.name);
  });
}
__name(prepareEscrow, "prepareEscrow");
var worker_default = {
  async fetch(request, env, ctx) {
    try {
      const hasMail = !!(env.RESEND_API_KEY && env.MAIL_FROM && env.PUBLIC_ORIGIN);
      const publicAccess = env.PUBLIC_ACCESS_ENABLED === "true";
      if (publicAccess && !hasMail)
        return new Response("Configure email before enabling public access.", { status: 503 });
      if (!publicAccess) {
        if (!hasMail && env.ALLOW_UNVERIFIED_TEST_ACCOUNTS !== "true" || !env.TEST_ACCESS_PASSWORD)
          return new Response("Configure email or a protected test environment.", { status: 503 });
        const expected = Buffer2.from("melbsync:" + env.TEST_ACCESS_PASSWORD);
        const supplied = Buffer2.from((request.headers.get("Authorization") || "").replace(/^Basic /i, ""), "base64");
        if (supplied.length !== expected.length || !crypto.timingSafeEqual(supplied, expected))
          return new Response("Private MelbSync test", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="MelbSync test", charset="UTF-8"', "Cache-Control": "no-store" } });
      }
      if (env.DB && env.BACKUP_ENCRYPTION_KEY && ctx) ctx.waitUntil(prepareEscrow(env));
      if (env.DB) {
        const denied = await guardRequest(request, env);
        if (denied) return denied;
      }
      const url = new URL(request.url), name = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
      if (request.method === "GET" && Object.hasOwn(ASSETS, name)) {
        const asset = ASSETS[name];
        return new Response(asset.body, { headers: {
          "Content-Type": asset.type,
          "Cache-Control": "no-cache",
          "X-Content-Type-Options": "nosniff",
          "Referrer-Policy": "no-referrer",
          "X-Frame-Options": "DENY",
          "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-src https://www.openstreetmap.org; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'"
        } });
      }
      return await execute(request, env);
    } catch (e) {
      console.error("MelbSync request failed:", e?.name || "Error");
      return new Response(JSON.stringify({ error: "Service unavailable" }), { status: 503, headers: { "Content-Type": "application/json" } });
    }
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(Promise.allSettled([
      snapshotDatabase(env),
      backupResourceObjects(env),
      execute(null, env, true).then((r) => {
        if (!r.ok) throw Error("Calendar sync failed");
      }),
      ensureSchema(env.DB).then(() => Promise.all([escrowKeys(env), env.DB.prepare("DELETE FROM ms_rate WHERE bucket<?").bind(Date.now() - 36e5).run()]))
    ]).then((results) => {
      for (const r of results) if (r.status === "rejected") console.error("Scheduled task failed:", r.reason?.name);
    }));
  }
};
export {
  worker_default as default
};
//# sourceMappingURL=worker.js.map
