const jsonResponse = (statusCode, body) => ({
    statusCode,
    headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
    },
    body: JSON.stringify(body),
});

exports.handler = async (event) => {
    if (event.httpMethod !== "GET") {
        return jsonResponse(405, { error: "Method not allowed." });
    }

    const query = event.queryStringParameters || {};
    const restaurantId = query.restaurantId;

    if (!restaurantId || !/^\d+$/.test(restaurantId)) {
        return jsonResponse(400, { error: "A valid restaurantId is required." });
    }

    const upstreamUrl = new URL("https://www.swiggy.com/dapi/menu/pl");
    upstreamUrl.search = new URLSearchParams({
        "page-type": "REGULAR_MENU",
        "complete-menu": "true",
        lat: "12.9352403",
        lng: "77.624532",
        restaurantId,
    }).toString();

    try {
        const upstreamResponse = await fetch(upstreamUrl, {
            headers: {
                Accept: "application/json, text/plain, */*",
                "Accept-Language": "en-US,en;q=0.9",
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
                Referer: "https://www.swiggy.com/",
                Origin: "https://www.swiggy.com",
                "X-Requested-With": "XMLHttpRequest",
            },
        });
        const responseBody = await upstreamResponse.text();

        if (!upstreamResponse.ok || !responseBody) {
            console.error(`Swiggy menu request failed with status ${upstreamResponse.status}.`);
            return jsonResponse(502, {
                error: `Swiggy returned an empty or unsuccessful menu response (status ${upstreamResponse.status}).`,
            });
        }

        return {
            statusCode: upstreamResponse.status,
            headers: {
                "Content-Type": upstreamResponse.headers.get("content-type") || "application/json",
                "Cache-Control": "public, max-age=60",
            },
            body: responseBody,
        };
    } catch (error) {
        console.error("Swiggy menu proxy request failed.", error);
        return jsonResponse(502, { error: "Unable to fetch the restaurant menu from Swiggy." });
    }
};
