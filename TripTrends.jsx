"use client";
import * as React from "react";
import {
  ChartComponent,
  SeriesCollectionDirective,
  SeriesDirective,
  Inject,
  ColumnSeries,
  Category,
  DataLabel,
  Tooltip,
} from "@syncfusion/ej2-react-charts";

const TripTrends = () => {
  const data = [
    { x: "Beach", y: 50 },
    { x: "Cultural", y: 10 },
    { x: "City", y: 25 },
    { x: "Nature", y: 18 },
    { x: "Culinary", y: 40 },
    { x: "Relax", y: 12 },
    { x: "Adventure", y: 32 },
  ];

  return (
    <div className="p-4 h-full w-full bg-white rounded-2xl shadow-md">
    <ChartComponent
      primaryXAxis={{ valueType: "Category" }}
      primaryYAxis={{
        labelFormat: "{value}%",
        minimum: 0,
        maximum: 60,
        interval: 10,
      }}
      title="Trip Trends"
      tooltip={{ enable: true, format: "${point.y}%" }}
    >
      <Inject services={[ColumnSeries, Category, DataLabel, Tooltip]} />
      <SeriesCollectionDirective>
        <SeriesDirective
          dataSource={data}
          xName="x"
          yName="y"
          type="Column"
          marker={{
            dataLabel: { visible: true, position: "Top", format: "{value}%" },
          }}
          fill="#3b82f6" // blue color for Culinary
        />
      </SeriesCollectionDirective>
    </ChartComponent>
    </div>
  );
};

export default TripTrends;
