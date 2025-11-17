import { getVeicle, getArrivalsForStop, getPullmanPositionFromLine } from "../services/gtt-rt.service.js";

export async function getVeiclesController(req, res) {
  const veicles = await getVeicle();

  res.json({ veicles });
}

export async function getArrivalsForStopController(req, res) {
  const veicles = await getArrivalsForStop(req.params.stopId);

  res.json({ veicles });
}

export async function getPositionForLineController(req, res) {
  const veicles = await getPullmanPositionFromLine(req.params.lineId);

  res.json({ veicles });
}
