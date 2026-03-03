import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

interface BarChartProps {
  data: Record<string, unknown>[]
  bars: { dataKey: string; color: string; name?: string; stackId?: string }[]
  xAxisKey?: string
  height?: number
  layout?: "horizontal" | "vertical"
  formatValue?: (value: number) => string
  showLegend?: boolean
}

export function BarChart({
  data,
  bars,
  xAxisKey = "name",
  height = 300,
  layout = "horizontal",
  formatValue,
  showLegend = false,
}: BarChartProps) {
  const isVertical = layout === "vertical"

  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsBarChart data={data} layout={isVertical ? "vertical" : "horizontal"} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        {isVertical ? (
          <>
            <XAxis type="number" tick={{ fontSize: 12 }} stroke="var(--color-muted-foreground)" tickFormatter={formatValue} />
            <YAxis type="category" dataKey={xAxisKey} tick={{ fontSize: 12 }} stroke="var(--color-muted-foreground)" width={100} />
          </>
        ) : (
          <>
            <XAxis dataKey={xAxisKey} tick={{ fontSize: 12 }} stroke="var(--color-muted-foreground)" />
            <YAxis tick={{ fontSize: 12 }} stroke="var(--color-muted-foreground)" tickFormatter={formatValue} />
          </>
        )}
        <Tooltip
          contentStyle={{
            backgroundColor: "var(--color-card)",
            border: "1px solid var(--color-border)",
            borderRadius: "8px",
            fontSize: "12px",
          }}
          formatter={(value: number) => [formatValue ? formatValue(value) : value.toLocaleString()]}
        />
        {showLegend && <Legend />}
        {bars.map((bar) => (
          <Bar
            key={bar.dataKey}
            dataKey={bar.dataKey}
            fill={bar.color}
            name={bar.name ?? bar.dataKey}
            stackId={bar.stackId}
            radius={[4, 4, 0, 0]}
          />
        ))}
      </RechartsBarChart>
    </ResponsiveContainer>
  )
}
