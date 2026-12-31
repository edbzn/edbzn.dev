import React from 'react';
import * as charts from '../../../src/components/nx-bench';
import { runs, tax, timelines, limits, agents } from './data';

// The charts with their data: it ships once, in the script of the charts,
// rather than as props in the HTML of each one.
export const ScaleChart = () => <charts.ScaleChart runs={runs} />;
export const WallBreakdown = () => (
  <charts.WallBreakdown limits={limits} runs={runs} parallelSwitch={false} />
);
export const TaskTimeline = () => <charts.TaskTimeline timelines={timelines} />;
export const SetupMetricChart = ({ metric }) => (
  <charts.SetupMetricChart runs={runs} metric={metric} />
);
export const TaskCountChart = () => <charts.TaskCountChart runs={runs} />;
export const StartupTaxChart = () => <charts.StartupTaxChart tax={tax} />;
export const RunnerChart = () => <charts.RunnerChart runs={runs} />;
export const AgentsRunBars = () => <charts.AgentsRunBars agents={agents} />;
export const AgentTimeChart = () => <charts.AgentTimeChart agents={agents} />;
