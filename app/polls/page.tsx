import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

// Mock data - replace with actual API calls
const mockPolls = [
  {
    id: "1",
    title: "What's your favorite programming language?",
    description: "A survey to understand developer preferences in 2024",
    totalVotes: 156,
    createdAt: "2024-01-15",
    endsAt: "2024-02-15",
  },
  {
    id: "2",
    title: "Best framework for web development?",
    description: "Vote for your preferred web development framework",
    totalVotes: 89,
    createdAt: "2024-01-10",
    endsAt: "2024-02-10",
  },
  {
    id: "3",
    title: "Preferred database system",
    description: "Which database system do you use most often?",
    totalVotes: 234,
    createdAt: "2024-01-05",
    endsAt: "2024-02-05",
  },
];

export default function PollsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Active Polls</h1>
          <p className="text-gray-600 mt-2">Discover and participate in community polls</p>
        </div>
        <Link href="/polls/create">
          <Button>Create New Poll</Button>
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockPolls.map((poll) => (
          <Card key={poll.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-xl">{poll.title}</CardTitle>
              <CardDescription>{poll.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Total votes: {poll.totalVotes}</span>
                <span>Ends: {poll.endsAt}</span>
              </div>
              <div className="flex gap-2">
                <Link href={`/polls/${poll.id}`} className="flex-1">
                  <Button variant="outline" className="w-full">View Poll</Button>
                </Link>
                <Link href={`/polls/${poll.id}/vote`} className="flex-1">
                  <Button className="w-full">Vote</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {mockPolls.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">No polls available</h3>
          <p className="text-gray-600 mb-4">Be the first to create a poll!</p>
          <Link href="/polls/create">
            <Button>Create Your First Poll</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
