import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Search } from "lucide-react"

const contacts = [
  { id: 1, name: "Jane Doe", lastMessage: "See you tomorrow!", avatar: "https://github.com/shadcn.png" },
  { id: 2, name: "John Smith", lastMessage: "Thank you!", avatar: "" },
]

const messages = [
    { id: 1, sender: "Jane Doe", text: "Hey, how are you?", timestamp: "10:00 AM" },
    { id: 2, sender: "Me", text: "I'm good, thanks! How about you?", timestamp: "10:01 AM" },
]

export default function ChatPage() {
  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <aside className="w-1/4 border-r flex flex-col">
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search contacts..." className="pl-8" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {contacts.map((contact) => (
            <div key={contact.id} className="flex items-center p-4 border-b cursor-pointer hover:bg-accent">
              <Avatar className="h-10 w-10">
                <AvatarImage src={contact.avatar} alt={contact.name} />
                <AvatarFallback>{contact.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="ml-4">
                <p className="font-semibold">{contact.name}</p>
                <p className="text-sm text-muted-foreground">{contact.lastMessage}</p>
              </div>
            </div>
          ))}
        </div>
      </aside>
      <main className="w-3/4 flex flex-col">
        <header className="p-4 border-b flex items-center">
            <Avatar className="h-10 w-10">
                <AvatarImage src="https://github.com/shadcn.png" alt="Jane Doe" />
                <AvatarFallback>J</AvatarFallback>
            </Avatar>
            <h2 className="text-xl font-bold ml-4">Jane Doe</h2>
        </header>
        <div className="flex-1 p-4 overflow-y-auto">
            {messages.map((message) => (
                 <div key={message.id} className={`flex ${message.sender === 'Me' ? 'justify-end' : ''} mb-4`}>
                    <div className={`rounded-lg p-3 ${message.sender === 'Me' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                        <p>{message.text}</p>
                        <p className="text-xs text-right mt-1">{message.timestamp}</p>
                    </div>
                 </div>
            ))}
        </div>
        <div className="p-4 border-t">
          <div className="relative">
            <Textarea placeholder="Type your message..." className="pr-16" />
            <Button className="absolute right-2.5 top-1/2 -translate-y-1/2">Send</Button>
          </div>
        </div>
      </main>
    </div>
  )
}