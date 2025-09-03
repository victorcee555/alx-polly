import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

// Mock data - replace with actual API calls
const mockPoll = {
  id: "1",
  title: "What's your favorite programming language?",
  description: "A survey to understand developer preferences in 2024. This poll will help us understand which programming languages are most popular among developers and why they prefer them.",
  category: "Technology",
  totalVotes: 156,
  createdAt: "2024-01-15",
  endsAt: "2024-02-15",
  isActive: true,
  options: [
    { id: "1", text: "JavaScript", votes: 45, percentage: 28.8 },
    { id: "2", text: "Python", votes: 38, percentage: 24.4 },
    { id: "3", text: "TypeScript", votes: 32, percentage: 20.5 },
    { id: "4", text: "Java", votes: 25, percentage: 16.0 },
    { id: "5", text: "C++", votes: 16, percentage: 10.3 },
  ],
  author: "John Doe",
  allowMultipleVotes: false,
  showResultsBeforeVoting: true,
};

export default function PollDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <Link href="/polls">
            <Button variant="outline" size="sm">
              ← Back to Polls
            </Button>
          </Link>
          <Badge variant={mockPoll.isActive ? "default" : "secondary"}>
            {mockPoll.isActive ? "Active" : "Closed"}
          </Badge>
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{mockPoll.title}</h1>
        <p className="text-gray-600 text-lg mb-4">{mockPoll.description}</p>
        
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          <span>Category: {mockPoll.category}</span>
          <span>•</span>
          <span>Created by: {mockPoll.author}</span>
          <span>•</span>
          <span>Total votes: {mockPoll.totalVotes}</span>
          <span>•</span>
          <span>Ends: {mockPoll.endsAt}</span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Poll Options and Voting */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Vote</CardTitle>
              <CardDescription>
                Select your preferred option{!mockPoll.allowMultipleVotes && " (single choice)"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockPoll.options.map((option) => (
                <div key={option.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type={mockPoll.allowMultipleVotes ? "checkbox" : "radio"}
                        name="poll-vote"
                        value={option.id}
                        className="rounded"
                      />
                      <span className="font-medium">{option.text}</span>
                    </label>
                    <span className="text-sm text-gray-600">
                      {option.votes} votes ({option.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${option.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
              
              <div className="pt-4">
                <Button className="w-full">Submit Vote</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Poll Statistics */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Votes</span>
                <span className="font-semibold">{mockPoll.totalVotes}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Options</span>
                <span className="font-semibold">{mockPoll.options.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Days Left</span>
                <span className="font-semibold">15</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Poll Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Multiple votes</span>
                <span className={mockPoll.allowMultipleVotes ? "text-green-600" : "text-red-600"}>
                  {mockPoll.allowMultipleVotes ? "Allowed" : "Not allowed"}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Show results</span>
                <span className={mockPoll.showResultsBeforeVoting ? "text-green-600" : "text-red-600"}>
                  {mockPoll.showResultsBeforeVoting ? "Before voting" : "After voting"}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full">
                Share Poll
              </Button>
              <Button variant="outline" className="w-full">
                Export Results
              </Button>
              <Button variant="outline" className="w-full">
                Report Issue
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
