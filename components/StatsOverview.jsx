"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bus, Users, Clock, MapPin } from "lucide-react";
import { mockRealtimeAnalytics } from "@/lib/mock-data";

import FormattedTime from "@/components/FormattedTime";

const StatsOverview = () => {
  const analytics = mockRealtimeAnalytics;

  const stats = [
    {
      id: "active_buses",
      title: "Active Buses",
      value: analytics.active_buses.toString(),
      subtitle: "Currently on routes",
      icon: Bus,
      color: "text-primary",
    },
    // {
    //   id: "avg_speed",
    //   title: "Avg Speed",
    //   value: `${analytics.avg_speed_kmph.toFixed(1)} km/h`,
    //   subtitle: "Real-time average",
    //   icon: Clock,
    //   color: "text-warning",
    // },
    {
      id: "low_crowding",
      title: "Low Crowding",
      value: analytics.crowding_breakdown.low.toString(),
      subtitle: "Buses with low load",
      icon: Users,
      color: "text-success",
    },
    {
      id: "high_crowding",
      title: "High Crowding",
      value: analytics.crowding_breakdown.high.toString(),
      subtitle: "Buses with high load",
      icon: MapPin,
      color: "text-destructive",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => (
        <Card
          key={stat.id}
          className="cursor-pointer hover:shadow-md transition-all border-l-4 border-l-transparent hover:border-l-primary"
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-5 w-5 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {stat.value}
            </div>
            <div className="flex justify-between items-end mt-1">
              <div>
                <p className="text-xs text-muted-foreground">{stat.subtitle}</p>
              </div>
              <span className="text-[10px] text-muted-foreground/60">
                Updated: <FormattedTime />
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatsOverview;
