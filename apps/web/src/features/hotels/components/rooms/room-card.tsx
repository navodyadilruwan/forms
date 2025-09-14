"use client";

import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@repo/ui/components/card";
import { Eye, MapPin, Settings, Users, Wrench } from "lucide-react";
import { type RoomWithRelations } from "../../schemas/rooms.schema";

type Props = {
  room: RoomWithRelations;
  onEdit?: () => void;
  onViewBookings?: () => void;
};

export function RoomCard({ room, onEdit, onViewBookings }: Props) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "default";
      case "occupied":
        return "destructive";
      case "maintenance":
        return "secondary";
      case "out_of_order":
        return "destructive";
      case "dirty":
        return "secondary";
      default:
        return "outline";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "maintenance":
      case "out_of_order":
        return <Wrench className="h-3 w-3" />;
      default:
        return null;
    }
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              Room {room.roomNumber}
            </CardTitle>
            {room.roomType && (
              <CardDescription className="mt-1">
                {room.roomType.name}
              </CardDescription>
            )}
          </div>
          <Badge
            variant={getStatusColor(room.status || "available")}
            className="flex items-center gap-1"
          >
            {getStatusIcon(room.status || "available")}
            <span className="capitalize">{room.status?.replace("_", " ")}</span>
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          {room.floorNumber && (
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">Floor:</span>
              <span>{room.floorNumber}</span>
            </div>
          )}
          {room.isAccessible && (
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                Accessible
              </Badge>
            </div>
          )}
        </div>

        {room.roomType && (
          <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>Up to {room.roomType.maxOccupancy} guests</span>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onEdit}
            className="flex-1"
          >
            <Settings className="h-4 w-4 mr-2" />
            Edit Room
          </Button>
          <Button size="sm" onClick={onViewBookings} className="flex-1">
            <Eye className="h-4 w-4 mr-2" />
            View Bookings
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
