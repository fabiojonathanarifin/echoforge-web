// Apple fetches this to let echoforge.to/r/* card links open the Relic app.
const RELIC_APP_ID = "37358JRWR6.com.fabiojonathana.relic";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    applinks: {
      details: [
        {
          appIDs: [RELIC_APP_ID],
          components: [{ "/": "/r/*", comment: "Relic shareable cards" }],
        },
      ],
    },
  });
}
