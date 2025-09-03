import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

// Mock data - replace with actual API calls
const mockUserPolls = [
  {
    id: "1",
    title: "What's your favorite programming language?",
    totalVotes: 156,
    status: "active",
    createdAt: "2024-01-15",
    endsAt: "2024-02-15",
  },
  {
    id: "2",
    title: "Best framework for web development?",
    totalVotes: 89,
    status: "active",
    createdAt: "2024-01-10",
    endsAt: "2024-02-10",
  },
  {
    id: "3",
    title: "Preferred database system",
    totalVotes: 234,
    status: "closed",
    createdAt: "2024-01-05",
    endsAt: "2024-01-25",
  },
];

const mockRecentActivity = [
  {
    id: "1",
    type: "vote",
    pollTitle: "What's your favorite programming language?",
    timestamp: "2 hours ago",
  },
  {
    id: "2",
    type: "create",
    pollTitle: "Best framework for web development?",
    timestamp: "1 day ago",
  },
  {
    id: "3",
    type: "share",
    pollTitle: "Preferred database system",
    timestamp: "3 days ago",
  },
];

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your polls.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-6 mb-8 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-blue-600">12</div>
            <p className="text-sm text-gray-600">Total Polls</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-green-600">8</div>
            <p className="text-sm text-gray-600">Active Polls</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-purple-600">1,247</div>
            <p className="text-sm text-gray-600">Total Votes</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-orange-600">4</div>
            <p className="text-sm text-gray-600">Draft Polls</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* My Polls */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">My Polls</h2>
            <Link href="/polls/create">
              <Button size="sm">Create New</Button>
            </Link>
          </div>
          
          <div className="space-y-4">
            {mockUserPolls.map((poll) => (
              <Card key={poll.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-gray-900 line-clamp-2">
                      <Link href={`/polls/${poll.id}`} className="hover:text-blue-600">
                        {poll.title}
                      </Link>
                    </h3>
                    <Badge variant={poll.status === "active" ? "default" : "secondary"}>
                      {poll.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{poll.totalVotes} votes</span>
                    <span>Ends: {poll.endsAt}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-4 text-center">
            <Link href="/polls">
              <Button variant="outline">View All Polls</Button>
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
          
          <div className="space-y-4">
            {mockRecentActivity.map((activity) => (
              <Card key={activity.id}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">
                        {activity.type === "vote" && "You voted on"}
                        {activity.type === "create" && "You created"}
                        {activity.type === "share" && "You shared"}
                        <span className="font-medium"> {activity.pollTitle}</span>
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex gap-4">
          <Link href="/polls/create">
            <Button>Create New Poll</Button>
          </Link>
          <Link href="/polls">
            <Button variant="outline">Browse Polls</Button>
          </Link>
          <Button variant="outline">View Analytics</Button>
          <Button variant="outline">Export Data</Button>
        </div>
      </div>
    </div>
  );
}
