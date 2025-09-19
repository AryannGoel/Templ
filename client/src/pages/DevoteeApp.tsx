import { Switch, Route } from "wouter";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import DevoteeHome from "@/pages/DevoteeHome";
import BookingSlots from "@/components/BookingSlots";
import QRTicket from "@/components/QRTicket";
import NotFound from "@/pages/not-found";
import { Home, Calendar, Ticket, User } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";

// Mock data - todo: remove mock functionality
const mockSlots = [
  {
    id: "1",
    date: "2025-01-20",
    time: "06:00",
    capacity: 100,
    currentBookings: 95,
    isAvailable: true
  },
  {
    id: "2", 
    date: "2025-01-20",
    time: "08:00",
    capacity: 120,
    currentBookings: 120,
    isAvailable: false
  },
  {
    id: "3",
    date: "2025-01-20", 
    time: "10:00",
    capacity: 80,
    currentBookings: 45,
    isAvailable: true
  }
];

const mockTicket = {
  bookingId: "TMP-2025-001432",
  devoteeName: "Rajesh Kumar",
  phoneNumber: "+91 98765 43210",
  templeName: "Shri Ram Mandir",
  date: "January 20, 2025",
  time: "08:00 AM",
  qrCodeData: "TMP-2025-001432-VERIFIED",
  status: "active" as const,
  tokenNumber: 247
};

function DevoteeRouter() {
  const [selectedDate, setSelectedDate] = useState("2025-01-20");
  
  return (
    <Switch>
      <Route path="/" component={DevoteeHome} />
      <Route path="/book">
        <div className="space-y-6" data-testid="page-book">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Book E-Token</h1>
            <p className="text-muted-foreground">
              Choose your preferred time slot for temple visit
            </p>
          </div>
          <BookingSlots
            slots={mockSlots}
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
            onBookSlot={(slotId, bookingData) => console.log('Book slot:', slotId, bookingData)}
          />
        </div>
      </Route>
      <Route path="/tickets">
        <div className="space-y-6" data-testid="page-tickets">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">My E-Tokens</h1>
            <p className="text-muted-foreground">
              View your booked temple visit tickets
            </p>
          </div>
          <QRTicket
            ticket={mockTicket}
            onDownload={() => console.log('Download ticket')}
            onShare={() => console.log('Share ticket')}
          />
        </div>
      </Route>
      <Route path="/profile">
        <div className="space-y-6" data-testid="page-profile">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
            <p className="text-muted-foreground">
              Manage your account and preferences
            </p>
          </div>
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold mb-2">Profile Management</h3>
            <p className="text-muted-foreground">Coming soon - Update your personal information and notification preferences.</p>
          </div>
        </div>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function BottomNavigation() {
  const [location] = useLocation();
  
  const navigationItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/book", label: "Book", icon: Calendar },
    { path: "/tickets", label: "Tickets", icon: Ticket },
    { path: "/profile", label: "Profile", icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t" data-testid="bottom-navigation">
      <div className="grid grid-cols-4 gap-1 p-2">
        {navigationItems.map((item) => (
          <Link key={item.path} href={item.path}>
            <Button
              variant={location === item.path ? "default" : "ghost"}
              className="flex flex-col h-auto py-2 px-1"
              data-testid={`nav-${item.label.toLowerCase()}`}
            >
              <item.icon className="h-5 w-5 mb-1" />
              <span className="text-xs">{item.label}</span>
            </Button>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function DevoteeApp() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold">Smart Temple</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20 p-4" data-testid="devotee-app-main">
        <DevoteeRouter />
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
}