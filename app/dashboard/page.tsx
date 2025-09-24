import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FileText, 
  Download, 
  Clock, 
  TrendingUp, 
  Upload,
  Calendar,
  BarChart3,
  Settings,
  CreditCard
} from "lucide-react";

// Mock data - replace with real data from your backend
const mockData = {
  user: {
    name: "John Doe",
    email: "john@example.com",
    plan: "Professional",
    pagesUsed: 750,
    pagesLimit: 1000
  },
  recentConversions: [
    { id: 1, fileName: "Bank_Statement_Jan_2024.pdf", pages: 12, date: "2024-01-15", status: "completed" },
    { id: 2, fileName: "Credit_Card_Statement.pdf", pages: 8, date: "2024-01-14", status: "completed" },
    { id: 3, fileName: "Investment_Report.pdf", pages: 25, date: "2024-01-13", status: "completed" },
    { id: 4, fileName: "Mortgage_Statement.pdf", pages: 6, date: "2024-01-12", status: "processing" }
  ],
  stats: {
    totalConversions: 47,
    totalPages: 750,
    avgProcessingTime: "2.5 min",
    successRate: 98.2
  }
};

export default function DashboardPage() {
  const progressPercentage = (mockData.user.pagesUsed / mockData.user.pagesLimit) * 100;

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {mockData.user.name}!</h1>
          <p className="text-muted-foreground mt-1">
            Manage your PDF conversions and track your usage
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
          <Button size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Upload PDF
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Conversions</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockData.stats.totalConversions}</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pages Processed</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockData.stats.totalPages}</div>
            <p className="text-xs text-muted-foreground">
              {mockData.user.pagesLimit - mockData.user.pagesUsed} remaining this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Processing Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockData.stats.avgProcessingTime}</div>
            <p className="text-xs text-muted-foreground">
              -15% faster than average
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockData.stats.successRate}%</div>
            <p className="text-xs text-muted-foreground">
              +0.5% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Usage & Plan Info */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Current Plan
              </CardTitle>
              <CardDescription>
                {mockData.user.plan} - $35/month
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Pages Used</span>
                  <span>{mockData.user.pagesUsed} / {mockData.user.pagesLimit}</span>
                </div>
                <Progress value={progressPercentage} className="h-2" />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Billing cycle</span>
                  <span>Jan 15 - Feb 15</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Next billing</span>
                  <span>Feb 15, 2024</span>
                </div>
              </div>

              <div className="pt-4 space-y-2">
                <Button variant="outline" className="w-full" size="sm">
                  Upgrade Plan
                </Button>
                <Button variant="ghost" className="w-full" size="sm">
                  Manage Billing
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Your latest PDF conversions and processing history
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="recent" className="w-full">
                <TabsList>
                  <TabsTrigger value="recent">Recent</TabsTrigger>
                  <TabsTrigger value="all">All Files</TabsTrigger>
                  <TabsTrigger value="analytics">Analytics</TabsTrigger>
                </TabsList>

                <TabsContent value="recent" className="mt-6">
                  <div className="space-y-4">
                    {mockData.recentConversions.map((conversion) => (
                      <div key={conversion.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-primary" />
                          <div>
                            <p className="font-medium">{conversion.fileName}</p>
                            <p className="text-sm text-muted-foreground">
                              {conversion.pages} pages • {conversion.date}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            conversion.status === 'completed' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {conversion.status}
                          </span>
                          {conversion.status === 'completed' && (
                            <Button variant="ghost" size="sm">
                              <Download className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="all" className="mt-6">
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      View all your processed files here
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="analytics" className="mt-6">
                  <div className="text-center py-8">
                    <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Detailed analytics and usage reports
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
    </div>
  );
}
