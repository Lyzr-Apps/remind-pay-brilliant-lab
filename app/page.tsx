'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { callAIAgent } from '@/lib/aiAgent'
import { PaymentRiskAnalysis, Invoice } from '@/types/payment'
import { Loader2, AlertTriangle, TrendingUp, Calendar, CheckCircle, XCircle, Clock, DollarSign, Users, Target, Zap, ArrowRight, RefreshCw, Filter, Search, ChevronDown } from 'lucide-react'

export default function Home() {
  const [processing, setProcessing] = useState(false)
  const [aiInsights, setAiInsights] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [selectedInvoice, setSelectedInvoice] = useState<string | null>(null)
  const [filterRisk, setFilterRisk] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)
  const [animateStats, setAnimateStats] = useState(false)

  useEffect(() => {
    setAnimateStats(true)
  }, [])

  // Sample priority invoices data
  const [priorityInvoices] = useState<Invoice[]>([
    {
      id: 'INV-001',
      customer_id: 'ABC Corp',
      customer_name: 'ABC Corp',
      amount: 5000,
      days_overdue: 15,
      risk_score: 'Medium',
      payment_likelihood: 80,
      predicted_payment_date: '2024-07-20',
      recommended_action: 'Send high-priority reminder',
      sentiment: 'neutral',
      last_contact: '2024-07-01'
    },
    {
      id: 'INV-002',
      customer_id: 'XYZ Ltd',
      customer_name: 'XYZ Ltd',
      amount: 2500,
      days_overdue: 45,
      risk_score: 'High',
      payment_likelihood: 45,
      predicted_payment_date: '2024-08-05',
      recommended_action: 'Escalate to collections',
      sentiment: 'negative',
      last_contact: '2024-06-10'
    },
    {
      id: 'INV-003',
      customer_id: 'DEF Inc',
      customer_name: 'DEF Inc',
      amount: 8000,
      days_overdue: 7,
      risk_score: 'Low',
      payment_likelihood: 92,
      predicted_payment_date: '2024-07-15',
      recommended_action: 'Send friendly reminder',
      sentiment: 'positive',
      last_contact: '2024-07-05'
    }
  ])

  // Sample scheduled reminders
  const [scheduledReminders] = useState([
    {
      id: 'SCH-001',
      customer_name: 'ABC Corp',
      invoice_id: 'INV-001',
      send_time: '10:45 AM',
      channel: 'email' as const,
      confidence: 85,
      reasoning: 'Optimal engagement time based on history',
      status: 'scheduled' as const
    },
    {
      id: 'SCH-002',
      customer_name: 'XYZ Ltd',
      invoice_id: 'INV-002',
      send_time: '2:30 PM',
      channel: 'both' as const,
      confidence: 92,
      reasoning: 'High urgency, multi-channel approach',
      status: 'scheduled' as const
    }
  ])

  const processReminders = async () => {
    setProcessing(true)
    setError(null)
    setShowSuccess(false)

    try {
      const message = `Analyze payment risk for customer ABC Corp: Invoice $5,000 overdue 15 days, payment history: 3 invoices paid on time in last 6 months, average payment delay: 5 days`

      const result = await callAIAgent(message, '69859a00e7c5cfd5352dad9a')

      if (result.success && result.response.status === 'success') {
        setAiInsights(result.response.result)
        setShowSuccess(true)
        setTimeout(() => setShowSuccess(false), 5000)
      } else {
        setError(result.error || 'Failed to process reminders')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setProcessing(false)
    }
  }

  const filteredInvoices = priorityInvoices.filter(invoice => {
    const matchesRisk = filterRisk === 'all' || invoice.risk_score === filterRisk
    const matchesSearch = invoice.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          invoice.id.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesRisk && matchesSearch
  })

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'High': return 'bg-red-500 hover:bg-red-600'
      case 'Medium': return 'bg-amber-500 hover:bg-amber-600'
      case 'Low': return 'bg-green-500 hover:bg-green-600'
      default: return 'bg-gray-500 hover:bg-gray-600'
    }
  }

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'negative': return <XCircle className="h-4 w-4 text-red-500" />
      default: return <Clock className="h-4 w-4 text-amber-500" />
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
          <a href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/20">
            <Target className="h-5 w-5" />
            <span className="font-medium">Dashboard</span>
          </a>
          <a href="/responses" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800/50 hover:text-white transition-colors">
            <Users className="h-5 w-5" />
            <span>Response Queue</span>
          </a>
          <a href="/templates" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800/50 hover:text-white transition-colors">
            <Calendar className="h-5 w-5" />
            <span>AI Templates</span>
          </a>
          <a href="/analytics" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800/50 hover:text-white transition-colors">
            <TrendingUp className="h-5 w-5" />
            <span>Analytics</span>
          </a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Smart Dashboard</h2>
            <p className="text-slate-300">AI-powered payment reminder automation</p>
          </div>

          {/* AI Insights Banner */}
          <Card className="mb-8 bg-gradient-to-r from-purple-950/50 to-blue-950/50 border-purple-500/30 shadow-lg shadow-purple-500/10 hover:shadow-purple-500/20 transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <div className="h-2 w-2 bg-purple-400 rounded-full animate-pulse"></div>
                AI Insights
                <Zap className="h-4 w-4 text-purple-400 ml-auto" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-4 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-red-400 mt-0.5" />
                    <p className="text-red-400 text-sm">{error}</p>
                  </div>
                </div>
              )}

              {showSuccess && (
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 mb-4 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-400 mt-0.5" />
                    <p className="text-green-400 text-sm">AI analysis completed successfully!</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className={`bg-slate-900/50 rounded-lg p-4 border border-green-500/20 cursor-pointer hover:bg-slate-900/70 hover:border-green-500/40 hover:scale-105 transition-all duration-300 ${animateStats ? 'animate-in fade-in slide-in-from-bottom-4' : ''}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">Predicted Collection Rate</p>
                      <p className="text-3xl font-bold text-green-400 mt-1">72%</p>
                      <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2">
                        <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '72%' }}></div>
                      </div>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-400" />
                  </div>
                </div>

                <div className={`bg-slate-900/50 rounded-lg p-4 border border-amber-500/20 cursor-pointer hover:bg-slate-900/70 hover:border-amber-500/40 hover:scale-105 transition-all duration-300 ${animateStats ? 'animate-in fade-in slide-in-from-bottom-4 delay-75' : ''}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">High-Risk Alerts</p>
                      <p className="text-3xl font-bold text-amber-400 mt-1">3</p>
                      <p className="text-xs text-amber-400/70 mt-1">Requires attention</p>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-amber-400 animate-pulse" />
                  </div>
                </div>

                <div className={`bg-slate-900/50 rounded-lg p-4 border border-blue-500/20 cursor-pointer hover:bg-slate-900/70 hover:border-blue-500/40 hover:scale-105 transition-all duration-300 ${animateStats ? 'animate-in fade-in slide-in-from-bottom-4 delay-150' : ''}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm">AI Confidence</p>
                      <p className="text-3xl font-bold text-blue-400 mt-1">87%</p>
                      <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2">
                        <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '87%' }}></div>
                      </div>
                    </div>
                    <CheckCircle className="h-8 w-8 text-blue-400" />
                  </div>
                </div>
              </div>

              {aiInsights && (
                <div className="bg-slate-900/50 rounded-lg p-4 border border-purple-500/20">
                  <h4 className="text-white font-semibold mb-2">Latest AI Analysis</h4>
                  <div className="space-y-2">
                    <p className="text-slate-300 text-sm">
                      <span className="font-medium">Customer:</span> {aiInsights.customer_id}
                    </p>
                    <p className="text-slate-300 text-sm">
                      <span className="font-medium">Risk Score:</span>{' '}
                      <Badge className={getRiskColor(aiInsights.risk_score)}>
                        {aiInsights.risk_score}
                      </Badge>
                    </p>
                    <p className="text-slate-300 text-sm">
                      <span className="font-medium">Payment Likelihood:</span> {aiInsights.payment_likelihood_percentage}%
                    </p>
                    <p className="text-slate-300 text-sm">
                      <span className="font-medium">Recommendation:</span> {aiInsights.escalation_recommendation}
                    </p>
                  </div>
                </div>
              )}

              <Button
                onClick={processReminders}
                disabled={processing}
                className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40"
              >
                {processing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    AI Processing...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-4 w-4" />
                    Process Reminders with AI
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Three Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Priority Invoice Queue */}
            <div className="lg:col-span-2">
              <Card className="bg-slate-950/50 border-slate-700 h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white">Priority Invoice Queue</CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setAnimateStats(!animateStats)}
                      className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                    >
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Search and Filter Bar */}
                  <div className="flex flex-col sm:flex-row gap-3 mb-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search customers or invoice ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
                      />
                    </div>
                    <div className="relative">
                      <select
                        value={filterRisk}
                        onChange={(e) => setFilterRisk(e.target.value)}
                        className="appearance-none pl-10 pr-10 py-2 bg-slate-900/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all cursor-pointer"
                      >
                        <option value="all">All Risk Levels</option>
                        <option value="High">High Risk</option>
                        <option value="Medium">Medium Risk</option>
                        <option value="Low">Low Risk</option>
                      </select>
                      <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    {filteredInvoices.length === 0 ? (
                      <div className="text-center py-12">
                        <AlertTriangle className="h-12 w-12 text-slate-600 mx-auto mb-3" />
                        <p className="text-slate-400">No invoices found matching your criteria</p>
                      </div>
                    ) : (
                      filteredInvoices.map((invoice, index) => (
                      <div
                        key={invoice.id}
                        onClick={() => setSelectedInvoice(selectedInvoice === invoice.id ? null : invoice.id)}
                        className={`bg-slate-900/50 rounded-lg p-4 border cursor-pointer transition-all duration-300 hover:scale-[1.02] ${
                          selectedInvoice === invoice.id
                            ? 'border-purple-500/50 shadow-lg shadow-purple-500/10'
                            : 'border-slate-700 hover:border-purple-500/30'
                        } animate-in fade-in slide-in-from-bottom-2`}
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-white font-semibold">{invoice.customer_name}</h4>
                              {getSentimentIcon(invoice.sentiment)}
                            </div>
                            <p className="text-slate-400 text-sm">{invoice.id}</p>
                          </div>
                          <Badge className={getRiskColor(invoice.risk_score)}>
                            {invoice.risk_score} Risk
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                          <div>
                            <p className="text-slate-500">Amount</p>
                            <p className="text-white font-semibold">${invoice.amount.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Days Overdue</p>
                            <p className="text-white font-semibold">{invoice.days_overdue} days</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Payment Likelihood</p>
                            <div className="flex items-center gap-2">
                              <div className="flex-1 bg-slate-800 rounded-full h-2">
                                <div
                                  className={`h-2 rounded-full ${
                                    invoice.payment_likelihood >= 80 ? 'bg-green-500' :
                                    invoice.payment_likelihood >= 50 ? 'bg-amber-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${invoice.payment_likelihood}%` }}
                                ></div>
                              </div>
                              <span className="text-white text-xs">{invoice.payment_likelihood}%</span>
                            </div>
                          </div>
                          <div>
                            <p className="text-slate-500">Predicted Date</p>
                            <p className="text-white font-semibold">{invoice.predicted_payment_date}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-700">
                          <p className="text-slate-400 text-sm">{invoice.recommended_action}</p>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation()
                              // Handle action
                            }}
                            className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10 hover:border-purple-500/50 transition-all"
                          >
                            Take Action
                            <ArrowRight className="ml-1 h-3 w-3" />
                          </Button>
                        </div>

                        {/* Expanded Details */}
                        {selectedInvoice === invoice.id && (
                          <div className="mt-4 pt-4 border-t border-slate-700 animate-in slide-in-from-top-2 duration-300">
                            <div className="grid grid-cols-2 gap-3">
                              <div className="bg-slate-800/50 rounded p-3">
                                <p className="text-slate-500 text-xs mb-1">Last Contact</p>
                                <p className="text-white text-sm">{invoice.last_contact}</p>
                              </div>
                              <div className="bg-slate-800/50 rounded p-3">
                                <p className="text-slate-500 text-xs mb-1">Priority Level</p>
                                <p className="text-white text-sm">{invoice.risk_score === 'High' ? 'Urgent' : invoice.risk_score === 'Medium' ? 'Standard' : 'Low'}</p>
                              </div>
                            </div>
                            <div className="flex gap-2 mt-3">
                              <Button size="sm" className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                                Send Reminder Now
                              </Button>
                              <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                                Schedule for Later
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    )))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <Card className="bg-slate-950/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-slate-400 text-sm">Outstanding Total</span>
                      <DollarSign className="h-4 w-4 text-slate-500" />
                    </div>
                    <p className="text-2xl font-bold text-white">$15,500</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-slate-400 text-sm">Predicted Collections</span>
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    </div>
                    <p className="text-2xl font-bold text-green-400">$11,160</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-slate-400 text-sm">Response Rate</span>
                      <Users className="h-4 w-4 text-blue-500" />
                    </div>
                    <p className="text-2xl font-bold text-blue-400">68%</p>
                  </div>
                </CardContent>
              </Card>

              {/* Today's Send Schedule */}
              <Card className="bg-slate-950/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Today's Schedule</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {scheduledReminders.map((reminder) => (
                      <div
                        key={reminder.id}
                        className="bg-slate-900/50 rounded-lg p-3 border border-slate-700"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="text-white font-medium text-sm">{reminder.customer_name}</p>
                            <p className="text-slate-500 text-xs">{reminder.invoice_id}</p>
                          </div>
                          <Badge variant="outline" className="border-green-500/30 text-green-400 text-xs">
                            {reminder.send_time}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary" className="text-xs">
                            {reminder.channel}
                          </Badge>
                          <span className="text-slate-500 text-xs">{reminder.confidence}% confidence</span>
                        </div>

                        <p className="text-slate-400 text-xs italic">{reminder.reasoning}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top Recommendations */}
              <Card className="bg-gradient-to-br from-purple-950/30 to-blue-950/30 border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white text-sm">AI Recommendations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-start gap-2">
                    <div className="h-1.5 w-1.5 bg-purple-400 rounded-full mt-1.5"></div>
                    <p className="text-slate-300 text-xs">Prioritize XYZ Ltd - high risk, needs immediate attention</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="h-1.5 w-1.5 bg-blue-400 rounded-full mt-1.5"></div>
                    <p className="text-slate-300 text-xs">Use friendly tone for DEF Inc - strong payment history</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="h-1.5 w-1.5 bg-green-400 rounded-full mt-1.5"></div>
                    <p className="text-slate-300 text-xs">Best send time: Tuesday 10:45 AM for maximum engagement</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
