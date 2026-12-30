type JsonLdObject = Record<string, unknown>;

function serializeJsonLd(data: JsonLdObject): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function withoutContext(item: JsonLdObject): JsonLdObject {
  const copy = { ...item };
  delete copy["@context"];
  return copy;
}

export function JsonLd({ data }: { data: JsonLdObject | JsonLdObject[] }) {
  const payload: JsonLdObject = Array.isArray(data)
    ? {
        "@context": "https://schema.org",
        "@graph": data.map(withoutContext),
      }
    : data;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(payload) }}
    />
  );
}
