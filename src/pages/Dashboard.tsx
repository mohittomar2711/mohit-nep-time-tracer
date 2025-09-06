import { StatsCard } from "@/components/dashboard/StatsCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  BookOpen,
  Calendar,
  MapPin,
  Clock,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Plus
} from "lucide-react";

export default function Dashboard() {
  const statsData = [
    {
      title: "Active Courses",
      value: "147",
      description: "Across all programs",
      icon: BookOpen,
      trend: { value: 12, isPositive: true }
    },
    {
      title: "Faculty Members",
      value: "89",
      description: "Teaching this semester",
      icon: Users,
      trend: { value: 5, isPositive: true }
    },
    {
      title: "Students Enrolled",
      value: "2,847",
      description: "Total active enrollment",
      icon: Users,
      trend: { value: 8, isPositive: true }
    },
    {
      title: "Rooms & Labs",
      value: "45",
      description: "Available resources",
      icon: MapPin,
      trend: { value: 2, isPositive: true }
    }
  ];

  const recentActivities = [
    {
      action: "Timetable generated",
      department: "Computer Science",
      time: "2 minutes ago",
      status: "success"
    },
    {
      action: "Schedule conflict detected",
      department: "Mathematics",
      time: "15 minutes ago",
      status: "warning"
    },
    {
      action: "Faculty availability updated",
      department: "Physics",
      time: "1 hour ago",
      status: "info"
    },
    {
      action: "New course added",
      department: "English Literature",
      time: "3 hours ago",
      status: "success"
    }
  ];

  const upcomingTasks = [
    {
      task: "Generate timetables for Spring 2024",
      deadline: "Jan 15, 2024",
      priority: "high"
    },
    {
      task: "Review faculty workload distribution",
      deadline: "Jan 20, 2024",
      priority: "medium"
    },
    {
      task: "Update room capacity data",
      deadline: "Jan 25, 2024",
      priority: "low"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your academic scheduling system
          </p>
        </div>
        <div className="flex gap-3">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Quick Schedule
          </Button>
          <Button variant="outline">
            <Clock className="h-4 w-4 mr-2" />
            Generate Timetable
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Recent Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${
                      activity.status === 'success' ? 'bg-success' :
                      activity.status === 'warning' ? 'bg-warning' :
                      'bg-primary'
                    }`} />
                    <div>
                      <p className="font-medium text-foreground">{activity.action}</p>
                      <p className="text-sm text-muted-foreground">{activity.department}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                    <Badge variant={
                      activity.status === 'success' ? 'default' :
                      activity.status === 'warning' ? 'destructive' :
                      'secondary'
                    }>
                      {activity.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Upcoming Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingTasks.map((task, index) => (
                <div key={index} className="p-3 rounded-lg border border-border">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-sm text-foreground">{task.task}</h4>
                    <Badge variant={
                      task.priority === 'high' ? 'destructive' :
                      task.priority === 'medium' ? 'secondary' :
                      'outline'
                    }>
                      {task.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{task.deadline}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            System Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-success/10 border border-success/20">
              <CheckCircle className="h-5 w-5 text-success" />
              <div>
                <p className="font-medium text-success">Schedule Generation</p>
                <p className="text-sm text-success/80">Operational</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-warning/10 border border-warning/20">
              <AlertTriangle className="h-5 w-5 text-warning" />
              <div>
                <p className="font-medium text-warning">Conflict Detection</p>
                <p className="text-sm text-warning/80">2 Issues Found</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-primary/10 border border-primary/20">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="font-medium text-primary">Next Generation</p>
                <p className="text-sm text-primary/80">Scheduled for 10:00 AM</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}