"use client"

import Navigation from "@/components/Navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Download, Play, Trash2, Eye } from "lucide-react"
import Link from "next/link"

export default function ResultsPage() {
  const detectionResults = [
    { id: 1, timestamp: "00:00:15", type: "Violence", confidence: 94, severity: "high" },
    { id: 2, timestamp: "00:01:32", type: "Violence", confidence: 87, severity: "high" },
    { id: 3, timestamp: "00:02:45", type: "Suspicious", confidence: 72, severity: "medium" },
    { id: 4, timestamp: "00:04:18", type: "Violence", confidence: 91, severity: "high" },
    { id: 5, timestamp: "00:05:50", type: "Suspicious", confidence: 68, severity: "medium" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <Navigation />
      
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-1 tracking-tight">Detection Results</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">Analysis completed • Session ID: <span className="font-mono">#VD-2024-001</span></p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="border-2 border-purple-200 dark:border-purple-900/50">
              <CardContent className="pt-6">
                <div className="text-center space-y-2">
                  <p className="text-xs uppercase tracking-wider text-gray-600 dark:text-gray-400 font-semibold">Total Events</p>
                  <p className="text-5xl font-bold text-gray-900 dark:text-white tracking-tight">5</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">detected incidents</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-red-200 dark:border-red-900/50">
              <CardContent className="pt-6">
                <div className="text-center space-y-2">
                  <p className="text-xs uppercase tracking-wider text-gray-600 dark:text-gray-400 font-semibold">Violence Detected</p>
                  <p className="text-5xl font-bold text-red-600 dark:text-red-400 tracking-tight">3</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">high severity cases</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-green-200 dark:border-green-900/50">
              <CardContent className="pt-6">
                <div className="text-center space-y-2">
                  <p className="text-xs uppercase tracking-wider text-gray-600 dark:text-gray-400 font-semibold">Avg Confidence</p>
                  <p className="text-5xl font-bold text-green-600 dark:text-green-400 tracking-tight">82<span className="text-2xl">%</span></p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">detection accuracy</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-200 dark:border-blue-900/50">
              <CardContent className="pt-6">
                <div className="text-center space-y-2">
                  <p className="text-xs uppercase tracking-wider text-gray-600 dark:text-gray-400 font-semibold">Duration</p>
                  <p className="text-5xl font-bold text-blue-600 dark:text-blue-400 tracking-tight font-mono">6:12</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">minutes analyzed</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Video Preview */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Video Preview</CardTitle>
                  <CardDescription className="text-xs">Analyzed video with detection markers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-gray-900 dark:bg-gray-950 rounded-lg overflow-hidden mb-4">
                    <img
                      src="https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800&q=80"
                      alt="Video preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex gap-3">
                    <Button className="flex-1 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white text-sm">
                      <Play className="w-4 h-4 mr-2" />
                      Play Video
                    </Button>
                    <Button variant="outline" className="text-sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Detection Events Table */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Detected Events</CardTitle>
                  <CardDescription className="text-xs">Timeline of all detection events</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="text-xs">Timestamp</TableHead>
                          <TableHead className="text-xs">Type</TableHead>
                          <TableHead className="text-xs">Confidence</TableHead>
                          <TableHead className="text-xs">Severity</TableHead>
                          <TableHead className="text-right text-xs">Action</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {detectionResults.map((result) => (
                          <TableRow key={result.id}>
                            <TableCell className="font-mono text-sm font-medium">{result.timestamp}</TableCell>
                            <TableCell className="text-sm">{result.type}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <div className="w-full max-w-[100px] h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-purple-600 dark:bg-purple-500"
                                    style={{ width: `${result.confidence}%` }}
                                  />
                                </div>
                                <span className="text-sm font-bold">{result.confidence}%</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={result.severity === "high" ? "destructive" : "secondary"}
                                className={
                                  result.severity === "high"
                                    ? "bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 text-xs"
                                    : "bg-yellow-100 text-yellow-700 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 text-xs"
                                }
                              >
                                {result.severity}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm">
                                <Eye className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Confidence Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Confidence Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-gray-600 dark:text-gray-400 font-semibold">90-100%</span>
                        <span className="text-lg font-bold">2</span>
                      </div>
                      <div className="w-full h-3 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500" style={{ width: "40%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-gray-600 dark:text-gray-400 font-semibold">80-89%</span>
                        <span className="text-lg font-bold">1</span>
                      </div>
                      <div className="w-full h-3 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500" style={{ width: "20%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-gray-600 dark:text-gray-400 font-semibold">70-79%</span>
                        <span className="text-lg font-bold">1</span>
                      </div>
                      <div className="w-full h-3 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-yellow-500" style={{ width: "20%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-gray-600 dark:text-gray-400 font-semibold">60-69%</span>
                        <span className="text-lg font-bold">1</span>
                      </div>
                      <div className="w-full h-3 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-500" style={{ width: "20%" }} />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link href="/detect" className="block">
                    <Button variant="outline" className="w-full justify-start text-sm">
                      <Play className="w-4 h-4 mr-2" />
                      New Detection
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full justify-start text-sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950 text-sm">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Results
                  </Button>
                </CardContent>
              </Card>

              {/* Session Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Session Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Date</span>
                    <span className="font-semibold">Jan 15, 2024</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Time</span>
                    <span className="font-semibold">14:30:22</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Model</span>
                    <span className="font-semibold">MoViNet-A2</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Source</span>
                    <span className="font-semibold">Camera</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}