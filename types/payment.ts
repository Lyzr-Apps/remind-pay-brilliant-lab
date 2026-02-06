// Payment Reminder Automation System Types
// Generated from actual agent response structures

// Payment Risk Analyzer Response
export interface PaymentRiskAnalysis {
  customer_id: string
  risk_score: 'Low' | 'Medium' | 'High'
  payment_likelihood_percentage: number
  days_overdue: number
  outstanding_amount: number
  follow_up_priority: 'Low' | 'Medium' | 'High'
  escalation_recommendation: string
  key_risk_factors: string[]
  recommended_actions: string[]
}

// Message Personalization Agent Response
export interface PersonalizedMessage {
  customer_id: string
  message_subject: string
  message_body: string
  whatsapp_message: string
  email_message: string
  tone: 'friendly' | 'urgent' | 'firm' | 'final'
  recommended_channel: 'email' | 'whatsapp' | 'both'
  cta_primary: string
  cta_secondary: string
  personalization_elements: string[]
  special_offer_included: boolean
  offer_details: string
}

// Send-Time Optimizer Response
export interface SendTimeRecommendation {
  customer_id: string
  optimal_send_time: string
  alternative_send_time: string
  recommended_day_of_week: string
  recommended_hour_local: string
  customer_timezone: string
  send_immediately: boolean
  confidence_score: number
  engagement_prediction: {
    expected_open_rate: string
    expected_response_time: string
    best_channel: string
  }
  historical_insights: {
    best_performing_day: string
    best_performing_hour: string
    average_open_rate: string
  }
  reasoning: string
}

// Customer Response Handler Response
export interface CustomerResponseAnalysis {
  response_id: string
  customer_id: string
  invoice_id: string
  response_category: 'payment_confirmation' | 'dispute' | 'payment_plan_request' | 'question' | 'other'
  confidence_score: number
  extracted_information: {
    payment_amount: number | null
    payment_date: string | null
    transaction_reference: string | null
    dispute_reason: string | null
    requested_extension_days: number | null
    customer_question: string | null
  }
  automated_reply: {
    sent: boolean
    channel: string
    reply_message: string
    reply_timestamp: string
  }
  status_updates: {
    invoice_status_updated: boolean
    new_status: string
    payment_verified: boolean
  }
  escalation: {
    requires_human_review: boolean
    escalation_reason: string
    priority: 'low' | 'medium' | 'high'
    assigned_to: string | null
  }
  next_actions: string[]
}

// Collection Insights Agent Response
export interface CollectionInsights {
  report_id: string
  reporting_period: {
    start_date: string
    end_date: string
    report_type: string
  }
  performance_summary: {
    total_reminders_sent: number
    total_payments_received: number
    collection_rate_percentage: number
    total_amount_collected: number | null
    average_days_to_payment: number
    period_over_period_change: string
  }
  channel_performance: {
    email: {
      sent: number | null
      opened: number | null
      responded: number | null
      payments: number | null
      conversion_rate: string
    }
    whatsapp: {
      sent: number | null
      opened: number | null
      responded: number | null
      payments: number | null
      conversion_rate: string
    }
  }
  risk_analysis: {
    high_risk_conversion: string
    medium_risk_conversion: string
    low_risk_conversion: string
    risk_prediction_accuracy: string
  }
  key_insights: Array<{
    insight_category: string
    finding: string
    impact: 'low' | 'medium' | 'high'
    data_points: string[]
  }>
  actionable_recommendations: Array<{
    recommendation_id: string
    priority: 'low' | 'medium' | 'high'
    category: string
    recommendation: string
    expected_impact: string
    implementation_effort: 'low' | 'medium' | 'high'
    estimated_roi: string
  }>
  trends_identified: {
    positive_trends: string[]
    negative_trends: string[]
    emerging_patterns: string[]
  }
  process_optimization_opportunities: string[]
  next_period_forecast: {
    predicted_collection_rate: string
    confidence_level: string
    key_assumptions: string[]
  }
}

// UI Data Models
export interface Invoice {
  id: string
  customer_id: string
  customer_name: string
  amount: number
  days_overdue: number
  risk_score: 'Low' | 'Medium' | 'High'
  payment_likelihood: number
  predicted_payment_date: string
  recommended_action: string
  sentiment: 'positive' | 'neutral' | 'negative'
  last_contact?: string
}

export interface MessageTemplate {
  id: string
  name: string
  tone: 'friendly' | 'firm' | 'final' | 'payment_plan' | 'confirmation' | 'dispute'
  subject: string
  body: string
  performance_score: number
  usage_count: number
  success_rate: number
  last_updated: string
}

export interface ScheduledReminder {
  id: string
  customer_name: string
  invoice_id: string
  send_time: string
  channel: 'email' | 'whatsapp' | 'both'
  confidence: number
  reasoning: string
  status: 'scheduled' | 'sent' | 'failed'
}
