(() => {
  "use strict";
  const cfg = window.GJ_CONFIG,
    money = (n) => "₹" + n.toLocaleString("en-IN"),
    products = [
      {
        id: "v1",
        n: "01",
        title: "Frontend Technical",
        subtitle: "JavaScript · Browser · HTML & CSS",
        desc: "Understand the technical foundations behind everyday frontend development, from JavaScript execution to browser rendering.",
        topics: [
          "JavaScript fundamentals & internals",
          "Output prediction, coding & polyfills",
          "DOM, HTML/CSS, performance & security",
        ],
        e: 90,
        c: 200,
        ep: 37,
        cp: 66,
        unit: "questions",
        color: "b1",
        symbol: "{ }",
        sample: "How does JavaScript execute code?",
        answer:
          "An execution context holds the state needed to run code, including variable bindings and the current function. Each function call pushes a context onto the call stack; returning pops it. Synchronous work runs until completion on its agent.",
        recall:
          "A long-running function blocks other work on the browser main thread.",
        source: "Complete Edition · page 4",
        visual: "stack",
      },
      {
        id: "v2",
        n: "02",
        title: "Frontend System Design",
        subtitle: "HLD · LLD · Architecture",
        desc: "Design scalable applications and robust UI components. Learn to articulate architecture, decisions and trade-offs like an engineer.",
        topics: [
          "Application architecture, caching & state",
          "High-level case studies and design decisions",
          "Low-level component design & implementation",
        ],
        e: 40,
        c: 80,
        ep: 119,
        cp: 233,
        unit: "design questions",
        color: "b2",
        symbol: "▤",
        sample: "Ticket and seat booking platform",
        answer:
          "Users browse shows, choose seats, reserve them and pay. Two people must never receive a confirmed booking for the same seat.",
        clarify:
          "Ask whether seats are numbered, how long holds last, and if multiple buyers select simultaneously. Assume numbered seating, a five-minute server-controlled hold, and checkout with a third-party payment provider.",
        recall:
          "Separate by feature; share stable contracts; measure loading cost.",
        source: "Complete Edition · pages 50–52",
        visual: "architecture",
      },
      {
        id: "v3",
        n: "03",
        title: "Frontend DSA",
        subtitle: "Algorithms · UI problem-solving",
        desc: "Apply data structures and algorithms to practical frontend scenarios, with JavaScript solutions, visual dry runs and interview follow-ups.",
        topics: [
          "DOM trees, traversal and recursion",
          "Caching, history, autocomplete & search",
          "Intervals, selection and practical UI algorithms",
        ],
        e: 25,
        c: 50,
        ep: 61,
        cp: 111,
        unit: "problems",
        color: "b3",
        symbol: "[ ]",
        sample: "Traverse a DOM tree using BFS and DFS",
        answer:
          "BFS visits everyone at the same generation before moving deeper. DFS follows one branch all the way down before returning. A queue remembers who arrived first; a stack remembers the most recent unfinished branch.",
        recall: "BFS: A, B, C, D. DFS: A, B, D, C.",
        source: "Complete Edition · page 6",
        visual: "tree",
      },
      {
        id: "v4",
        n: "04",
        title: "React & TypeScript",
        subtitle: "Hooks · Internals · Patterns",
        desc: "Go beyond basic hooks. Reason about rendering, state, reconciliation, performance and type-safe React code.",
        topics: [
          "Rendering, hooks & React internals",
          "Output prediction, debugging & coding",
          "TypeScript concepts and React typing",
        ],
        e: 35,
        c: 70,
        ep: 47,
        cp: 88,
        unit: "questions",
        color: "b4",
        symbol: "&lt;T&gt;",
        sample: "How does reconciliation decide what to reuse or replace?",
        answer:
          "Reconciliation matches new children against the previous children of the same parent. A matching key and compatible type let React reuse a child and its state. A different type replaces that subtree. Unkeyed children rely on position.",
        recall:
          "Stable keys preserve component identity and state during reordering. Using array indexes as keys can cause state to become associated with the wrong item.",
        source: "Complete Edition · page 21",
        visual: "react",
      },
    ];
  const $ = (s) => document.querySelector(s),
    price = (id) => cfg.prices[id],
    link = (id) => {
      try {
        const u = new URL(cfg.checkoutLinks[id]);
        return u.protocol === "https:" ? u : null;
      } catch {
        return null;
      }
    };
  const titleOf = (p, e) =>
    p.title + " — " + (e === "e" ? "Essential" : "Complete") + " Edition";
  const idOf = (p, e) => p.id + "-" + (e === "e" ? "essential" : "complete");
  function cover(p) {
    return (
      '<div class="mini-cover ' +
      p.color +
      '"><div class="book-top"><span>GJ TECHNOLOGIES</span><span>' +
      p.n +
      '</span></div><div class="book-icon">' +
      p.symbol +
      "</div><strong>" +
      p.title +
      '</strong><small>Interview Handbook</small><span class="mini-baseline"></span></div>'
    );
  }
  function productCard(p) {
    return (
      '<article class="product-card"><div class="product-art ' +
      p.color +
      '-art">' +
      cover(p) +
      '<span class="art-tag">VOLUME ' +
      p.n +
      '</span></div><div class="product-body"><div class="product-title"><h3>' +
      p.title +
      "</h3><p>" +
      p.subtitle +
      '</p></div><p class="description">' +
      p.desc +
      '</p><ul class="topic-list">' +
      p.topics.map((t) => "<li>" + t + "</li>").join("") +
      '</ul><div class="edition-options">' +
      ["e", "c"]
        .map(
          (e) =>
            '<button class="edition-option ' +
            (e === "c" ? "complete-option" : "") +
            '" data-item="' +
            idOf(p, e) +
            '"><span><b>' +
            (e === "e" ? "Essential" : "Complete") +
            "</b><small>" +
            p[e] +
            " " +
            p.unit +
            " · " +
            p[e + "p"] +
            " pages</small></span><strong>" +
            money(price(idOf(p, e))) +
            "</strong></button>",
        )
        .join("") +
      '</div><button class="sample-link" data-sample="' +
      p.id +
      '">Read sample</button></div></article>'
    );
  }
  $("#products").innerHTML = products.map(productCard).join("");
  $("#compare-rows").innerHTML = products
    .map(
      (p) =>
        "<tr><th>" +
        p.title +
        "</th>" +
        ["e", "c"]
          .map(
            (e) =>
              "<td><strong>" +
              p[e] +
              " " +
              p.unit +
              "</strong><span>" +
              p[e + "p"] +
              ' pages</span><button class="text-button" data-item="' +
              idOf(p, e) +
              '">' +
              money(price(idOf(p, e))) +
              " · View edition</button></td>",
          )
          .join("") +
        "</tr>",
    )
    .join("");
  const bundles = ["e", "c"].map((e) => ({
    id: "bundle-" + (e === "e" ? "essential" : "complete"),
    title: (e === "e" ? "Essential" : "Complete") + " Collection",
    edition: e,
    count: products.reduce((s, p) => s + p[e], 0),
    sum: products.reduce((s, p) => s + price(idOf(p, e)), 0),
    desc:
      e === "e"
        ? "A focused path across all four subjects."
        : "The full library for deeper, structured preparation.",
  }));
  $("#bundles").innerHTML = bundles
    .map(
      (b) =>
        '<article class="bundle-card ' +
        (b.edition === "e" ? "featured" : "") +
        '">' +
        (b.edition === "e"
          ? '<span class="bundle-badge">Recommended for Quick Revision</span>'
          : "") +
        '<p class="bundle-tag">' +
        (b.edition === "c" ? "COMPLETE COLLECTION" : "ESSENTIAL COLLECTION") +
        "</p><h3>" +
        b.title +
        "</h3><p>" +
        b.desc +
        '</p><div class="bundle-price"><strong>' +
        money(price(b.id)) +
        "</strong> <s>" +
        money(b.sum) +
        '</s></div><p class="save">Save ' +
        money(b.sum - price(b.id)) +
        " vs. individual editions</p><ul><li>All four " +
        (b.edition === "e" ? "Essential" : "Complete") +
        " PDFs</li><li>" +
        b.count +
        ' total questions &amp; problems</li><li>Technical, design, DSA, React &amp; TypeScript</li></ul><button class="btn ' +
        (b.edition === "e" ? "primary" : "light") +
        '" data-item="' +
        b.id +
        '">View bundle</button></article>',
    )
    .join("");
  const tabs = $(".preview-tabs");
  tabs.innerHTML = products
    .map(
      (p, i) =>
        '<button role="tab" id="tab-' +
        p.id +
        '" aria-selected="' +
        (i === 0) +
        '" aria-controls="sample" data-tab="' +
        p.id +
        '">' +
        p.title +
        "</button>",
    )
    .join("");
  function visual(p) {
    switch (p.visual) {
      case "stack":
        return '<div class="diagram-label">CALL STACK</div><div class="stack-visual"><span>function b()</span><span>function a()</span><span>global script</span></div><p class="diagram-note">Push on call · Pop on return</p>';
      case "architecture":
        return `
    <div class="diagram-label">
      HIGH-LEVEL ARCHITECTURE
    </div>

    <svg
      viewBox="0 0 520 342"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Ticket and seat booking platform architecture"
      style="width:100%; height:auto; display:block;"
    >
      <defs>
        <marker
          id="booking-arrow"
          markerWidth="7"
          markerHeight="7"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path
            d="M0,0 L6,3 L0,6"
            fill="none"
            stroke="#54766b"
            stroke-width="1.3"
          />
        </marker>
      </defs>

      <!-- Layer labels -->
      <g
        fill="#3c7150"
        font-size="11"
        font-weight="700"
        font-family="system-ui, sans-serif"
      >
        <text x="6" y="47">UI</text>
        <text x="6" y="131">CONTROLLER</text>
        <text x="6" y="215">DATA / I/O</text>
        <text x="6" y="299">SERVICES</text>
      </g>

      <!-- Architecture connectors -->
      <g
        fill="none"
        stroke="#54766b"
        stroke-width="1.7"
        stroke-linejoin="round"
        stroke-linecap="round"
      >
        <!-- UI to Controller -->
        <path d="M152 72 V84 H424 V72" />
        <path
          d="M288 72 V100"
          marker-end="url(#booking-arrow)"
        />

        <!-- Controller to Data Layer -->
        <path d="M288 156 V170 H185" />
        <path d="M288 170 H390" />
        <path
          d="M185 170 V184"
          marker-end="url(#booking-arrow)"
        />
        <path
          d="M390 170 V184"
          marker-end="url(#booking-arrow)"
        />

        <!-- Data Layer to Services -->
        <path d="M185 240 V254 H424" />
        <path d="M390 240 V254" />
        <path d="M185 254 H152" />

        <path
          d="M152 254 V268"
          marker-end="url(#booking-arrow)"
        />
        <path
          d="M288 254 V268"
          marker-end="url(#booking-arrow)"
        />
        <path
          d="M424 254 V268"
          marker-end="url(#booking-arrow)"
        />
      </g>

      <!-- UI Layer -->
      <g fill="#ffffff" stroke="#b8cdbf">
        <rect x="88" y="16" width="128" height="56" rx="8"/>
        <rect x="224" y="16" width="128" height="56" rx="8"/>
        <rect x="360" y="16" width="128" height="56" rx="8"/>
      </g>

      <!-- Controller Layer -->
      <rect
        x="88" y="100"
        width="400" height="56"
        rx="8"
        fill="#dcebd7"
        stroke="#5b9257"
        stroke-width="1.6"
      />

      <!-- Data Layer -->
      <g fill="#ffffff" stroke="#b8cdbf">
        <rect x="88" y="184" width="195" height="56" rx="8"/>
        <rect x="293" y="184" width="195" height="56" rx="8"/>
      </g>

      <!-- Services Layer -->
      <g fill="#ffffff" stroke="#b8cdbf">
        <rect x="88" y="268" width="128" height="56" rx="8"/>
        <rect x="224" y="268" width="128" height="56" rx="8"/>
        <rect x="360" y="268" width="128" height="56" rx="8"/>
      </g>

      <!-- Component labels -->
      <g
        font-family="system-ui, sans-serif"
        font-size="13.5"
        font-weight="700"
        fill="#142923"
        text-anchor="middle"
      >
        <text x="152" y="49">Show list</text>
        <text x="288" y="49">Seat map</text>
        <text x="424" y="49">Checkout</text>

        <text x="288" y="133">
          Booking UI controller
        </text>

        <text x="185" y="217">BFF / HTTP</text>
        <text x="390" y="217">SSE</text>

        <text x="152" y="301">Show service</text>

        <text x="288" y="292">
          <tspan x="288">Reservation</tspan>
          <tspan x="288" dy="16">service</tspan>
        </text>

        <text x="424" y="292">
          <tspan x="424">Payment</tspan>
          <tspan x="424" dy="16">provider</tspan>
        </text>
      </g>
    </svg>

    <p class="diagram-note">
      UI · Controller · Data / I/O · Services
    </p>
  `;
      case "tree":
        return '<div class="diagram-label">TRAVERSAL DRY RUN</div><div class="tree"><div><span>A</span></div><div><span>B</span><span>C</span></div><div><span>D</span><span class="ghost"> </span></div></div><p class="diagram-note">BFS: A B C D · DFS: A B D C</p>';

      case "react":
        return `
    <div class="diagram-label">
      REACT RECONCILIATION
    </div>

    <svg
      viewBox="0 0 480 280"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="React reconciliation with stable keys"
      style="width:100%; height:auto; display:block;"
    >
      <defs>
        <marker
          id="react-arrow"
          markerWidth="7"
          markerHeight="7"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path
            d="M0,0 L6,3 L0,6"
            fill="none"
            stroke="#167b70"
            stroke-width="1.5"
          />
        </marker>
      </defs>

      <!-- Row labels -->
      <g fill="#4c685e"
         font-size="12"
         font-weight="700">
        <text x="4" y="69">Before</text>
        <text x="4" y="229">After</text>
      </g>

      <!-- Preserved component connections -->
      <g
        fill="none"
        stroke="#167b70"
        stroke-width="2"
        marker-end="url(#react-arrow)"
      >
        <path d="M131 99 L270 195"/>
        <path d="M270 99 L409 195"/>
      </g>

      <!-- Before -->
      <rect x="68" y="35" width="126" height="64"
        rx="9" fill="#dcefe7"/>

      <rect x="207" y="35" width="126" height="64"
        rx="9" fill="#dcefe7"/>

      <rect x="346" y="35" width="126" height="64"
        rx="9" fill="#fff0d8"/>

      <!-- After -->
      <rect x="68" y="195" width="126" height="64"
        rx="9" fill="#fff0d8"/>

      <rect x="207" y="195" width="126" height="64"
        rx="9" fill="#dcefe7"/>

      <rect x="346" y="195" width="126" height="64"
        rx="9" fill="#dcefe7"/>

      <!-- Preserved components -->
      <g fill="#126d63"
         font-weight="700"
         text-anchor="middle">

        <text x="131" y="62" font-size="17">A</text>
        <text x="131" y="81" font-size="12">note 1</text>

        <text x="270" y="62" font-size="17">B</text>
        <text x="270" y="81" font-size="12">note 2</text>

        <text x="270" y="221" font-size="17">A</text>
        <text x="270" y="241" font-size="12">note 1</text>

        <text x="409" y="221" font-size="17">B</text>
        <text x="409" y="241" font-size="12">note 2</text>
      </g>

      <!-- Mounted and removed components -->
      <g fill="#a05b22"
         font-weight="700"
         text-anchor="middle">

        <text x="409" y="62" font-size="17">C</text>
        <text x="409" y="81" font-size="12">Removed</text>

        <text x="131" y="221" font-size="17">X</text>
        <text x="131" y="241" font-size="12">New input</text>

        <text x="131" y="157" font-size="12">
          Mount X
        </text>

        <text x="409" y="128" font-size="12">
          Drop C
        </text>
      </g>
    </svg>

    <p class="diagram-note">
      Stable keys preserve component identity and state.
    </p>
  `;
      default:
        return '<div class="diagram-label">FROM JSX TO DOM</div><div class="react-flow"><span>&lt;Gate n={4} /&gt;</span><span>React element</span><span>Render result</span><span>Commit to browser</span></div>';
    }
  }
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
  const firstLabels = {
    v1: "JavaScript execution", v2: "Seat booking platform",
    v3: "BFS & DFS traversal", v4: "Reconciliation & keys",
  };
  const selectedSamples = new Map();
  let active = products[0].id;
  function sampleVisual(sample) {
    if (sample.code) {
      return '<div class="diagram-label">' + escapeHTML(sample.language || "JavaScript") +
        '</div><pre class="sample-code"><code>' + escapeHTML(sample.code) + '</code></pre>' +
        (sample.note ? '<p class="diagram-note">' + escapeHTML(sample.note) + '</p>' : '');
    }
    if (sample.steps) {
      return '<div class="diagram-label">' + escapeHTML(sample.diagram) +
        '</div><ol class="sample-steps">' + sample.steps.map((step) =>
          '<li>' + escapeHTML(step) + '</li>').join('') + '</ol>' +
        (sample.note ? '<p class="diagram-note">' + escapeHTML(sample.note) + '</p>' : '');
    }
    return visual(sample);
  }
  function showSample(id, focus = false, index = selectedSamples.get(id) || 0) {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    const samples = [{ ...p, label: firstLabels[id] }, ...(window.GJ_SAMPLES[id] || [])];
    if (!Number.isInteger(index) || index < 0 || index >= samples.length) return;
    const sample = samples[index];
    active = id;
    selectedSamples.set(id, index);
    tabs.querySelectorAll("[role=tab]").forEach((t) => {
      const selected = t.dataset.tab === id;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
    });
    $("#sample").setAttribute("aria-labelledby", "tab-" + id);
    $("#sample-progress").textContent = p.title + " · Sample " + (index + 1) + " of " + samples.length;
    $(".sample-options").innerHTML = samples.map((entry, i) =>
      '<button id="example-' + i + '" data-example="' + i +
      '" aria-controls="sample-content" aria-pressed="' + (i === index) +
      '"><span>' + String(i + 1).padStart(2, '0') + '</span>' + escapeHTML(entry.label) + '</button>'
    ).join('');
    const priority = sample.priority || "p0";
    $("#sample-content").innerHTML =
      '<div class="sample-text"><div class="sample-meta"><span class="priority ' + priority + '">' +
      (priority === "p1" ? "P1 Important" : "P0 Core") + '</span><span>' +
      escapeHTML(sample.source) + '</span></div><h3>' + escapeHTML(sample.sample) +
      '</h3><p>' + escapeHTML(sample.answer) + '</p>' +
      (sample.result ? '<details class="sample-answer"><summary>Reveal answer</summary><strong>' +
        escapeHTML(sample.result) + '</strong><p>' + escapeHTML(sample.explanation) + '</p></details>' :
        '<div class="recall"><strong>' + (sample.clarify ? 'Clarify the problem first' : 'Quick recall') +
        '</strong><p>' + escapeHTML(sample.clarify || sample.recall) + '</p></div>') +
      '<button class="text-button" data-item="' + idOf(p, "c") +
      '">Explore this Complete edition</button></div><div class="sample-visual">' +
      sampleVisual(sample) + '</div>';
    if (focus) $("#sample").focus();
  }
  showSample(active);
  tabs.addEventListener("keydown", (e) => {
    const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const i = products.findIndex((x) => x.id === active);
    const n =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? 3
          : (i + (e.key === "ArrowRight" ? 1 : 3)) % 4;
    showSample(products[n].id);
    $("#tab-" + products[n].id).focus();
  });
  const dialog = $("#detail-dialog");
  let previousFocus;
  function openDialog(content) {
    previousFocus = document.activeElement;
    $("#dialog-content").innerHTML = content;
    dialog.showModal();
    document.body.classList.add("modal-open");
    dialog.querySelector(".close").focus();
  }
  function closeDialog() {
    dialog.close();
  }
  dialog.querySelector(".close").addEventListener("click", closeDialog);
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) closeDialog();
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    previousFocus?.focus();
  });
  function getItem(id) {
    const b = bundles.find((x) => x.id === id);
    if (b)
      return {
        title: b.title,
        count: b.count + " questions & problems",
        detail: b.desc,
        features: products.map(
          (p) =>
            p.title + " — " + (b.edition === "e" ? "Essential" : "Complete"),
        ),
      };
    const p = products.find((x) => id.startsWith(x.id + "-"));
    if (!p) return null;
    const e = id.endsWith("essential") ? "e" : "c";
    return {
      title: titleOf(p, e),
      count: p[e] + " " + p.unit + " · " + p[e + "p"] + " pages",
      detail: p.desc,
      features: p.topics,
    };
  }
  function itemDialog(id) {
    const item = getItem(id);
    if (!item) return;
    track("ViewContent", {
      content_ids: [id],
      content_name: item.title,
      content_type: "product",
      value: price(id),
      currency: "INR",
    });
    openDialog(
      '<p class="kicker">DIGITAL PDF</p><h2 id="dialog-title">' +
        item.title +
        '</h2><p class="dialog-count">' +
        item.count +
        "</p><p>" +
        item.detail +
        '</p><ul class="topic-list">' +
        item.features.map((x) => "<li>" + x + "</li>").join("") +
        '</ul><div class="dialog-price">' +
        money(price(id)) +
        "</div>" +
        (link(id)
          ? '<button class="btn primary full" data-buy="' +
            id +
            '">Continue to SuperProfile</button><p class="fine">You will leave this website to complete your purchase.</p>'
          : '<button class="btn primary full" disabled>Checkout coming soon</button><p class="fine">The SuperProfile payment link has not been connected. No payment is collected here.</p>'),
    );
  }
  function policy(type) {
    const contact = cfg.supportEmail
      ? "Contact the merchant at " + cfg.supportEmail + "."
      : "Merchant contact details will be added before launch.";
    const content =
      type === "privacy"
        ? '<h2 id="dialog-title">Privacy policy</h2><p class="policy-label">Draft — to be reviewed before public launch</p><h3>Information handled by this storefront</h3><p>The storefront does not ask for an account or card details. Basic request data may be processed by its hosting provider. If you allow optional advertising measurement and a Meta Pixel ID is configured, visit and checkout-click events may be shared with Meta for advertising measurement.</p><h3>Checkout and delivery</h3><p>SuperProfile will handle checkout and digital delivery under its own applicable terms and privacy practices. Review those practices before purchase. This site does not process payments directly.</p><h3>Your choices</h3><p>Change advertising measurement preferences using the footer link. ' +
          contact +
          "</p>"
        : '<h2 id="dialog-title">Refund policy</h2><p class="policy-label">Draft — to be reviewed before public launch</p><p>These are digital PDF products delivered through SuperProfile. The merchant’s final cancellation and refund terms will be provided before checkout is enabled.</p><h3>Delivery or purchase issues</h3><p>If a payment succeeds but the PDF is not delivered, or you receive an incorrect product, retain your order reference and contact the merchant. Applicable legal rights are not limited by this draft.</p><p>' +
          contact +
          "</p>";
    openDialog(content);
  }
  function consentValue() {
    try {
      return localStorage.getItem("gj-measurement") || "";
    } catch {
      return "";
    }
  }
  let pixelLoaded = false;
  function startPixel() {
    if (
      pixelLoaded ||
      consentValue() !== "granted" ||
      !/^\d{10,20}$/.test(cfg.metaPixelId)
    )
      return;
    pixelLoaded = true;
    const f = window;
    const n = (f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    });
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.append(s);
    n("init", cfg.metaPixelId);
    n("track", "PageView");
  }
  function track(event, data) {
    if (
      pixelLoaded &&
      consentValue() === "granted" &&
      typeof window.fbq === "function"
    )
      window.fbq("track", event, data);
  }
  function buy(id) {
    const u = link(id);
    if (!u) return;
    const item = getItem(id);
    track("InitiateCheckout", {
      content_ids: [id],
      content_name: item.title,
      content_type: "product",
      value: price(id),
      currency: "INR",
    });
    const params = new URLSearchParams(location.search);
    [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
      "fbclid",
    ].forEach((k) => {
      if (params.has(k) && !u.searchParams.has(k))
        u.searchParams.set(k, params.get(k));
    });
    location.assign(u.href);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.item) itemDialog(b.dataset.item);
    else if (b.dataset.buy) buy(b.dataset.buy);
    else if (b.dataset.tab) showSample(b.dataset.tab);
    else if (b.dataset.example !== undefined) {
      const index = Number(b.dataset.example);
      showSample(active, false, index);
      $("#example-" + index).focus({ preventScroll: true });
    }
    else if (b.dataset.sample) {
      showSample(b.dataset.sample);
      $("#inside").scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
      $("#tab-" + b.dataset.sample).focus({ preventScroll: true });
    } else if (b.dataset.policy) policy(b.dataset.policy);
    else if (b.dataset.consent) {
      const choice = b.dataset.consent;
      try {
        localStorage.setItem("gj-measurement", choice);
      } catch {}
      $("#consent").hidden = true;
      if (choice === "granted") {
        startPixel();
        if (pixelLoaded) window.fbq("consent", "grant");
      } else if (pixelLoaded) window.fbq("consent", "revoke");
    }
  });
  $("#cookies").addEventListener("click", () => {
    $("#consent").hidden = false;
    $("#consent").querySelector("button").focus();
  });
  if (/^\d{10,20}$/.test(cfg.metaPixelId) && !consentValue())
    $("#consent").hidden = false;
  startPixel();
  const menu = $(".menu");
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!open));
    $("#navigation").classList.toggle("open", !open);
    menu.textContent = open ? "Menu" : "Close";
  });
  $("#navigation").addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      menu.setAttribute("aria-expanded", "false");
      $("#navigation").classList.remove("open");
      menu.textContent = "Menu";
    }
  });
})();
