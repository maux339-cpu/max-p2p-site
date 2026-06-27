exports.handler = async function () {
  try {
    const response = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL", {
      headers: { "accept": "application/json" }
    });

    if (!response.ok) {
      throw new Error(`USD-BRL upstream returned ${response.status}`);
    }

    const data = await response.json();
    const usd = data.USDBRL;

    return {
      statusCode: 200,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "public, max-age=30"
      },
      body: JSON.stringify({
        ok: true,
        bid: usd.bid,
        ask: usd.ask,
        pct: usd.pctChange,
        time: usd.create_date,
        source: "AwesomeAPI USD-BRL"
      })
    };
  } catch (error) {
    return {
      statusCode: 502,
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ ok: false, error: error.message })
    };
  }
};
