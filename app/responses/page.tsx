'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { callAIAgent } from '@/lib/aiAgent'
import { CustomerResponseAnalysis } from '@/types/payment'
import { Loader2, Target, Users, Calendar, TrendingUp, CheckCircle, AlertCircle, MessageSquare, Flag, Edit, Send, ThumbsUp, X, Zap, ArrowRight, Clock, Filter } from 'lucide-react'

export default function ResponsesPage() {
  const [processing, setProcessing] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedResponse, setSelectedResponse] = useState<any>(null)
  const [editedReply, setEditedReply] = useState<string>('')
  const [error, setError] = useState<string | null>(null)
  const [expandedCard, setExpandedCard] = useState<string | null>(null)
  const [showSuccess, setShowSuccess] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [approvedResponses, setApprovedResponses] = useState<string[]>([])

  // Sample customer responses
  const [responses] = useState([
    {
      id: 'RESP-001',
      customer_name: 'ABC Corp',
      invoice_id: '#1001',
      original_message: 'Hi, we received the invoice. We\'re facing cash flow issues this month. Can we split the $5,000 payment into 2 installments?',
      category: 'payment_plan_request',
      confidence: 98,
      suggested_reply: 'Thank you for reaching out. We can offer a payment plan for Invoice #1001 with two installments of $2,500 over the next two months.',
      status: 'pending',
      timestamp: '2024-07-08 10:30 AM',
      requires_review: true
    },
    {
      id: 'RESP-002',
      customer_name: 'XYZ Ltd',
      invoice_id: '#1002',
      original_message: 'Payment sent via wire transfer. Reference #WT789456. Should arrive in 1-2 business days.',
      category: 'payment_confirmation',
      confidence: 95,
      suggested_reply: 'Thank you for confirming payment. We will monitor for the wire transfer and update your account once received.',
      status: 'pending',
      timestamp: '2024-07-08 11:15 AM',
      requires_review: false
    },
    {
      id: 'RESP-003',
      customer_name: 'DEF Inc',
      invoice_id: '#1003',
      original_message: 'We already paid this invoice last month. Can you check your records?',
      category: 'dispute',
      confidence: 92,
      suggested_reply: 'We apologize for any confusion. Let me investigate our records immediately and get back to you within 24 hours.',
      status: 'pending',
      timestamp: '2024-07-08 2:45 PM',
      requires_review: true
    },
    {
      id: 'RESP-004',
      customer_name: 'GHI Solutions',
      invoice_id: '#1004',
      original_message: 'What payment methods do you accept? Can we pay by credit card?',
      category: 'question',
      confidence: 88,
      suggested_reply: 'We accept wire transfers, ACH, checks, and credit cards. I can send you a secure payment link for credit card processing.',
      status: 'pending',
      timestamp: '2024-07-08 3:20 PM',
      requires_review: false
    }
  ])

  const processResponses = async () => {
    setProcessing(true)
    setError(null)
    setShowSuccess(false)

    try {
      const message = `Process this customer response: 'Hi, we received the invoice. We're facing cash flow issues this month. Can we split the $5,000 payment into 2 installments of $2,500 each over the next 2 months?' - Customer: ABC Corp, Original Invoice: #1001`

      const result = await callAIAgent(message, '69859a2a7551cb7920ffe935')

      if (result.success && result.response.status === 'success') {
        setSelectedResponse(result.response.result)
        setShowSuccess(true)
        setSuccessMessage('AI successfully analyzed and categorized the response!')
        setTimeout(() => setShowSuccess(false), 5000)
      } else {
        setError(result.error || 'Failed to process responses')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setProcessing(false)
    }
  }

  const handleApprove = (responseId: string) => {
    setApprovedResponses([...approvedResponses, responseId])
    setSuccessMessage('Response approved and sent!')
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const categories = [
    { id: 'all', label: 'All', count: 4, icon: Filter },
    { id: 'payment_confirmation', label: 'Payment Confirmations', count: 1, icon: CheckCircle },
    { id: 'dispute', label: 'Disputes', count: 1, icon: AlertCircle },
    { id: 'payment_plan_request', label: 'Payment Plan Requests', count: 1, icon: Clock },
    { id: 'question', label: 'Questions', count: 1, icon: MessageSquare },
    { id: 'flagged', label: 'Flagged for Review', count: 2, icon: Flag }
  ]

  const getCategoryBadgeColor = (category: string) => {
    switch (category) {
      case 'payment_confirmation': return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'dispute': return 'bg-red-500/20 text-red-400 border-red-500/30'
      case 'payment_plan_request': return 'bg-amber-500/20 text-amber-400 border-amber-500/30'
      case 'question': return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30'
    }
  }

  const filteredResponses = selectedCategory === 'all'
    ? responses
    : selectedCategory === 'flagged'
    ? responses.filter(r => r.requires_review)
    : responses.filter(r => r.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Navigation Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-slate-950/90 backdrop-blur-sm border-r border-purple-500/20 z-50">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            PaymentAI
          </h1>
          <p className="text-slate-400 text-sm mt-1">Smart Collections</p>
        </div>

        <nav className="mt-6 px-3 space-y-1">
          <a href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800/50 hover:text-white transition-all duration-200">
            <Target className="h-5 w-5" />
            <span>Dashboard</span>
          </a>
          <a href="/responses" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/20">
            <Users className="h-5 w-5" />
            <span className="font-medium">Response Queue</span>
          </a>
          <a href="/templates" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800/50 hover:text-white transition-all duration-200">
            <Calendar className="h-5 w-5" />
            <span>AI Templates</span>
          </a>
          <a href="/analytics" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:bg-slate-800/50 hover:text-white transition-all duration-200">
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
            <h2 className="text-3xl font-bold text-white mb-2">Response Queue</h2>
            <p className="text-slate-300">AI-categorized customer responses with suggested replies</p>
          </div>

          {/* Success/Error Messages */}
          {showSuccess && (
            <div className="mb-6 bg-green-500/10 border border-green-500/20 rounded-lg p-4 animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                <p className="text-green-400">{successMessage}</p>
              </div>
            </div>
          )}

          {error && (
            <div className="mb-6 bg-red-500/10 border border-red-500/20 rounded-lg p-4 animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-5 w-5 text-red-400 mt-0.5" />
                <p className="text-red-400">{error}</p>
              </div>
            </div>
          )}

          {/* Process Responses Button */}
          <Card className="mb-6 bg-gradient-to-r from-purple-950/50 to-blue-950/50 border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300">
            <CardContent className="pt-6">
              {selectedResponse && (
                <div className="bg-slate-900/50 rounded-lg p-4 border border-purple-500/20 mb-4 animate-in slide-in-from-bottom-2 duration-300">
                  <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <Zap className="h-4 w-4 text-purple-400" />
                    AI Analysis Result
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-slate-400">Customer</p>
                      <p className="text-white font-medium">{selectedResponse.customer_id}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Category</p>
                      <Badge className={getCategoryBadgeColor(selectedResponse.response_category)}>
                        {selectedResponse.response_category}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-slate-400">Confidence</p>
                      <p className="text-white font-medium">{selectedResponse.confidence_score}%</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Requires Review</p>
                      <p className="text-white font-medium">{selectedResponse.escalation.requires_human_review ? 'Yes' : 'No'}</p>
                    </div>
                  </div>
                  {selectedResponse.automated_reply && (
                    <div className="mt-3 pt-3 border-t border-slate-700">
                      <p className="text-slate-400 text-sm mb-1">AI Suggested Reply:</p>
                      <p className="text-slate-300 text-sm italic">{selectedResponse.automated_reply.reply_message}</p>
                    </div>
                  )}
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  onClick={processResponses}
                  disabled={processing}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40"
                >
                  {processing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      AI Processing...
                    </>
                  ) : (
                    <>
                      <Zap className="mr-2 h-4 w-4" />
                      Process Responses with AI
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  className="border-green-500/30 text-green-400 hover:bg-green-500/10 hover:border-green-500/50 transition-all"
                  onClick={() => {
                    setSuccessMessage('Bulk approved all responses with 90%+ confidence!')
                    setShowSuccess(true)
                    setTimeout(() => setShowSuccess(false), 3000)
                  }}
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Approve All 90%+
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Category Tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {categories.map((cat) => {
              const Icon = cat.icon
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 flex items-center gap-2 ${
                    selectedCategory === cat.id
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30 scale-105 shadow-lg shadow-purple-500/20'
                      : 'bg-slate-800/50 text-slate-400 border border-slate-700 hover:bg-slate-800 hover:scale-105'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {cat.label} <span className="ml-1 opacity-60">({cat.count})</span>
                </button>
              )
            })}
          </div>

          {/* Response Cards */}
          <div className="grid grid-cols-1 gap-4">
            {filteredResponses.length === 0 ? (
              <Card className="bg-slate-950/50 border-slate-700">
                <CardContent className="py-16 text-center">
                  <MessageSquare className="h-16 w-16 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 text-lg">No responses in this category</p>
                </CardContent>
              </Card>
            ) : (
              filteredResponses.map((response, index) => (
                <Card
                  key={response.id}
                  className={`bg-slate-950/50 border-slate-700 hover:border-purple-500/30 transition-all duration-300 hover:scale-[1.01] ${
                    approvedResponses.includes(response.id) ? 'opacity-50' : ''
                  } animate-in fade-in slide-in-from-bottom-2`}
                  style={{ animationDelay: `${index * 75}ms` }}
                >
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-white font-semibold">{response.customer_name}</h3>
                          <Badge className={getCategoryBadgeColor(response.category)}>
                            {response.category.replace('_', ' ')}
                          </Badge>
                          {response.requires_review && (
                            <Badge variant="outline" className="border-amber-500/30 text-amber-400 animate-pulse">
                              <Flag className="h-3 w-3 mr-1" />
                              Review Required
                            </Badge>
                          )}
                        </div>
                        <p className="text-slate-400 text-sm">{response.invoice_id} • {response.timestamp}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-right">
                          <p className="text-slate-500 text-xs mb-1">AI Confidence</p>
                          <div className="flex items-center gap-2">
                            <div className="w-20 bg-slate-800 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full transition-all duration-1000 ${
                                  response.confidence >= 90 ? 'bg-green-500' : 'bg-purple-500'
                                }`}
                                style={{ width: `${response.confidence}%` }}
                              ></div>
                            </div>
                            <span className="text-white text-sm font-medium">{response.confidence}%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Original Message */}
                    <div className="bg-slate-900/50 rounded-lg p-4 mb-4 border border-slate-700 hover:border-slate-600 transition-colors">
                      <p className="text-slate-500 text-xs mb-2 flex items-center gap-2">
                        <MessageSquare className="h-3 w-3" />
                        Original Customer Message
                      </p>
                      <p className="text-slate-300 text-sm italic">"{response.original_message}"</p>
                    </div>

                    {/* AI Suggested Response */}
                    <div className="bg-gradient-to-br from-purple-950/30 to-blue-950/30 rounded-lg p-4 mb-4 border border-purple-500/20 hover:border-purple-500/40 transition-all">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-purple-300 text-xs font-medium flex items-center gap-2">
                          <Zap className="h-3 w-3" />
                          AI Suggested Response
                        </p>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            setExpandedCard(expandedCard === response.id ? null : response.id)
                            setEditedReply(response.suggested_reply)
                          }}
                          className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 h-6 text-xs"
                        >
                          <Edit className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
                      </div>
                      {expandedCard === response.id ? (
                        <Textarea
                          value={editedReply}
                          onChange={(e) => setEditedReply(e.target.value)}
                          className="bg-slate-900/50 border-slate-700 text-slate-300 min-h-[100px] resize-none focus:ring-2 focus:ring-purple-500/50"
                        />
                      ) : (
                        <p className="text-slate-300 text-sm">{response.suggested_reply}</p>
                      )}
                    </div>

                    {/* Action Buttons */}
                    {approvedResponses.includes(response.id) ? (
                      <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 text-center">
                        <CheckCircle className="h-6 w-6 text-green-400 mx-auto mb-2" />
                        <p className="text-green-400 text-sm font-medium">Response Approved & Sent</p>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <Button
                          className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 hover:scale-105 transition-all duration-300"
                          onClick={() => handleApprove(response.id)}
                        >
                          <ThumbsUp className="mr-2 h-4 w-4" />
                          Approve & Send
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:scale-105 transition-all"
                        >
                          <Flag className="mr-2 h-4 w-4" />
                          Escalate
                        </Button>
                        <Button
                          variant="outline"
                          className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:scale-105 transition-all"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
