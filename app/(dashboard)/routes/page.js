"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Route,
  Clock,
  MapPin,
  Plus,
  Edit,
  TrendingUp,
  Filter,
  RefreshCw,
} from "lucide-react";
import { StopsBuilder } from "@/components/StopsBuilder";
import { getAllRoutes, createRoute as createRouteApi } from "@/lib/api";
import { toast } from "sonner";

export default function RouteManagementPage() {
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [openAdd, setOpenAdd] = useState(false);
  const [statusFilter, setStatusFilter] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [routes, setRoutes] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [newRoute, setNewRoute] = useState({
    name: "",
    startPoint: "",
    endPoint: "",
    distance: "",
    avgDuration: "",
    dailyPassengers: "",
    peakOccupancy: "",
    status: "optimal",
  });
  const [routeStops, setRouteStops] = useState([]);

  const fetchRoutes = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getAllRoutes();
      setRoutes(data.routes || []);
    } catch (err) {
      console.error("Failed to fetch routes:", err);
      toast.error("Failed to load routes");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRoutes();
  }, [fetchRoutes]);

  const routesList = routes.map((route) => ({
    id: route.route_id,
    name: route.name,
    startPoint: route.stops?.[0]?.name || route.start_point || "-",
    endPoint: route.stops?.[route.stops?.length - 1]?.name || route.end_point || "-",
    stops: route.stops?.map((s) => s.name).join(", ") || "-",
    distance: route.distance_km || "-",
    avgDuration: route.avg_duration || "-",
    dailyPassengers: route.daily_passengers || 0,
    peakOccupancy: route.peak_occupancy || 50,
    status:
      (route.peak_occupancy || 50) > 150
        ? "overcrowded"
        : (route.peak_occupancy || 50) > 100
        ? "good"
        : "optimal",
    lastUpdated: new Date().toLocaleDateString(),
  }));

  const filteredRoutes = routesList.filter((r) => {
    if (statusFilter && r.status !== statusFilter) return false;
    return true;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "optimal":
        return "default";
      case "good":
        return "secondary";
      case "overcrowded":
        return "destructive";
      default:
        return "outline";
    }
  };

  const handleAddRoute = async () => {
    setIsSubmitting(true);
    try {
      await createRouteApi({
        name: newRoute.name || `${newRoute.startPoint} - ${newRoute.endPoint}`,
        farePerKm: 2.5,
        stops: routeStops.map((stop, idx) => ({
          name: stop.name,
          lat: stop.lat || 0,
          lng: stop.lng || 0,
          sequence: idx + 1,
        })),
      });
      
      toast.success("Route created successfully");
      setOpenAdd(false);
      setNewRoute({
        name: "",
        startPoint: "",
        endPoint: "",
        distance: "",
        avgDuration: "",
        dailyPassengers: "",
        peakOccupancy: "",
        status: "optimal",
      });
      setRouteStops([]);
      fetchRoutes();
    } catch (error) {
      toast.error("Failed to create route", {
        description: error.message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h1 className="text-2xl font-bold">Route Management</h1>
          <p className="text-muted-foreground">
            Manage bus routes and optimize the network
          </p>
        </div>

        <div className="flex gap-2">
          {/* FILTER DROPDOWN */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
                {statusFilter && (
                  <Badge variant="secondary" className="ml-2 h-5 px-1.5">
                    1
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-48">
              <DropdownMenuLabel>Status Filter</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {["optimal", "good", "overcrowded"].map((s) => (
                <DropdownMenuCheckboxItem
                  key={s}
                  checked={statusFilter === s}
                  onCheckedChange={() =>
                    setStatusFilter(statusFilter === s ? null : s)
                  }
                >
                  {s}
                </DropdownMenuCheckboxItem>
              ))}
              <DropdownMenuSeparator />
              <Button
                variant="ghost"
                size="sm"
                className="w-full"
                onClick={() => setStatusFilter(null)}
              >
                Clear Filter
              </Button>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* ADD ROUTE DIALOG */}
          <Dialog open={openAdd} onOpenChange={setOpenAdd}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Route
              </Button>
            </DialogTrigger>

            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Bus Route</DialogTitle>
              </DialogHeader>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="col-span-2">
                  <label className="text-sm font-medium">Route Name *</label>
                  <Input
                    placeholder="e.g., Jalandhar → Amritsar Express"
                    value={newRoute.name}
                    onChange={(e) =>
                      setNewRoute({ ...newRoute, name: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Start Point *</label>
                  <Input
                    placeholder="e.g., Jalandhar"
                    value={newRoute.startPoint}
                    onChange={(e) =>
                      setNewRoute({ ...newRoute, startPoint: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">End Point *</label>
                  <Input
                    placeholder="e.g., Amritsar"
                    value={newRoute.endPoint}
                    onChange={(e) =>
                      setNewRoute({ ...newRoute, endPoint: e.target.value })
                    }
                  />
                </div>

                <div className="col-span-2">
                  <label className="text-sm font-medium">Route Stops *</label>
                  <StopsBuilder stops={routeStops} onChange={setRouteStops} />
                </div>

                <div>
                  <label className="text-sm font-medium">Distance (km) *</label>
                  <Input
                    type="number"
                    placeholder="e.g., 74"
                    value={newRoute.distance}
                    onChange={(e) =>
                      setNewRoute({ ...newRoute, distance: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Avg Duration *</label>
                  <Input
                    placeholder="e.g., 1h 45m"
                    value={newRoute.avgDuration}
                    onChange={(e) =>
                      setNewRoute({ ...newRoute, avgDuration: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">
                    Daily Passengers *
                  </label>
                  <Input
                    type="number"
                    placeholder="e.g., 2400"
                    value={newRoute.dailyPassengers}
                    onChange={(e) =>
                      setNewRoute({
                        ...newRoute,
                        dailyPassengers: e.target.value,
                      })
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">
                    Peak Occupancy (%) *
                  </label>
                  <Input
                    type="number"
                    placeholder="e.g., 145"
                    value={newRoute.peakOccupancy}
                    onChange={(e) =>
                      setNewRoute({ ...newRoute, peakOccupancy: e.target.value })
                    }
                  />
                </div>

                <div className="col-span-2">
                  <label className="text-sm font-medium">Status</label>
                  <Select
                    value={newRoute.status}
                    onValueChange={(v) =>
                      setNewRoute({ ...newRoute, status: v })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="optimal">Optimal</SelectItem>
                      <SelectItem value="good">Good</SelectItem>
                      <SelectItem value="overcrowded">Overcrowded</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <DialogFooter className="mt-4">
                <Button variant="outline" onClick={() => setOpenAdd(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddRoute}>Save Route</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* TABS */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="schedules">Schedules</TabsTrigger>
          <TabsTrigger value="optimization">Optimization</TabsTrigger>
        </TabsList>

        {/* OVERVIEW TAB */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* ROUTE LIST */}
            <div className="lg:col-span-2 space-y-4">
              {filteredRoutes.length === 0 ? (
                <Card>
                  <CardContent className="pt-6 text-center py-12">
                    <Route className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold text-lg">No Routes Found</h3>
                    <p className="text-muted-foreground text-sm mt-2">
                      {routesList.length === 0
                        ? "Start by adding your first route"
                        : "No routes match your filters"}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filteredRoutes.map((route) => (
                  <Card
                    key={route.id}
                    className={`cursor-pointer transition-all ${
                      selectedRoute === route.id
                        ? "border-primary shadow-md"
                        : "hover:shadow-sm"
                    }`}
                    onClick={() =>
                      setSelectedRoute(
                        selectedRoute === route.id ? null : route.id
                      )
                    }
                  >
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{route.name}</CardTitle>
                          <div className="text-sm text-muted-foreground mt-2 space-x-4">
                            <span className="flex items-center space-x-1">
                              <MapPin className="w-4 h-4" />
                              <span>
                                {route.startPoint} → {route.endPoint}
                              </span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Route className="w-4 h-4" />
                              <span>{route.distance} km</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{route.avgDuration}</span>
                            </span>
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            Stops: {route.stops}
                          </div>
                        </div>
                        <Badge variant={getStatusColor(route.status)}>
                          {route.status}
                        </Badge>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <div className="text-sm text-muted-foreground">
                            Daily Passengers
                          </div>
                          <div className="text-lg font-semibold">
                            {route.dailyPassengers}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">
                            Peak Occupancy
                          </div>
                          <div className="text-lg font-semibold">
                            {route.peakOccupancy}%
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">
                            Last Updated
                          </div>
                          <div className="text-lg font-medium">
                            {route.lastUpdated}
                          </div>
                        </div>
                      </div>

                      {selectedRoute === route.id && (
                        <div className="mt-4 flex gap-2">
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4 mr-1" />
                            Edit Route
                          </Button>
                          <Button variant="outline" size="sm">
                            <TrendingUp className="w-4 h-4 mr-1" />
                            View Analytics
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </div>

            {/* QUICK STATS */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Route Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Routes</span>
                    <span className="font-semibold">{filteredRoutes.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Total Daily Passengers
                    </span>
                    <span className="font-semibold">
                      {filteredRoutes.reduce(
                        (sum, r) => sum + r.dailyPassengers,
                        0
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Average Peak Occupancy
                    </span>
                    <span className="font-semibold">
                      {filteredRoutes.length > 0
                        ? Math.round(
                            filteredRoutes.reduce(
                              (sum, r) => sum + r.peakOccupancy,
                              0
                            ) / filteredRoutes.length
                          )
                        : 0}
                      %
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* SCHEDULE TAB */}
        <TabsContent value="schedules">
          <Card>
            <CardHeader>
              <CardTitle>Hourly Schedule Overview</CardTitle>
            </CardHeader>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <h3 className="font-semibold text-lg mb-2">
                  No Schedule Data Available
                </h3>
                <p className="text-sm">
                  Schedule information will be displayed here once available
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* OPTIMIZATION TAB */}
        <TabsContent value="optimization">
          <Card>
            <CardHeader>
              <CardTitle>Route Optimization Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <h3 className="font-semibold text-lg mb-2">
                  No Optimization Data Available
                </h3>
                <p className="text-sm">
                  AI-powered optimization recommendations will appear here once
                  enough data is collected
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
