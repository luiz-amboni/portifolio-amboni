import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { cpSync } from "node:fs";
import { relative, resolve, sep } from "node:path";
import AutoImport from "unplugin-auto-import/vite";

// Keep retired artwork in the local collection, outside every release.
const archived = new Set([
  "projetos/apple-3d",
  "projetos/duduzin",
  "projetos/escorredor-modular",
  "projetos/isafe-black-friday",
  "projetos/m2-uniformes",
  "projetos/vear-catalogos",
  "projetos/isafe-b2b-deck.jpg",
  "identity/luiz-amboni.webp",
  "identity/palco.webp",
]);

export default defineConfig({
  plugins: [
    react(),
    {
      name: "portfolio-public-assets",
      apply: "build",
      writeBundle({ dir }) {
        if (!dir) return;
        const source = resolve(__dirname, "public");
        cpSync(source, dir, {
          recursive: true,
          filter: (file) => !archived.has(relative(source, file).split(sep).join("/")),
        });
      },
    },
    AutoImport({
      imports: [
        {
          react: [
            "React",
            "useState",
            "useEffect",
            "useContext",
            "useReducer",
            "useCallback",
            "useMemo",
            "useRef",
            "useImperativeHandle",
            "useLayoutEffect",
            "useDebugValue",
            "useDeferredValue",
            "useId",
            "useInsertionEffect",
            "useSyncExternalStore",
            "useTransition",
            "startTransition",
            "lazy",
            "memo",
            "forwardRef",
            "createContext",
            "createElement",
            "cloneElement",
            "isValidElement",
          ],
        },
        {
          "react-router-dom": [
            "useNavigate",
            "useLocation",
            "useParams",
            "useSearchParams",
            "Link",
            "NavLink",
            "Navigate",
            "Outlet",
          ],
        },
        {
          "react-i18next": ["useTranslation", "Trans"],
        },
      ],
      dts: true,
    }),
  ],
  build: {
    // Sourcemap de produção só engordava o deploy (1,7 MB) sem ninguém depurar por ele.
    sourcemap: false,
    copyPublicDir: false,
    outDir: "dist",
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 3000,
    host: "0.0.0.0",
  },
});
