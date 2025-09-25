import { MachineResult } from "./machineResult-model";

export interface Draw {
  drawId?: string;
  createdAt: Date;
  machines: MachineResult[];
}
