import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Car, User, CreditCard, Lock, Mail, Home, Navigation, CheckCircle, DollarSign, Clock, Settings, Phone, Bell, Moon, Sun } from "lucide-react"

export default function UberAppMockup() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-start p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">🚗 Uber-Style App Mockup</h1>

      {/* Login / Signup Screen */}
      <Card className="w-full max-w-sm shadow-xl">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-xl font-semibold text-gray-700 text-center">Welcome Back</h2>
          <div className="space-y-3">
            <div className="flex items-center bg-white rounded-xl shadow-sm p-3">
              <Mail className="text-blue-500 mr-2" />
              <input placeholder="Email" className="flex-1 outline-none" />
            </div>
            <div className="flex items-center bg-white rounded-xl shadow-sm p-3">
              <Lock className="text-blue-500 mr-2" />
              <input placeholder="Password" type="password" className="flex-1 outline-none" />
            </div>
            <Button className="w-full bg-blue-600 text-white">Login</Button>
            <p className="text-center text-gray-500 text-sm">Don't have an account? <span className="text-blue-600 cursor-pointer">Sign up</span></p>
          </div>
        </CardContent>
      </Card>

      {/* Passenger Home Screen */}
      <Card className="w-full max-w-sm shadow-xl">
        <CardContent className="p-4 space-y-4">
          <h2 className="text-xl font-semibold text-gray-700">Passenger Home</h2>
          <div className="flex flex-col space-y-3">
            <div className="flex items-center bg-white rounded-xl shadow-sm p-3">
              <MapPin className="text-blue-500 mr-2" />
              <input placeholder="Enter pickup location" className="flex-1 outline-none" />
            </div>
            <div className="flex items-center bg-white rounded-xl shadow-sm p-3">
              <MapPin className="text-green-500 mr-2" />
              <input placeholder="Enter destination" className="flex-1 outline-none" />
            </div>
            <Button className="w-full bg-blue-600 text-white">Find Ride</Button>
          </div>
        </CardContent>
      </Card>

      {/* Ride Confirmation Screen */}
      <Card className="w-full max-w-sm shadow-xl">
        <CardContent className="p-4 space-y-4 text-center">
          <h2 className="text-xl font-semibold text-gray-700">Confirm Your Ride</h2>
          <div className="space-y-2 text-gray-600">
            <p>Pickup: 123 Main Street</p>
            <p>Drop-off: City Mall</p>
            <p>Estimated Fare: $12.50</p>
            <p>ETA: 5 minutes</p>
          </div>
          <Button className="w-full bg-green-600 text-white">Confirm Ride</Button>
        </CardContent>
      </Card>

      {/* Live Map Tracking Screen */}
      <Card className="w-full max-w-sm shadow-xl">
        <CardContent className="p-4 space-y-4">
          <h2 className="text-xl font-semibold text-gray-700">Live Map Tracking</h2>
          <div className="bg-gray-200 h-64 rounded-xl flex items-center justify-center relative">
            <Navigation className="text-blue-500 animate-bounce" size={40} />
            <p className="absolute text-gray-600 mt-28">Driver on the way...</p>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>ETA: 5 min</span>
            <span>Car: Toyota Prius</span>
          </div>
        </CardContent>
      </Card>

      {/* Ride Summary */}
      <Card className="w-full max-w-sm shadow-xl">
        <CardContent className="p-4 space-y-3">
          <h2 className="text-xl font-semibold text-gray-700">Ride Summary</h2>
          <div className="flex items-center justify-between text-gray-700">
            <div className="flex items-center space-x-2">
              <Car className="text-blue-500" />
              <span>Trip: 8 km</span>
            </div>
            <div className="flex items-center space-x-2">
              <CreditCard className="text-green-500" />
              <span>$12.50</span>
            </div>
          </div>
          <Button className="w-full bg-gray-800 text-white">Pay Now</Button>
        </CardContent>
      </Card>

      {/* Payment Success Screen */}
      <Card className="w-full max-w-sm shadow-xl">
        <CardContent className="p-6 text-center space-y-4">
          <CheckCircle className="mx-auto text-green-500" size={48} />
          <h2 className="text-xl font-semibold text-gray-700">Payment Successful!</h2>
          <p className="text-gray-600">Your ride has been completed. Thank you for choosing us.</p>
          <Button className="w-full bg-blue-600 text-white">Book Another Ride</Button>
        </CardContent>
      </Card>

      {/* Driver Dashboard */}
      <Card className="w-full max-w-sm shadow-xl">
        <CardContent className="p-4 space-y-4">
          <h2 className="text-xl font-semibold text-gray-700">Driver Dashboard</h2>
          <div className="bg-white rounded-xl shadow-sm p-4 space-y-2">
            <p className="text-gray-600">New Ride Request:</p>
            <div className="flex justify-between text-gray-800">
              <span>Pickup: Main Street</span>
              <span>Drop: City Mall</span>
            </div>
            <div className="flex justify-between">
              <Button className="bg-green-600 text-white">Accept</Button>
              <Button variant="outline">Decline</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Driver Earnings Screen */}
      <Card className="w-full max-w-sm shadow-xl">
        <CardContent className="p-6 space-y-4 text-center">
          <DollarSign className="mx-auto text-green-500" size={40} />
          <h2 className="text-xl font-semibold text-gray-700">Earnings Summary</h2>
          <p className="text-gray-600">Total Earnings Today: <span className="font-bold text-gray-800">$120.75</span></p>
          <p className="text-gray-600">Total Trips: <span className="font-bold text-gray-800">8</span></p>
          <Button className="w-full bg-blue-600 text-white">View Detailed Report</Button>
        </CardContent>
      </Card>

      {/* Ride History Screen */}
      <Card className="w-full max-w-sm shadow-xl">
        <CardContent className="p-4 space-y-4">
          <h2 className="text-xl font-semibold text-gray-700">Ride History</h2>
          <div className="space-y-3">
            <div className="bg-white rounded-xl shadow-sm p-3 flex justify-between items-center">
              <div>
                <p className="text-gray-700 font-medium">City Mall</p>
                <p className="text-gray-500 text-sm">Completed • $12.50</p>
              </div>
              <Clock className="text-gray-400" size={20} />
            </div>
            <div className="bg-white rounded-xl shadow-sm p-3 flex justify-between items-center">
              <div>
                <p className="text-gray-700 font-medium">Airport</p>
                <p className="text-gray-500 text-sm">Completed • $25.00</p>
              </div>
              <Clock className="text-gray-400" size={20} />
            </div>
            <div className="bg-white rounded-xl shadow-sm p-3 flex justify-between items-center">
              <div>
                <p className="text-gray-700 font-medium">Downtown</p>
                <p className="text-gray-500 text-sm">Completed • $8.75</p>
              </div>
              <Clock className="text-gray-400" size={20} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* User Profile Screen */}
      <Card className="w-full max-w-sm shadow-xl">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-xl font-semibold text-gray-700 text-center">User Profile</h2>
          <div className="bg-white rounded-xl shadow-sm p-4 space-y-3">
            <div className="flex items-center space-x-3">
              <User className="text-blue-500" />
              <span className="text-gray-800 font-medium">Jane Doe</span>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="text-blue-500" />
              <span className="text-gray-600">jane@example.com</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="text-blue-500" />
              <span className="text-gray-600">+1 234 567 890</span>
            </div>
            <div className="flex items-center space-x-3">
              <Settings className="text-blue-500" />
              <span className="text-gray-600">Preferences</span>
            </div>
          </div>
          <Button className="w-full bg-blue-600 text-white">Edit Profile</Button>
        </CardContent>
      </Card>

      {/* Settings Screen */}
      <Card className="w-full max-w-sm shadow-xl">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-xl font-semibold text-gray-700 text-center">Settings</h2>
          <div className="bg-white rounded-xl shadow-sm p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center space-x-2 text-gray-700">
                <Lock className="text-blue-500" />
                <span>Change Password</span>
              </span>
              <Button variant="outline" size="sm">Edit</Button>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center space-x-2 text-gray-700">
                <Bell className="text-blue-500" />
                <span>Notifications</span>
              </span>
              <Button variant="outline" size="sm">Manage</Button>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center space-x-2 text-gray-700">
                <Moon className="text-blue-500" />
                <span>Dark Mode</span>
              </span>
              <Button variant="outline" size="sm">Toggle</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Admin Dashboard */}
      <Card className="w-full max-w-md shadow-xl">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-2xl font-semibold text-gray-700">Admin Dashboard</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
              <User className="mx-auto text-blue-500" />
              <p className="text-gray-700 mt-2">Manage Users</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
              <Car className="mx-auto text-green-500" />
              <p className="text-gray-700 mt-2">Manage Rides</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
              <CreditCard className="mx-auto text-yellow-500" />
              <p className="text-gray-700 mt-2">Payments</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
              <Home className="mx-auto text-purple-500" />
              <p className="text-gray-700 mt-2">Analytics</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
