const dev = {
  BACKEND_BASE: "http://localhost:8000"
};

const prod = {
  BACKEND_BASE: ""
  // Leave blank to use platform rewrites (/auth/*, /ai/*)
};

export const CFG = (import.meta.env.MODE === "development") ? dev : prod;
