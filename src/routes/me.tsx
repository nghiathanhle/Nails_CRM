import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const serviceHistory = [
  { id: 1, service: "Manicure", date: "2023-10-26", technician: "Anna", price: "$45.00" },
  { id: 2, service: "Pedicure", date: "2023-10-12", technician: "Anna", price: "$65.00" },
]

const upcomingAppointments = [
    { id: 1, service: "Manicure & Pedicure", date: "2023-11-15", time: "2:00 PM", technician: "Anna" }
]

export default function MePage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <Avatar className="h-20 w-20">
          <AvatarImage src="https://github.com/shadcn.png" alt="Customer Name" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold">Customer Name</h1>
          <p className="text-muted-foreground">customer@example.com</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>My Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p><strong>Phone:</strong> 123-456-7890</p>
            <p><strong>Rewards Points:</strong> 150</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingAppointments.length > 0 ? (
                 <Table>
                 <TableHeader>
                   <TableRow>
                     <TableHead>Service</TableHead>
                     <TableHead>Date</TableHead>
                     <TableHead>Time</TableHead>
                     <TableHead>Technician</TableHead>
                   </TableRow>
                 </TableHeader>
                 <TableBody>
                   {upcomingAppointments.map((apt) => (
                     <TableRow key={apt.id}>
                       <TableCell>{apt.service}</TableCell>
                       <TableCell>{apt.date}</TableCell>
                       <TableCell>{apt.time}</TableCell>
                       <TableCell>{apt.technician}</TableCell>
                     </TableRow>
                   ))}
                 </TableBody>
               </Table>
            ) : (
                <p>No upcoming appointments.</p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Service History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Technician</TableHead>
                <TableHead className="text-right">Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {serviceHistory.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.service}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.technician}</TableCell>
                  <TableCell className="text-right">{item.price}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}