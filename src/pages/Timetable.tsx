import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Calendar,
  Clock,
  Users,
  MapPin,
  Filter,
  Download,
  Plus,
  Eye
} from "lucide-react";

type ScheduleItem = {
  course: string;
  faculty: string;
  room: string;
  type: "theory" | "practical";
  students: number;
};

type DaySchedule = {
  [timeSlot: string]: ScheduleItem;
};

type WeekSchedule = {
  [day: string]: DaySchedule;
};

const timeSlots = [
  "08:00 - 09:00",
  "09:00 - 10:00", 
  "10:00 - 11:00",
  "11:00 - 12:00",
  "12:00 - 13:00",
  "13:00 - 14:00",
  "14:00 - 15:00",
  "15:00 - 16:00",
  "16:00 - 17:00"
];

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const sampleSchedule: WeekSchedule = {
  "Monday": {
    "08:00 - 09:00": { 
      course: "CS101 - Data Structures", 
      faculty: "Dr. Smith", 
      room: "A-301", 
      type: "theory",
      students: 45 
    },
    "09:00 - 10:00": { 
      course: "MATH201 - Calculus II", 
      faculty: "Prof. Johnson", 
      room: "B-205", 
      type: "theory",
      students: 38 
    },
    "14:00 - 15:00": { 
      course: "CS102 - Programming Lab", 
      faculty: "Dr. Smith", 
      room: "Lab-1", 
      type: "practical",
      students: 22 
    }
  },
  "Tuesday": {
    "10:00 - 11:00": { 
      course: "ENG101 - Communication Skills", 
      faculty: "Ms. Davis", 
      room: "C-101", 
      type: "theory",
      students: 50 
    },
    "15:00 - 16:00": { 
      course: "PHY201 - Physics Lab", 
      faculty: "Dr. Wilson", 
      room: "Lab-2", 
      type: "practical",
      students: 28 
    }
  },
  "Wednesday": {
    "08:00 - 09:00": { 
      course: "CS201 - Algorithms", 
      faculty: "Dr. Brown", 
      room: "A-402", 
      type: "theory",
      students: 42 
    },
    "11:00 - 12:00": { 
      course: "MATH301 - Statistics", 
      faculty: "Prof. Taylor", 
      room: "B-301", 
      type: "theory",
      students: 35 
    }
  }
};

export default function Timetable() {
  const [selectedDepartment, setSelectedDepartment] = useState<string>("all");
  const [selectedSemester, setSelectedSemester] = useState<string>("current");
  const [viewMode, setViewMode] = useState<"week" | "day">("week");

  const getCellContent = (day: string, time: string): ScheduleItem | null => {
    const schedule = sampleSchedule[day];
    return schedule?.[time] || null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Timetable Management</h1>
          <p className="text-muted-foreground">
            View and manage academic schedules across departments
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Schedule
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Department
              </label>
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="cse">Computer Science</SelectItem>
                  <SelectItem value="ece">Electronics</SelectItem>
                  <SelectItem value="math">Mathematics</SelectItem>
                  <SelectItem value="physics">Physics</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Semester
              </label>
              <Select value={selectedSemester} onValueChange={setSelectedSemester}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="current">Current Semester</SelectItem>
                  <SelectItem value="spring2024">Spring 2024</SelectItem>
                  <SelectItem value="fall2023">Fall 2023</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                View Mode
              </label>
              <Select value={viewMode} onValueChange={(value: "week" | "day") => setViewMode(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">Weekly View</SelectItem>
                  <SelectItem value="day">Daily View</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button variant="outline" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timetable Grid */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Weekly Schedule
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Header Row */}
              <div className="grid grid-cols-8 gap-2 mb-4">
                <div className="p-3 font-semibold text-center bg-muted rounded-lg">
                  Time
                </div>
                {days.map(day => (
                  <div key={day} className="p-3 font-semibold text-center bg-primary text-primary-foreground rounded-lg">
                    {day}
                  </div>
                ))}
              </div>

              {/* Time Slots */}
              <div className="space-y-2">
                {timeSlots.map(time => (
                  <div key={time} className="grid grid-cols-8 gap-2">
                    {/* Time Column */}
                    <div className="p-3 text-sm font-medium text-center bg-muted rounded-lg flex items-center justify-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {time}
                    </div>
                    
                    {/* Day Columns */}
                    {days.map(day => {
                      const content = getCellContent(day, time);
                      return (
                        <div 
                          key={`${day}-${time}`} 
                          className={`p-2 rounded-lg border border-border min-h-[80px] ${
                            content 
                              ? content.type === 'theory' 
                                ? 'bg-primary/10 border-primary/30' 
                                : 'bg-success/10 border-success/30'
                              : 'bg-card hover:bg-accent/50 cursor-pointer'
                          }`}
                        >
                          {content ? (
                            <div className="space-y-1">
                              <h4 className="font-semibold text-xs text-foreground leading-tight">
                                {content.course}
                              </h4>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Users className="h-3 w-3" />
                                <span>{content.faculty}</span>
                              </div>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <MapPin className="h-3 w-3" />
                                <span>{content.room}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <Badge variant={content.type === 'theory' ? 'default' : 'secondary'}>
                                  {content.type}
                                </Badge>
                                <span className="text-xs text-muted-foreground">
                                  {content.students}
                                </span>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center justify-center h-full text-muted-foreground">
                              <Plus className="h-4 w-4" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Schedule Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Classes</p>
                <p className="text-2xl font-bold">127</p>
              </div>
              <Calendar className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Conflicts</p>
                <p className="text-2xl font-bold text-warning">3</p>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Utilization</p>
                <p className="text-2xl font-bold text-success">87%</p>
              </div>
              <Users className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Free Slots</p>
                <p className="text-2xl font-bold">23</p>
              </div>
              <MapPin className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}