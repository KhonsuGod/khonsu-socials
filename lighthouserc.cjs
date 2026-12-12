module.exports = {
  ci: {
    collect: {
      startServerCommand: "npx next start -p 3128",
      startServerReadyPattern: "Ready|started|Local:",
      startServerReadyTimeout: 60000,
      url: [
        "http://localhost:3128/",
        "http://localhost:3128/khonsugod",
        "http://localhost:3128/galeri",
      ],
      numberOfRuns: 3,
      settings: {
        preset: "desktop",
        skipAudits: ["uses-http2"],
      },
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.9 }],
        "categories:accessibility": ["error", { minScore: 0.95 }],
        "categories:best-practices": ["error", { minScore: 0.9 }],
        "categories:seo": ["error", { minScore: 0.9 }],
        "largest-contentful-paint": ["error", { maxNumericValue: 2500 }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.1 }],
        "total-blocking-time": ["warn", { maxNumericValue: 200 }],
        "first-contentful-paint": ["warn", { maxNumericValue: 1800 }],
      },
    },
    upload: { target: "filesystem", outputDir: "lhci-results" },
  },
};
