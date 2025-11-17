import fetch from "node-fetch";
import GtfsRealtimeBindings from "gtfs-realtime-bindings";

export const veicles = async (url) => {
  const response = await fetch(url);
  const buffer = await response.arrayBuffer();

  const feed = GtfsRealtimeBindings.transit_realtime.FeedMessage.decode(new Uint8Array(buffer));

  return feed.entity;
}
