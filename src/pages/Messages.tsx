import { useState } from "react";
import { Send, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";

const MOCK_CONVERSATIONS = [
  { id: "1", name: "Kelly Wu", initials: "KW", listing: "Bushes", preview: "Hi! I'm interested in your listing: Bushes", time: "8 months ago", unread: false },
  { id: "2", name: "Kelly Wu", initials: "KW", listing: "Bushes", preview: "Hi! I'm interested in your listing: Bushes", time: "8 months ago", unread: false },
  { id: "3", name: "Kelly Wu", initials: "KW", listing: "DJ Kelton's Listing", preview: "Hi! I'm interested in your listing: DJ Kelton's Listing", time: "9 months ago", unread: false },
  { id: "4", name: "Kelly Wu", initials: "KW", listing: "Test 2", preview: "Hi! I'm interested in your listing: Test 2", time: "9 months ago", unread: false },
  { id: "5", name: "Kelly Wu", initials: "KW", listing: "Test 2", preview: "Hi! I'm interested in your listing: Test 2", time: "9 months ago", unread: false },
];

const MOCK_MESSAGES = [
  { id: "1", text: "Hi! I'm interested in your listing: Bushes", sender: "them", time: "8 months ago" },
];

const MOCK_PURCHASE_REQUEST = {
  status: "Pending",
  quantity: 1,
  total: 0,
  item: "Bushes",
};

export default function Messages() {
  const [activeId, setActiveId] = useState("1");
  const [message, setMessage] = useState("");
  const active = MOCK_CONVERSATIONS.find((c) => c.id === activeId);

  return (
    <div className="flex h-screen flex-col">
      <Navbar user={{ initials: "KW", name: "Kelly Wu" }} unreadMessages={4} unreadNotifications={3} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-80 shrink-0 border-r bg-white">
          <div className="border-b px-4 py-3">
            <h2 className="font-semibold">Messages</h2>
          </div>
          <ScrollArea className="h-full">
            {MOCK_CONVERSATIONS.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setActiveId(conv.id)}
                className={cn(
                  "flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-muted/50",
                  activeId === conv.id && "bg-muted"
                )}
              >
                <Avatar className="h-9 w-9 shrink-0">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                    {conv.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{conv.name}</p>
                  <p className="text-xs text-muted-foreground">{conv.listing}</p>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">{conv.preview}</p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">{conv.time}</p>
                </div>
              </button>
            ))}
          </ScrollArea>
        </div>

        {/* Conversation pane */}
        <div className="flex flex-1 flex-col">
          {active && (
            <>
              {/* Header */}
              <div className="border-b bg-white px-4 py-3">
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                      {active.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{active.name}</p>
                    <p className="text-xs text-muted-foreground">{active.listing}</p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                {/* Purchase request card */}
                <div className="mb-4 rounded-lg border bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm font-medium">Purchase Request</span>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
                      {MOCK_PURCHASE_REQUEST.status}
                    </Badge>
                  </div>
                  <Separator className="my-3" />
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Quantity:</span>
                      <span>{MOCK_PURCHASE_REQUEST.quantity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Amount:</span>
                      <span>${MOCK_PURCHASE_REQUEST.total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Item:</span>
                      <span>{MOCK_PURCHASE_REQUEST.item}</span>
                    </div>
                  </div>
                </div>

                {MOCK_MESSAGES.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn("mb-3 flex", msg.sender === "me" ? "justify-end" : "justify-start")}
                  >
                    <div
                      className={cn(
                        "max-w-xs rounded-2xl px-4 py-2 text-sm",
                        msg.sender === "me"
                          ? "bg-primary text-white rounded-br-sm"
                          : "bg-muted rounded-bl-sm"
                      )}
                    >
                      <p>{msg.text}</p>
                      <p className={cn("mt-1 text-[10px]", msg.sender === "me" ? "text-white/70" : "text-muted-foreground")}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </ScrollArea>

              {/* Input */}
              <div className="border-t bg-white p-3">
                <form
                  className="flex gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setMessage("");
                  }}
                >
                  <Input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1"
                  />
                  <Button type="submit" size="icon">
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
