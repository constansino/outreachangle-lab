const samplePreset = {
  offer: "Homepage teardown plus 7-day landing page rewrite sprint",
  audience: "B2B SaaS founders with free trials",
  signal:
    "They rolled out a new pricing page, published a PLG roadmap update, and are hiring for lifecycle marketing.",
  pain: "More signups are coming in, but activation and message clarity probably lag behind the traffic push",
  proof: "I improved trial-to-demo conversion by 18% for a workflow SaaS after tightening the homepage and onboarding sequence",
  channel: "email",
  tone: "advisory",
  cta: "Worth a 15-minute walkthrough next week if I send two teardown notes first?"
};

const toneMap = {
  direct: {
    opener: "Straight to the point",
    bridge: "The pattern I would bet on",
    close: "If useful, we can keep this simple"
  },
  advisory: {
    opener: "This may be helpful from the outside",
    bridge: "My read from that signal",
    close: "Happy to share a clearer view if it helps"
  },
  confident: {
    opener: "There is likely a fast win here",
    bridge: "The gap I would pressure-test first",
    close: "This is usually fixable without a long project"
  },
  curious: {
    opener: "One thing I am curious about",
    bridge: "I might be wrong, but the signal suggests",
    close: "If I am close, a quick chat could clarify it"
  }
};

const channelMap = {
  email: {
    asset: "Attach or link a two-point teardown with annotated screenshots.",
    intro: "Email works best when the signal is specific and the CTA is light."
  },
  linkedin: {
    asset: "Send a one-screen audit image or a short carousel with one visible fix.",
    intro: "Keep the DM tight and easy to reply to from mobile."
  },
  loom: {
    asset: "Record a 90-second Loom pointing to one conversion leak and one quick win.",
    intro: "Lead with what you saw before asking them to watch anything."
  },
  audit: {
    asset: "Offer a paid mini-audit with a clear deliverable and 48-hour turnaround.",
    intro: "Frame the audit as a decision tool, not generic consulting."
  }
};

const form = document.getElementById("angleForm");
const sampleButton = document.getElementById("sampleButton");
const resetButton = document.getElementById("resetButton");
const copyButton = document.getElementById("copyButton");
const walletButton = document.getElementById("walletButton");
const walletAddress = document.getElementById("walletAddress");

const angleSummary = document.getElementById("angleSummary");
const subjectLines = document.getElementById("subjectLines");
const shortDm = document.getElementById("shortDm");
const firstTouch = document.getElementById("firstTouch");
const followUp = document.getElementById("followUp");
const offerAsset = document.getElementById("offerAsset");

