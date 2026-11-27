// CloudFront Function (viewer-request, Runtime cloudfront-js-2.0).
// Bildet saubere URLs auf die Dateien des Next.js-Exports ab:
//   /            -> /index.html
//   /impressum   -> /impressum.html
//   /impressum/  -> /impressum.html
// Pfade mit Dateiendung (z. B. /icon.png, /_next/static/..., /index.txt) bleiben unverändert.
function handler(event) {
  var request = event.request;
  var uri = request.uri;

  if (uri === "/") {
    request.uri = "/index.html";
  } else if (uri.endsWith("/")) {
    request.uri = uri.slice(0, -1) + ".html";
  } else if (uri.lastIndexOf(".") <= uri.lastIndexOf("/")) {
    request.uri = uri + ".html";
  }

  return request;
}
