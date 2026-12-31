import React from 'react';
import * as charts from '../../../src/components/cct-bench';
import data from './data.json';

// The charts with their data: it ships once, in the script of the charts,
// rather than as props in the HTML of each one.
export const WallTimeChart = () => <charts.WallTimeChart data={data} />;
export const StartupChart = () => <charts.StartupChart data={data} />;
export const StartupPhasesChart = () => (
  <charts.StartupPhasesChart data={data} />
);
export const JitCostChart = () => <charts.JitCostChart data={data} />;
export const MemoryChart = () => <charts.MemoryChart data={data} />;
export const GapMatrix = () => <charts.GapMatrix data={data} />;