function titleCase(value) {
  return value
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function trimValue(value) {
  return value.replace(/\s+/g, " ").trim();
}

function setMuted(element, text) {
  element.textContent = text;
  element.classList.add("muted");
}

function setActive(element, text) {
  element.textContent = text;
  element.classList.remove("muted");
}

function buildSubjectLines(offer, audience, pain, signal) {
  const signalSlice = signal.split(",")[0];
  return [
    `Noticed ${signalSlice.toLowerCase()}`,
    `${titleCase(audience)}: quick thought on ${pain.toLowerCase()}`,
    `Idea for ${offer.toLowerCase()} after ${signalSlice.toLowerCase()}`
  ];
}

function buildAngleSummary(values, tonePack, channelPack) {
  return `${tonePack.opener}: ${values.signal}. ${tonePack.bridge} is ${values.pain.toLowerCase()} for ${values.audience.toLowerCase()}. Position ${values.offer.toLowerCase()} as a concrete way to reduce that gap. ${channelPack.intro}`;
}

function buildShortDm(values) {
  return `Saw that ${values.signal.toLowerCase()}. My guess: ${values.pain.toLowerCase()}. I help ${values.audience.toLowerCase()} with ${values.offer.toLowerCase()} and recently ${values.proof.toLowerCase()}. ${values.cta}`;
}

function buildFirstTouch(values, tonePack) {
  const lines = [
    `Hi,`,
    ``,
    `${tonePack.opener}. I noticed ${values.signal.toLowerCase()}.`,
    ``,
    `${tonePack.bridge} is that ${values.pain.toLowerCase()}. When that happens, teams usually keep pushing acquisition while the message and conversion path stay softer than they should.`,
    ``,
    `I focus on ${values.offer.toLowerCase()} for ${values.audience.toLowerCase()}, and I recently ${values.proof.toLowerCase()}.`,
    ``,
    `If useful, I can send over a concise teardown with the first 2 places I would tighten.`,
    `${values.cta}`,
    ``,
    `${tonePack.close}.`,
    ``,
    `Best,`
  ];

  return lines.join("\n");
}

function buildFollowUp(values) {
  return `Circling back on this because the ${values.signal.toLowerCase()} signal still makes me think ${values.pain.toLowerCase()}. If it helps, I can send the teardown first so you can judge whether a conversation is even worth it.`;
}

function buildAsset(values, channelPack) {
  return `${channelPack.asset} Best input to include: the visible signal (${values.signal.toLowerCase()}), one likely leak (${values.pain.toLowerCase()}), and proof that you already solved a similar case (${values.proof.toLowerCase()}).`;
}

function readValues() {
  const data = new FormData(form);
  return {
    offer: trimValue(data.get("offer") || ""),
    audience: trimValue(data.get("audience") || ""),
    signal: trimValue(data.get("signal") || ""),
    pain: trimValue(data.get("pain") || ""),
    proof: trimValue(data.get("proof") || ""),
    channel: data.get("channel") || "email",
    tone: data.get("tone") || "direct",
    cta: trimValue(data.get("cta") || "")
  };
}

function renderSubjects(lines) {
  subjectLines.innerHTML = "";
  subjectLines.classList.remove("muted");

  lines.slice(0, 2).forEach((line) => {
    const item = document.createElement("p");
    item.textContent = `- ${line}`;
    subjectLines.appendChild(item);
  });
}

function renderOutput() {
  const values = readValues();
  const tonePack = toneMap[values.tone];
  const channelPack = channelMap[values.channel];

  setActive(angleSummary, buildAngleSummary(values, tonePack, channelPack));
  renderSubjects(buildSubjectLines(values.offer, values.audience, values.pain, values.signal));
  setActive(shortDm, buildShortDm(values));
  setActive(firstTouch, buildFirstTouch(values, tonePack));
  setActive(followUp, buildFollowUp(values));
  setActive(offerAsset, buildAsset(values, channelPack));
}

function resetOutput() {
  setMuted(angleSummary, "Add a real prospect signal to generate a sharper hook.");
  subjectLines.innerHTML = "<p>Two subject line options will appear here.</p>";
  subjectLines.classList.add("muted");
  setMuted(shortDm, "Best for LinkedIn or founder inboxes that hate long intros.");
  setMuted(firstTouch, "Your generated outreach draft will appear here.");
  setMuted(followUp, "A low-friction follow-up will appear here.");
  setMuted(offerAsset, "The tool will suggest what to send with the message.");
}

function fillSample() {
  Object.entries(samplePreset).forEach(([key, value]) => {
    const field = form.elements.namedItem(key);
    if (field) {
      field.value = value;
    }
  });
  renderOutput();
}

async function copyText(value, button, idleLabel, successLabel) {
  try {
    await navigator.clipboard.writeText(value);
    button.textContent = successLabel;
    window.setTimeout(() => {
      button.textContent = idleLabel;
    }, 1400);
  } catch (error) {
    button.textContent = "Copy failed";
    window.setTimeout(() => {
      button.textContent = idleLabel;
    }, 1400);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderOutput();
});

resetButton.addEventListener("click", () => {
  window.setTimeout(resetOutput, 0);
});

sampleButton.addEventListener("click", fillSample);

copyButton.addEventListener("click", () => {
  const payload = [
    "OutreachAngle Lab",
    "",
    `Angle summary: ${angleSummary.textContent}`,
    "",
    "Subject lines:",
    subjectLines.textContent.trim(),
    "",
    `Short DM: ${shortDm.textContent}`,
    "",
    "First-touch message:",
    firstTouch.textContent,
    "",
    `Follow-up bump: ${followUp.textContent}`,
    "",
    `Offer asset: ${offerAsset.textContent}`
  ].join("\n");

  copyText(payload, copyButton, "Copy all", "Copied");
});

walletButton.addEventListener("click", () => {
  copyText(walletAddress.textContent.trim(), walletButton, "Copy wallet", "Copied");
});

fillSample();
