'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { callAIAgent } from '@/lib/aiAgent'
import { CollectionInsights } from '@/types/payment'
import { Loader2, Target, Users, Calendar, TrendingUp, TrendingDown, BarChart3, PieChart, Lightbulb, CheckCircle, AlertTriangle } from 'lucide-react'

export default function AnalyticsPage() {
  const [generating, setGenerating] = useState(false)
  const [insights, setInsights] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const generateInsights = async () => {
    setGenerating(true)
    setError(null)

    try {
      const message = `Generate insights from this week's data: 25 reminders sent, 18 payments received (72% collection rate), Average days to payment after reminder: 3.5 days, Best performing template: Friendly tone (80% response), Worst day for sending: Friday (45% open rate)`

      const result = await callAIAgent(message, '69859a4d7551cb7920ffe93c')

      if (result.success && result.response.status === 'success') {
        setInsights(result.response.result)
      } else {
        setError(result.error || 'Failed to generate insights')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setGenerating(false)
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-500/20 text-red-400 border-red-500/30'
      case 'medium': return 'bg-amber-500/20 text-amber-400 border-amber-500/30'
      case 'low': return 'bg-green-500/20 text-green-400 border-green-500/30'
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500 hover:bg-red-600'
      case 'medium': return 'bg-amber-500 hover:bg-amber-600'
      case 'low': return 'bg-green-500 hover:bg-green-600'
      default: return 'bg-slate-500 hover:bg-slate-600'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Navigation Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-slate-950/90 backdrop-blur-sm border-r border-purple-500/20">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            PaymentAI
          </h1>
          <p className="text-slate-400 text-sm mt-1">Smart Collections</p>
        </div>

        <nav className="mt-6 px-3 space-y-1">
          <a href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800/50 hover:text-white transition-colors">
            <Target className="h-5 w-5" />
            <span>Dashboard</span>
          </a>
          <a href="/responses" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800/50 hover:text-white transition-colors">
            <Users className="h-5 w-5" />
            <span>Response Queue</span>
          </a>
          <a href="/templates" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800/50 hover:text-white transition-colors">
            <Calendar className="h-5 w-5" />
            <span>AI Templates</span>
          </a>
          <a href="/analytics" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/20">
            <TrendingUp className="h-5 w-5" />
            <span className="font-medium">Analytics</span>
          </a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Analytics & Insights</h2>
            <p className="text-slate-300">AI-powered collection performance analysis</p>
          </div>

          {/* Performance Metrics Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-green-950/50 to-emerald-950/50 border-green-500/30">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-green-200 text-sm font-medium">Collection Rate</p>
                  <TrendingUp className="h-5 w-5 text-green-400" />
                </div>
                <p className="text-4xl font-bold text-white mb-1">72%</p>
                <div className="flex items-center gap-1 text-xs">
                  <TrendingUp className="h-3 w-3 text-green-400" />
                  <span className="text-green-400">+8% vs last week</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-950/50 to-cyan-950/50 border-blue-500/30">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-blue-200 text-sm font-medium">Avg Days to Payment</p>
                  <Calendar className="h-5 w-5 text-blue-400" />
                </div>
                <p className="text-4xl font-bold text-white mb-1">3.5</p>
                <div className="flex items-center gap-1 text-xs">
                  <TrendingDown className="h-3 w-3 text-green-400" />
                  <span className="text-green-400">-1.2 days improved</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-950/50 to-pink-950/50 border-purple-500/30">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-purple-200 text-sm font-medium">Response Rate</p>
                  <Users className="h-5 w-5 text-purple-400" />
                </div>
                <p className="text-4xl font-bold text-white mb-1">68%</p>
                <div className="flex items-center gap-1 text-xs">
                  <TrendingUp className="h-3 w-3 text-green-400" />
                  <span className="text-green-400">+5% improvement</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-amber-950/50 to-orange-950/50 border-amber-500/30">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-amber-200 text-sm font-medium">Escalation Rate</p>
                  <AlertTriangle className="h-5 w-5 text-amber-400" />
                </div>
                <p className="text-4xl font-bold text-white mb-1">12%</p>
                <div className="flex items-center gap-1 text-xs">
                  <TrendingDown className="h-3 w-3 text-green-400" />
                  <span className="text-green-400">-3% reduction</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Generate Insights Button */}
          <Card className="mb-8 bg-gradient-to-r from-purple-950/50 to-blue-950/50 border-purple-500/30">
            <CardContent className="pt-6">
              {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-4">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              {insights && (
                <div className="bg-slate-900/50 rounded-lg p-4 border border-purple-500/20 mb-4">
                  <h4 className="text-white font-semibold mb-3">AI-Generated Insights Report</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-slate-400 text-sm">Report Period</p>
                      <p className="text-white">
                        {insights.reporting_period?.start_date} to {insights.reporting_period?.end_date}
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-4 pt-3 border-t border-slate-700">
                      <div>
                        <p className="text-slate-400 text-sm">Reminders Sent</p>
                        <p className="text-white text-xl font-bold">
                          {insights.performance_summary?.total_reminders_sent}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm">Payments Received</p>
                        <p className="text-white text-xl font-bold">
                          {insights.performance_summary?.total_payments_received}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm">Collection Rate</p>
                        <p className="text-green-400 text-xl font-bold">
                          {insights.performance_summary?.collection_rate_percentage}%
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <Button
                onClick={generateInsights}
                disabled={generating}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                {generating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    AI Analyzing...
                  </>
                ) : (
                  <>
                    <BarChart3 className="mr-2 h-4 w-4" />
                    Generate AI Insights Report
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Payment Predictions vs Actuals */}
            <Card className="bg-slate-950/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-purple-400" />
                  Payment Predictions vs Actuals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-400 text-sm">Week 1</span>
                      <span className="text-slate-300 text-sm">Predicted: 70% | Actual: 72%</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1 bg-slate-800 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: '70%' }}></div>
                      </div>
                      <div className="flex-1 bg-slate-800 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '72%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-400 text-sm">Week 2</span>
                      <span className="text-slate-300 text-sm">Predicted: 68% | Actual: 65%</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1 bg-slate-800 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: '68%' }}></div>
                      </div>
                      <div className="flex-1 bg-slate-800 rounded-full h-2">
                        <div className="bg-amber-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-400 text-sm">Week 3</span>
                      <span className="text-slate-300 text-sm">Predicted: 75% | Actual: 78%</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1 bg-slate-800 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                      <div className="flex-1 bg-slate-800 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-700">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 text-sm">AI Accuracy</span>
                      <span className="text-green-400 font-semibold">96%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Risk Distribution */}
            <Card className="bg-slate-950/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-purple-400" />
                  Risk Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 bg-green-500 rounded"></div>
                        <span className="text-slate-300 text-sm">Low Risk</span>
                      </div>
                      <span className="text-white font-semibold">45%</span>
                    </div>
                    <div className="bg-slate-800 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 bg-amber-500 rounded"></div>
                        <span className="text-slate-300 text-sm">Medium Risk</span>
                      </div>
                      <span className="text-white font-semibold">35%</span>
                    </div>
                    <div className="bg-slate-800 rounded-full h-2">
                      <div className="bg-amber-500 h-2 rounded-full" style={{ width: '35%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 bg-red-500 rounded"></div>
                        <span className="text-slate-300 text-sm">High Risk</span>
                      </div>
                      <span className="text-white font-semibold">20%</span>
                    </div>
                    <div className="bg-slate-800 rounded-full h-2">
                      <div className="bg-red-500 h-2 rounded-full" style={{ width: '20%' }}></div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-700 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">Low Risk Conversion</span>
                      <span className="text-green-400 font-medium">92%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">Medium Risk Conversion</span>
                      <span className="text-amber-400 font-medium">68%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">High Risk Conversion</span>
                      <span className="text-red-400 font-medium">34%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Key Insights */}
          {insights && insights.key_insights && (
            <Card className="mb-8 bg-slate-950/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Key Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {insights.key_insights.map((insight: any, idx: number) => (
                    <div key={idx} className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                      <div className="flex items-start gap-3">
                        <Badge className={getImpactColor(insight.impact)}>
                          {insight.impact} impact
                        </Badge>
                        <div className="flex-1">
                          <h4 className="text-white font-medium mb-1">{insight.insight_category}</h4>
                          <p className="text-slate-300 text-sm mb-2">{insight.finding}</p>
                          {insight.data_points && insight.data_points.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {insight.data_points.map((point: string, pidx: number) => (
                                <Badge key={pidx} variant="secondary" className="text-xs">
                                  {point}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Actionable Recommendations */}
          {insights && insights.actionable_recommendations && (
            <Card className="mb-8 bg-gradient-to-br from-purple-950/30 to-blue-950/30 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-purple-400" />
                  AI Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {insights.actionable_recommendations.map((rec: any) => (
                    <div key={rec.recommendation_id} className="bg-slate-900/50 rounded-lg p-4 border border-purple-500/20">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Badge className={getPriorityColor(rec.priority)}>
                            {rec.priority} priority
                          </Badge>
                          <Badge variant="outline" className="border-blue-500/30 text-blue-400">
                            {rec.category}
                          </Badge>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {rec.implementation_effort} effort
                        </Badge>
                      </div>

                      <h4 className="text-white font-medium mb-2">{rec.recommendation}</h4>

                      <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
                        <div>
                          <p className="text-slate-500">Expected Impact</p>
                          <p className="text-slate-300">{rec.expected_impact}</p>
                        </div>
                        <div>
                          <p className="text-slate-500">Estimated ROI</p>
                          <p className="text-green-400 font-medium">{rec.estimated_roi}</p>
                        </div>
                      </div>

                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Implement Recommendation
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Trends Identified */}
          {insights && insights.trends_identified && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-green-950/30 to-emerald-950/30 border-green-500/20">
                <CardHeader>
                  <CardTitle className="text-white text-sm flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-400" />
                    Positive Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {insights.trends_identified.positive_trends.map((trend: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <div className="h-1.5 w-1.5 bg-green-400 rounded-full mt-1.5"></div>
                        <p className="text-slate-300 text-sm">{trend}</p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-red-950/30 to-rose-950/30 border-red-500/20">
                <CardHeader>
                  <CardTitle className="text-white text-sm flex items-center gap-2">
                    <TrendingDown className="h-4 w-4 text-red-400" />
                    Negative Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {insights.trends_identified.negative_trends.map((trend: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <div className="h-1.5 w-1.5 bg-red-400 rounded-full mt-1.5"></div>
                        <p className="text-slate-300 text-sm">{trend}</p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-950/30 to-blue-950/30 border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white text-sm flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-purple-400" />
                    Emerging Patterns
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {insights.trends_identified.emerging_patterns.map((pattern: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <div className="h-1.5 w-1.5 bg-purple-400 rounded-full mt-1.5"></div>
                        <p className="text-slate-300 text-sm">{pattern}</p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
