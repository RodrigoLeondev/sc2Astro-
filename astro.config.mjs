import { defineConfig } from "astro/config";

export default defineConfig({
  server: {
    host: true,
  },
  vite: {
    server: {
      allowedHosts: [
        "4qgerd-ip-187-189-102-203.tunnelmole.net",
        ".tunnelmole.net",
        "localhost",
        "127.0.0.1",
      ],
    },
  },
});
