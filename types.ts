/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProjectPaintFinish = 'glossy' | 'metallic' | 'matte' | 'carbon';

export type SpoilerType = 'none' | 'lip' | 'hyper' | 'gt-carbon';

export type WheelStyle = 'star' | 'turbine' | 'aero-multi' | 'mesh-retro';

export interface CarConfig {
  bodyColor: string;
  paintFinish: ProjectPaintFinish;
  wheelStyle: WheelStyle;
  wheelSize: number; // multiplier e.g. 0.9 to 1.15
  wheelColor: string;
  caliperColor: string;
  windowTint: string; // color hex
  windowOpacity: number; // 0 to 0.9
  neonColor: string;
  neonActive: boolean;
  spoilerType: SpoilerType;
  headlightsOn: boolean;
  rideHeight: number; // suspension height adjustment!
}

export type EnvironmentTheme = 'sunset-grid' | 'cyberpunk-neon' | 'monaco-coast';

export interface SimulationState {
  isPlaying: boolean;
  speed: number; // current speed in km/h (0 to 320)
  targetSpeed: number; // driver's throttle intent
  gear: number; // 1 to 7
  rpm: number; // 1000 to 8500
  distanceTraveled: number; // odometer simulation
  isManualControl: boolean; // if false, car accelerates/cruises automatically or holds play controls
}
