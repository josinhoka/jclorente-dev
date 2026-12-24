import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Solo afecta a `pnpm dev`: permite abrir el servidor de desarrollo por el nombre del equipo
  // (http://msi:3000) además de localhost. Sin esto Next bloquea sus recursos de desarrollo y la página
  // no se hidrata (no responden los botones ni aparecen las secciones animadas).
  allowedDevOrigins: ["msi"],

  // El motor de juego 2D ahora se llama Fuse Maze: su dirección antigua lleva a la nueva.
  async redirects() {
    return [
      { source: "/projects/bomberman", destination: "/projects/fuse-maze", permanent: true },
      { source: "/en/projects/bomberman", destination: "/en/projects/fuse-maze", permanent: true },
      { source: "/projects/frogger", destination: "/projects/froggy", permanent: true },
      { source: "/en/projects/frogger", destination: "/en/projects/froggy", permanent: true },
    ];
  },
};

export default nextConfig;
