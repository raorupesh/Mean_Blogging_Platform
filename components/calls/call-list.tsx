import { formatDistanceToNow } from "date-fns"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { CallService } from "@/services/CallService"
import { PhoneIncoming, PhoneOutgoing, Check, X } from "lucide-react"

export async function CallList({ currentUserId }: { currentUserId: number }) {
  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
  await sleep(2000);
  
  const calls = await CallService.getAllCallRequestsForUser(currentUserId);

  if (calls.length === 0) {
    return <div className="text-center py-8">No call requests found.</div>
  }

  return (
    <div className="space-y-4">
      {calls.map((call) => {
        const isIncoming = call.authorId === currentUserId
        const isOutgoing = call.requesterId === currentUserId
        const otherPersonName = isIncoming ? call.requester.name : call.author.name
        const isPending = call.status === "pending"
        const canRespond = isIncoming && isPending // Only the author can respond to pending requests
        
        return (
          <Card key={call.id}>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                <span className="flex items-center gap-2">
                  {isIncoming ? (
                    <PhoneIncoming className="h-4 w-4 text-green-600" />
                  ) : (
                    <PhoneOutgoing className="h-4 w-4 text-blue-600" />
                  )}
                  Call {isIncoming ? 'from' : 'with'} {otherPersonName}
                </span>
                <span
                  className={`text-sm px-2 py-1 rounded ${call.status === "pending"
                      ? "bg-yellow-100 text-yellow-800"
                      : call.status === "confirmed"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                >
                  {call.status ? call.status.charAt(0).toUpperCase() + call.status.slice(1) : "Unknown"}
                </span>
              </CardTitle>
              <CardDescription>
                Requested {call.createdAt ? (() => {
                  try {
                    const date = new Date(call.createdAt);
                    return isNaN(date.getTime()) ? "Unknown time" : formatDistanceToNow(date, { addSuffix: true });
                  } catch {
                    return "Unknown time";
                  }
                })() : "Unknown time"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium">Date</p>
                    <p>{(() => {
                      try {
                        const date = new Date(call.scheduledDate);
                        return isNaN(date.getTime()) ? "Invalid date" : date.toLocaleDateString();
                      } catch {
                        return "Invalid date";
                      }
                    })()}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Time</p>
                    <p>{(() => {
                      try {
                        // Handle time string in HH:MM:SS or HH:MM format
                        const timeStr = call.scheduledTime;
                        if (!timeStr) return "Invalid time";
                        
                        // Create a date object with today's date and the scheduled time
                        const today = new Date();
                        const [hours, minutes] = timeStr.split(':').map(Number);
                        
                        if (isNaN(hours) || isNaN(minutes)) return "Invalid time";
                        
                        const timeDate = new Date(today.getFullYear(), today.getMonth(), today.getDate(), hours, minutes);
                        return timeDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                      } catch {
                        return "Invalid time";
                      }
                    })()}</p>
                  </div>
                </div>

                {call.message && (
                  <div className="mt-4">
                    <p className="text-sm font-medium">Message</p>
                    <p className="text-muted-foreground">{call.message}</p>
                  </div>
                )}

                {canRespond && (
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <p className="text-sm font-medium mb-3 text-gray-700">Respond to this call request:</p>
                    <div className="flex gap-3">
                      <Link href={`/calls/${call.id}/confirmed`} className="flex-1">
                        <Button variant="default" size="sm" className="w-full bg-green-600 hover:bg-green-700 text-white border-green-600">
                          <Check className="h-4 w-4" />
                          Accept Call
                        </Button>
                      </Link>
                      <Link href={`/calls/${call.id}/declined`} className="flex-1">
                        <Button variant="neutral" size="sm" className="w-full bg-red-50 hover:bg-red-100 text-red-700 border-red-300">
                          <X className="h-4 w-4" />
                          Decline Call
                        </Button>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}


export function CallListSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((_, index) => (
        <Card key={index}>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-4 rounded-full" />
                <Skeleton className="h-6 w-[150px]" />
              </div>
              <Skeleton className="h-6 w-[80px] rounded" />
            </div>
            <Skeleton className="h-4 w-[200px] mt-2" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Skeleton className="h-4 w-[100px]" />
                <Skeleton className="h-4 w-[100px]" />
              </div>
              <Skeleton className="h-4 w-full mt-4" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
