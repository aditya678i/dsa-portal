"use client";

import { TrendingUp } from "lucide-react";
import { Bar, BarChart, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/bar-chart";
import { Badge } from "@/components/ui/badge";
import React, { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const chartConfig = {
  easy: {
    label: "Easy",
    color: "var(--chart-1)",
  },
  medium: {
    label: "Medium",
    color: "var(--chart-2)",
  },
  hard: {
    label: "Hard",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

type ActiveProperty = keyof typeof chartConfig | "all";

export function GlowingBarChart() {
  const [activeProperty, setActiveProperty] =
    useState<ActiveProperty>("all");
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    let historyStr = localStorage.getItem("practice_history");
    if (!historyStr) {
      const mockVals = [
        { e: 342, m: 245, h: 123 }, { e: 876, m: 654, h: 234 },
        { e: 512, m: 387, h: 156 }, { e: 629, m: 521, h: 267 },
        { e: 458, m: 412, h: 213 }, { e: 781, m: 598, h: 321 },
        { e: 394, m: 312, h: 145 }, { e: 925, m: 743, h: 150 },
        { e: 647, m: 489, h: 212 }, { e: 532, m: 476, h: 187 },
        { e: 803, m: 687, h: 298 },
      ];
      const mockHistory: any = {};
      for (let i = 11; i >= 1; i--) {
        const past = new Date();
        past.setDate(past.getDate() - i);
        const dateStr = past.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
        const val = mockVals[11 - i];
        mockHistory[dateStr] = { easy: val.e, medium: val.m, hard: val.h };
      }
      localStorage.setItem("practice_history", JSON.stringify(mockHistory));
      historyStr = JSON.stringify(mockHistory);
    }

    const history = JSON.parse(historyStr);
    const data = [];
    for (let i = 11; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
      data.push({
        date: dateStr,
        easy: history[dateStr]?.easy || 0,
        medium: history[dateStr]?.medium || 0,
        hard: history[dateStr]?.hard || 0,
      });
    }
    setChartData(data);
  }, []);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-row justify-between">
          <CardTitle>
            Practice Intensity
            <Badge
              variant="outline"
              className="text-green-500 bg-green-500/10 border-none ml-2"
            >
              <TrendingUp className="h-4 w-4" />
              <span>5.2%</span>
            </Badge>
          </CardTitle>
          <Select
            value={activeProperty}
            onValueChange={(value: ActiveProperty) => {
              setActiveProperty(value);
            }}
          >
            <SelectTrigger className="text-xs !h-6 !px-1.5">
              <SelectValue placeholder="Select difficulty" />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectGroup>
                <SelectLabel>Difficulty</SelectLabel>
                <SelectItem className="text-xs" value="all">
                  All
                </SelectItem>
                <SelectItem className="text-xs" value="easy">
                  Easy
                </SelectItem>
                <SelectItem className="text-xs" value="medium">
                  Medium
                </SelectItem>
                <SelectItem className="text-xs" value="hard">
                  Hard
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <CardDescription>End term preparation 2025 to 2026 session</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={chartData}>
            <XAxis
              dataKey="date"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value}
            />

            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar
              stackId="a"
              barSize={8}
              className="dark:text-[#1A1A1C] text-[#E4E4E7]"
              dataKey="easy"
              fill="var(--color-easy)"
              radius={4}
              shape={<CustomGradientBar activeProperty={activeProperty} />}
              background={{ fill: "currentColor", radius: 4 }}
              overflow="visible"
            />
            <Bar
              stackId="a"
              barSize={8}
              shape={<CustomGradientBar activeProperty={activeProperty} />}
              dataKey="medium"
              fill="var(--color-medium)"
              radius={4}
              overflow="visible"
            />
            <Bar
              stackId="a"
              barSize={8}
              shape={<CustomGradientBar activeProperty={activeProperty} />}
              dataKey="hard"
              fill="var(--color-hard)"
              radius={4}
              overflow="visible"
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

const CustomGradientBar = (
  props: React.SVGProps<SVGRectElement> & {
    dataKey?: string;
    activeProperty?: ActiveProperty | null;
    glowOpacity?: number;
  }
) => {
  const { fill, x, y, width, height, dataKey, activeProperty, radius } = props;

  const isActive = activeProperty === "all" ? true : activeProperty === dataKey;

  return (
    <>
      <rect
        x={x}
        y={y}
        rx={radius}
        width={width}
        height={height}
        stroke="none"
        fill={fill}
        opacity={isActive ? 1 : 0.1}
        filter={
          isActive && activeProperty !== "all"
            ? `url(#glow-chart-${dataKey})`
            : undefined
        }
      />
      <defs>
        <filter
          id={`glow-chart-${dataKey}`}
          x="-200%"
          y="-200%"
          width="600%"
          height="600%"
        >
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
    </>
  );
};
