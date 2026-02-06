'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { callAIAgent } from '@/lib/aiAgent'
import { PersonalizedMessage } from '@/types/payment'
import { Loader2, Target, Users, Calendar, TrendingUp, Sparkles, Copy, Edit, TestTube, Plus } from 'lucide-react'

export default function TemplatesPage() {
  const [generating, setGenerating] = useState(false)
  const [generatedMessage, setGeneratedMessage] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)

  // Sample templates
  const [templates] = useState([
    {
      id: 'TPL-001',
      name: 'Friendly Reminder',
      tone: 'friendly',
      subject: 'Friendly Reminder: Invoice {{invoice_id}} Payment',
      body: 'Hi {{customer_name}},\n\nHope this message finds you well! This is a friendly reminder that Invoice {{invoice_id}} for {{amount}} is currently {{days_overdue}} days overdue.\n\nWe understand things get busy. If you need any assistance or would like to discuss payment options, we\'re here to help!\n\nBest regards,\nYour Account Team',
      performance_score: 85,
      usage_count: 142,
      success_rate: 80,
      last_updated: '2024-07-01'
    },
    {
      id: 'TPL-002',
      name: 'Firm Notice',
      tone: 'firm',
      subject: 'Important: Payment Required for Invoice {{invoice_id}}',
      body: 'Dear {{customer_name}},\n\nInvoice {{invoice_id}} for {{amount}} is now {{days_overdue}} days overdue. Immediate payment is required to avoid service interruptions and late fees.\n\nPlease remit payment within 48 hours or contact us to discuss payment arrangements.\n\nRegards,\nAccounts Receivable',
      performance_score: 72,
      usage_count: 89,
      success_rate: 65,
      last_updated: '2024-06-28'
    },
    {
      id: 'TPL-003',
      name: 'Final Notice',
      tone: 'final',
      subject: 'FINAL NOTICE: Invoice {{invoice_id}} - Immediate Action Required',
      body: 'FINAL NOTICE\n\nDear {{customer_name}},\n\nThis is the final notice regarding Invoice {{invoice_id}} for {{amount}}, now {{days_overdue}} days overdue.\n\nFAILURE TO PAY WITHIN 72 HOURS WILL RESULT IN:\n- Account suspension\n- Collection agency referral\n- Additional fees and interest\n\nContact us immediately to resolve this matter.\n\nCollections Department',
      performance_score: 68,
      usage_count: 34,
      success_rate: 78,
      last_updated: '2024-07-05'
    },
    {
      id: 'TPL-004',
      name: 'Payment Plan Offer',
      tone: 'friendly',
      subject: 'Flexible Payment Options Available for Invoice {{invoice_id}}',
      body: 'Hi {{customer_name}},\n\nWe understand that sometimes cash flow can be challenging. We\'re reaching out regarding Invoice {{invoice_id}} for {{amount}}.\n\nWe\'d like to offer you flexible payment plan options to help you manage this balance:\n\n• Split into 2-3 monthly installments\n• Extended payment terms\n• Custom arrangements\n\nLet\'s work together to find a solution that works for you!\n\nBest regards,\nAccount Management Team',
      performance_score: 92,
      usage_count: 67,
      success_rate: 88,
      last_updated: '2024-07-03'
    },
    {
      id: 'TPL-005',
      name: 'Payment Confirmation',
      tone: 'friendly',
      subject: 'Thank You - Payment Confirmation for Invoice {{invoice_id}}',
      body: 'Dear {{customer_name}},\n\nThank you for your payment! We\'ve received your payment of {{amount}} for Invoice {{invoice_id}}.\n\nYour account has been updated and is now current. We appreciate your business and prompt payment.\n\nIf you have any questions, please don\'t hesitate to reach out.\n\nBest regards,\nYour Account Team',
      performance_score: 95,
      usage_count: 234,
      success_rate: 98,
      last_updated: '2024-06-30'
    },
    {
      id: 'TPL-006',
      name: 'Dispute Response',
      tone: 'friendly',
      subject: 'Re: Your Inquiry About Invoice {{invoice_id}}',
      body: 'Dear {{customer_name}},\n\nThank you for bringing this to our attention. We take all concerns seriously and are investigating your inquiry regarding Invoice {{invoice_id}}.\n\nOur team is reviewing our records and will provide a detailed response within 24-48 hours. In the meantime, no further collection activity will occur on this invoice.\n\nWe appreciate your patience.\n\nBest regards,\nCustomer Resolution Team',
      performance_score: 88,
      usage_count: 45,
      success_rate: 92,
      last_updated: '2024-07-02'
    }
  ])

  const generatePersonalizedMessage = async () => {
    setGenerating(true)
    setError(null)

    try {
      const message = `Generate personalized reminder for: Customer XYZ Ltd, Invoice $2,500 overdue 45 days, Risk Score: High, Previous interactions: Requested payment plan last month, Relationship: 2-year customer`

      const result = await callAIAgent(message, '698599b976d4fd436bf4b73d')

      if (result.success && result.response.status === 'success') {
        setGeneratedMessage(result.response.result)
      } else {
        setError(result.error || 'Failed to generate message')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setGenerating(false)
    }
  }

  const getToneColor = (tone: string) => {
    switch (tone) {
      case 'friendly': return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'firm': return 'bg-amber-500/20 text-amber-400 border-amber-500/30'
      case 'final': return 'bg-red-500/20 text-red-400 border-red-500/30'
      default: return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
    }
  }

  const getPerformanceColor = (score: number) => {
    if (score >= 85) return 'text-green-400'
    if (score >= 70) return 'text-amber-400'
    return 'text-red-400'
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
          <a href="/templates" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/20">
            <Calendar className="h-5 w-5" />
            <span className="font-medium">AI Templates</span>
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
            <h2 className="text-3xl font-bold text-white mb-2">AI Templates</h2>
            <p className="text-slate-300">Personalized message templates with AI optimization</p>
          </div>

          {/* AI Message Generator */}
          <Card className="mb-8 bg-gradient-to-r from-purple-950/50 to-blue-950/50 border-purple-500/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Sparkles className="h-5 w-5 text-purple-400" />
                AI Message Generator
              </CardTitle>
            </CardHeader>
            <CardContent>
              {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-4">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              {generatedMessage && (
                <div className="space-y-4 mb-4">
                  <div className="bg-slate-900/50 rounded-lg p-4 border border-purple-500/20">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-white font-semibold">Generated Message</h4>
                      <div className="flex items-center gap-2">
                        <Badge className={getToneColor(generatedMessage.tone)}>
                          {generatedMessage.tone}
                        </Badge>
                        <Badge variant="outline" className="border-blue-500/30 text-blue-400">
                          {generatedMessage.recommended_channel}
                        </Badge>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <p className="text-slate-400 text-xs mb-1">Subject</p>
                        <p className="text-white text-sm font-medium">{generatedMessage.message_subject}</p>
                      </div>

                      <div>
                        <p className="text-slate-400 text-xs mb-1">Email Message</p>
                        <div className="bg-slate-950/50 rounded p-3 border border-slate-700">
                          <p className="text-slate-300 text-sm whitespace-pre-wrap">{generatedMessage.message_body}</p>
                        </div>
                      </div>

                      <div>
                        <p className="text-slate-400 text-xs mb-1">WhatsApp Message</p>
                        <div className="bg-slate-950/50 rounded p-3 border border-slate-700">
                          <p className="text-slate-300 text-sm">{generatedMessage.whatsapp_message}</p>
                        </div>
                      </div>

                      <div>
                        <p className="text-slate-400 text-xs mb-2">Personalization Elements</p>
                        <div className="flex flex-wrap gap-2">
                          {generatedMessage.personalization_elements.map((element: string, idx: number) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {element}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <Button
                onClick={generatePersonalizedMessage}
                disabled={generating}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                {generating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    AI Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Personalized Message
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Template Library */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Template Library</h3>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Create Template
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {templates.map((template) => (
              <Card
                key={template.id}
                className={`bg-slate-950/50 border-slate-700 hover:border-purple-500/30 transition-colors cursor-pointer ${
                  selectedTemplate === template.id ? 'border-purple-500/50 ring-1 ring-purple-500/30' : ''
                }`}
                onClick={() => setSelectedTemplate(template.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-white text-lg">{template.name}</CardTitle>
                      <p className="text-slate-400 text-sm mt-1">{template.id}</p>
                    </div>
                    <Badge className={getToneColor(template.tone)}>
                      {template.tone}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Performance Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-slate-700">
                    <div>
                      <p className="text-slate-500 text-xs mb-1">Performance</p>
                      <p className={`text-2xl font-bold ${getPerformanceColor(template.performance_score)}`}>
                        {template.performance_score}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs mb-1">Success Rate</p>
                      <p className="text-white text-2xl font-bold">{template.success_rate}%</p>
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs mb-1">Usage</p>
                      <p className="text-white text-2xl font-bold">{template.usage_count}</p>
                    </div>
                  </div>

                  {/* Template Preview */}
                  <div className="space-y-3 mb-4">
                    <div>
                      <p className="text-slate-400 text-xs mb-1">Subject</p>
                      <p className="text-slate-300 text-sm font-medium">{template.subject}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 text-xs mb-1">Body Preview</p>
                      <div className="bg-slate-900/50 rounded p-3 border border-slate-700">
                        <p className="text-slate-300 text-sm line-clamp-4">{template.body}</p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 border-purple-500/30 text-purple-300 hover:bg-purple-500/10">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 border-blue-500/30 text-blue-400 hover:bg-blue-500/10">
                      <Copy className="mr-2 h-4 w-4" />
                      Duplicate
                    </Button>
                    <Button size="sm" variant="outline" className="border-green-500/30 text-green-400 hover:bg-green-500/10">
                      <TestTube className="h-4 w-4" />
                    </Button>
                  </div>

                  <p className="text-slate-500 text-xs mt-3">Last updated: {template.last_updated}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* AI Suggestions Panel */}
          <Card className="mt-8 bg-gradient-to-br from-purple-950/30 to-blue-950/30 border-purple-500/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-400" />
                AI Optimization Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="bg-slate-900/50 rounded-lg p-4 border border-purple-500/20">
                  <div className="flex items-start gap-3">
                    <div className="h-2 w-2 bg-green-400 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <h4 className="text-white font-medium text-sm mb-1">High Performance Template</h4>
                      <p className="text-slate-300 text-sm mb-2">
                        "Payment Plan Offer" template has 92% performance score. Consider using this approach for high-value customers.
                      </p>
                      <Button size="sm" variant="outline" className="border-green-500/30 text-green-400 hover:bg-green-500/10">
                        Apply to All High-Value
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/50 rounded-lg p-4 border border-amber-500/20">
                  <div className="flex items-start gap-3">
                    <div className="h-2 w-2 bg-amber-400 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <h4 className="text-white font-medium text-sm mb-1">Improve Subject Lines</h4>
                      <p className="text-slate-300 text-sm mb-2">
                        Adding urgency indicators to "Firm Notice" subject line could improve open rates by 15%.
                      </p>
                      <Button size="sm" variant="outline" className="border-amber-500/30 text-amber-400 hover:bg-amber-500/10">
                        Preview Changes
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/50 rounded-lg p-4 border border-blue-500/20">
                  <div className="flex items-start gap-3">
                    <div className="h-2 w-2 bg-blue-400 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <h4 className="text-white font-medium text-sm mb-1">A/B Test Recommendation</h4>
                      <p className="text-slate-300 text-sm mb-2">
                        Test "Friendly Reminder" vs "Payment Plan Offer" for 30-45 day overdue accounts.
                      </p>
                      <Button size="sm" variant="outline" className="border-blue-500/30 text-blue-400 hover:bg-blue-500/10">
                        Setup A/B Test
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Variable Library */}
          <Card className="mt-6 bg-slate-950/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Variable Library</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-400 text-sm mb-4">Drag and drop these variables into your templates:</p>
              <div className="flex flex-wrap gap-2">
                {[
                  '{{customer_name}}',
                  '{{invoice_id}}',
                  '{{amount}}',
                  '{{days_overdue}}',
                  '{{due_date}}',
                  '{{payment_link}}',
                  '{{contact_email}}',
                  '{{contact_phone}}',
                  '{{company_name}}'
                ].map((variable) => (
                  <Badge
                    key={variable}
                    variant="outline"
                    className="border-slate-600 text-slate-300 hover:border-purple-500/50 hover:text-purple-300 cursor-pointer"
                  >
                    {variable}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
