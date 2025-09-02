"use client";

import {
  ChartComponent,
  SeriesCollectionDirective,
  SeriesDirective,
  Inject,
  ColumnSeries,
  LineSeries,
  Legend,
  Tooltip,
  Category,
  DataLabel
} from "@syncfusion/ej2-react-charts";

export default function UserGrowthChart() {
  const data = [
    { month: "Jan", users: 2200 },
    { month: "Feb", users: 1800 },
    { month: "Mar", users: 3000 },
    { month: "Apr", users: 1600 },
    { month: "May", users: 1900 },
    { month: "Jun", users: 1700 },
  ];

  return (
    <div className="p-4 h-full w-full bg-white rounded-2xl shadow-md">
      <h2 className="text-lg font-semibold mb-2">User Growth</h2>
      <ChartComponent
        id="user-growth-chart"
        primaryXAxis={{ valueType: "Category", title: "Months" }}
        primaryYAxis={{ title: "Users", labelFormat: "{value}" }}
        tooltip={{ enable: true }}
      >
        <Inject services={[ColumnSeries, LineSeries, Legend, Tooltip, Category, DataLabel]} />

        <SeriesCollectionDirective>
          {/* Column Bars */}
          <SeriesDirective
            dataSource={data}
            xName="month"
            yName="users"
            type="Column"
            fill="url(#column-gradient)"
            cornerRadius={{ topLeft: 6, topRight: 6 }}
          />

          {/* Line Series */}
          <SeriesDirective
            dataSource={data}
            xName="month"
            yName="users"
            type="Line"
            width={1}
            marker={{ visible: true, width: 10, height: 10, shape: "Circle", fill: "#fff", border: { width: 3, color: "#2563eb" } }}
          />
        </SeriesCollectionDirective>
      </ChartComponent>

      {/* Gradient for bars */}
      <svg style={{ height: 0 }}>
        <defs>
          <linearGradient id="column-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="1" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.6" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
