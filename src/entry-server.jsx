import { PassThrough } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppRoutes } from "./App";
import { I18nProvider } from "./i18n";
import { langFromPath } from "./lib/routes";

/** HTML completo da rota, já com as páginas carregadas sob demanda. */
export function render(url) {
  return new Promise((resolve, reject) => {
    const { pipe } = renderToPipeableStream(
      <I18nProvider initialLang={langFromPath(url)}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </I18nProvider>,
      {
        onAllReady() {
          let html = "";
          const sink = new PassThrough();
          sink.setEncoding("utf8");
          sink.on("data", (chunk) => (html += chunk));
          sink.on("end", () => resolve(html));
          pipe(sink);
        },
        onError: reject,
      },
    );
  });
}
