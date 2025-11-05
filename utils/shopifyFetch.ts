export async function shopifyFetch(query: string, variables = {}) {
    const res = await fetch(process.env.NEXT_PUBLIC_HEY_SHOPIFY_API_URL as string, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Shopify-Storefront-Access-Token": process.env.NEXT_PUBLIC_HEY_SHOPIFY_STOREFRONT_TOKEN as string,
        },
        body: JSON.stringify({ query, variables }),
        next: { revalidate: 60 }, // ISR caching (voliteľné)
    });

    const json = await res.json();
    if (json.errors) console.error(json.errors);
    return json.data;
}