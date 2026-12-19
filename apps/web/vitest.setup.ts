import { Storage } from "happy-dom";

// Node 26 exposes a localStorage global without a backing store, shadowing Happy DOM.
Object.defineProperty(globalThis, "localStorage", { configurable: true, value: new Storage() });
