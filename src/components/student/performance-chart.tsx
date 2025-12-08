'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import type { GradedAssignment } from '@/lib/data';

interface PerformanceChartProps {
    data: GradedAssignment[];
}

export function PerformanceChart({ data }: PerformanceChartProps) {
  const gradeCounts = data.reduce((acc, assignment) => {
    const mainGrade = assignment.grade.charAt(0);
    acc[mainGrade] = (acc[mainGrade] || 0) + 1;
    return acc;
  }, {} as { [key: string]: number });

  const chartData = [
    { grade: 'A', count: gradeCounts['A'] || 0, fill: 'hsl(var(--chart-2))' },
    { grade: 'B', count: gradeCounts['B'] || 0, fill: 'hsl(var(--chart-1))' },
    { grade: 'C', count: gradeCounts['C'] || 0, fill: 'hsl(var(--chart-4))' },
    { grade: 'D', count: gradeCounts['D'] || 0, fill: 'hsl(var(--chart-5))' },
    { grade: 'F', count: gradeCounts['F'] || 0, fill: 'hsl(var(--destructive))' },
  ];

  const chartConfig = {
    count: {
      label: 'Assignments',
    },
    A: { label: 'A Grades', color: 'hsl(var(--chart-2))' },
    B: { label: 'B Grades', color: 'hsl(var(--chart-1))' },
    C: { label: 'C Grades', color: 'hsl(var(--chart-4))' },
    D: { label: 'D Grades', color: 'hsl(var(--chart-5))' },
    F: { label: 'F Grades', color: 'hsl(var(--destructive))' },
  };

  return (
    <div className="h-[250px] w-full">
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} accessibilityLayer>
                    <CartesianGrid vertical={false} />
                    <XAxis
                    dataKey="grade"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    />
                    <YAxis allowDecimals={false} />
                    <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent indicator="dot" />}
                    />
                    <Bar dataKey="count" radius={4} />
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
    </div>
  );
}
