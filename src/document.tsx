import { renderToStaticMarkup } from "react-dom/server";
import { EMAIL, INTRODUCTION, SITE_URL } from "./content";
import { HomePage } from "./home-page";

const TITLE = "Magnus Ottosson, tech lead and architect";
const PRELOADED_FONTS = [
  "/fonts/bebas-neue-latin-400-normal.woff2",
  "/fonts/oswald-latin-200-normal.woff2",
];

// The client script only adds tooltips and the map zoom, so it waits for the
// first sign of a person: the page itself never needs it to load.
const loadOnFirstInput = (path: string) =>
  `{const e=["pointermove","pointerdown","touchstart","keydown","scroll","focusin"],l=()=>{e.forEach(n=>removeEventListener(n,l));import(${JSON.stringify(path)})};e.forEach(n=>addEventListener(n,l,{passive:true}))}`;

const SOURCE_MESSAGE = `<!--
  You opened the source. So would I.
  ${EMAIL}
-->`;

interface DocumentOptions {
  css: string;
  clientScriptPath: string;
}

function Document({ css, clientScriptPath }: DocumentOptions) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{TITLE}</title>
        <meta name="description" content={INTRODUCTION} />
        <meta name="theme-color" content="#060606" />
        <meta name="color-scheme" content="dark" />
        <link rel="canonical" href={SITE_URL} />
        <link rel="author" type="text/plain" href="/humans.txt" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={INTRODUCTION} />
        {PRELOADED_FONTS.map((href) => (
          <link
            key={href}
            rel="preload"
            as="font"
            type="font/woff2"
            href={href}
            crossOrigin="anonymous"
          />
        ))}
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <script
          type="module"
          dangerouslySetInnerHTML={{
            __html: loadOnFirstInput(clientScriptPath),
          }}
        />
      </head>
      <body>
        <HomePage />
      </body>
    </html>
  );
}

export function renderDocument(options: DocumentOptions) {
  return `<!doctype html>\n${SOURCE_MESSAGE}\n${renderToStaticMarkup(<Document {...options} />)}\n`;
}
