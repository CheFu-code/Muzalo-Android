const assert = require("node:assert/strict");
const test = require("node:test");
const load = require("./helpers/load-typescript.cjs");
const tick = () => new Promise(setImmediate);

function appearance(storage) {
  let snapshot;
  const module = load("constants/appearance.ts", {
    "@react-native-async-storage/async-storage": storage,
    react: {
      useSyncExternalStore: (_, read) => {
        snapshot = read();
        return snapshot;
      },
    },
  });
  return () => module.useAppearance((value) => value);
}

test("appearance restores a valid saved choice and defaults safely for invalid values", async () => {
  for (const [saved, expected] of [
    ["dark", "dark"],
    ["light", "light"],
    ["invalid", "system"],
    [null, "system"],
  ]) {
    const read = appearance({
      getItem: async () => saved,
      setItem: async () => {},
    });
    await tick();
    assert.equal(read().preference, expected);
  }
});

test("a slow appearance restore cannot overwrite a newer user choice", async () => {
  let restore;
  const saved = [];
  const read = appearance({
    getItem: () =>
      new Promise((resolve) => {
        restore = resolve;
      }),
    setItem: async (_, value) => saved.push(value),
  });
  read().setPreference("light");
  restore("dark");
  await tick();
  assert.equal(read().preference, "light");
  assert.deepEqual(saved, ["light"]);
});

test("appearance writes remain ordered and recover after a storage failure", async () => {
  const saved = [];
  let release;
  let attempt = 0;
  const read = appearance({
    getItem: async () => null,
    setItem: async (_, value) => {
      attempt++;
      if (attempt === 1)
        await new Promise((resolve) => {
          release = resolve;
        });
      if (attempt === 2) throw new Error("Storage unavailable");
      saved.push(value);
    },
  });
  read().setPreference("dark");
  read().setPreference("light");
  read().setPreference("system");
  await tick();
  assert.deepEqual(saved, []);
  release();
  await tick();
  assert.deepEqual(saved, ["dark", "system"]);
  assert.equal(read().preference, "system");
});

function luminance(hex) {
  const rgb = hex
    .slice(1)
    .match(/../g)
    .map((c) => parseInt(c, 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}
function contrast(a, b) {
  const values = [luminance(a), luminance(b)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}
const tokens = (() => {
  let system = "dark",
    preference = "system",
    fontScale = 1;
  const mod = load("constants/tokens.ts", {
    "react-native": {
      useColorScheme: () => system,
      useWindowDimensions: () => ({ fontScale }),
    },
    "./appearance": { useAppearance: (selector) => selector({ preference }) },
  });
  mod.configure = (values) => {
    ({
      system = system,
      preference = preference,
      fontScale = fontScale,
    } = values);
  };
  return mod;
})();

const { palettes } = tokens;

test("theme selection follows the device unless the user chooses a mode", () => {
  tokens.configure({ system: "dark", preference: "system" });
  assert.equal(tokens.useMuzaloTheme(), palettes.dark);
  tokens.configure({ system: "light" });
  assert.equal(tokens.useMuzaloTheme(), palettes.light);
  tokens.configure({ preference: "dark" });
  assert.equal(tokens.useMuzaloTheme(), palettes.dark);
  tokens.configure({ system: null, preference: "system" });
  assert.equal(tokens.useMuzaloTheme(), palettes.light);
});

test("mini-player clearance grows with system text size", () => {
  tokens.configure({ fontScale: 1 });
  assert.equal(tokens.useMiniPlayerHeight(), 76);
  tokens.configure({ fontScale: 2 });
  assert.equal(tokens.useMiniPlayerHeight(), 116);
  tokens.configure({ fontScale: 3 });
  assert.equal(tokens.useMiniPlayerHeight(), 156);
});

test("both themes meet text and control contrast requirements", () => {
  for (const [mode, c] of Object.entries(palettes)) {
    for (const surface of ["background", "surface", "raised"]) {
      for (const text of ["text", "muted", "accent", "danger"]) {
        assert.ok(
          contrast(c[text], c[surface]) >= 4.5,
          `${mode}: ${text} on ${surface}`,
        );
      }
    }
    assert.ok(contrast(c.onAccent, c.accent) >= 4.5, `${mode}: primary button`);
    assert.ok(
      contrast(c.accent, c.accentSoft) >= 4.5,
      `${mode}: selected state`,
    );
    assert.ok(
      contrast(c.controlBorder, c.surface) >= 3,
      `${mode}: field boundary`,
    );
    assert.ok(
      contrast(c.danger, c.dangerSoft) >= 4.5,
      `${mode}: destructive action`,
    );
  }
});
