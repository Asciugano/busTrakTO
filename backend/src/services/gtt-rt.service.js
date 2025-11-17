import { config } from "dotenv";
import { veicles } from "../utils/veicle.js";

config();

export async function getVeicle() {
  const entities = await veicles(process.env.FEED_POSIZIONE_URL)

  const resVeicles = [];
  for (const entity of entities) {
    if (entity.vehicle)
      resVeicles.push(entity)
  }

  return resVeicles;
}

export async function getArrivalsForStop(stopId) {
  const result = [];
  const entities = await veicles(process.env.FEED_PASSAGGI_URL)

  for (const entity of entities) {
    if (!entity.tripUpdate) continue;

    for (const stopTime of entity.tripUpdate.stopTimeUpdate) {
      if (stopTime.stopId === stopId) {
        result.push({
          tripId: entity.tripUpdate.tripId,
          delay: stopTime.arrival.delay ?? 0,
          arrival: stopTime.arrival.time ? new Date(stopTime.arrival.time * 1000) : null,
        });
      }
    }
  }

  return result;
}

export async function getPullmanPositionFromLine(lineId) {
  const entities = veicles(process.env.FEED_POSIZIONE_URL)
  return entities.filter(v => v.vehicle.trip.tripId === lineId);
}
