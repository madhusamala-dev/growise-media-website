import { describe, it, expect } from 'vitest'
import { AuditOrchestrator } from '../services/auditOrchestrator'
import { getStoredLevel2Report } from '../types/level2'
import { convertLegacyToLevel2 } from '../utils/level2Converter'
import type { AuditReport } from '../types'

describe('End-to-End Instagram Audit Flow', () => {
  it('runs an audit for an arbitrary username and generates a full Level-2 report', async () => {
    const username = 'custom_fashion_brand'
    const orchestrator = new AuditOrchestrator()

    // 1. Create audit
    const session = await orchestrator.createAudit(username)
    expect(session.id).toBeDefined()
    expect(session.instagram_username).toBe('custom_fashion_brand')

    // 2. Process audit
    const report = await orchestrator.processAudit(session.id)
    expect(report.profile.username).toBe('custom_fashion_brand')
    expect(report.scores.overall_score).toBeGreaterThan(0)
    expect(report.media.length).toBeGreaterThan(0)

    // 3. Verify Level-2 report is stored and valid
    const l2 = getStoredLevel2Report(session.id)
    expect(l2).toBeDefined()
    expect(l2?.profile.username).toBe('custom_fashion_brand')
    expect(l2?.score.total).toBe(report.scores.overall_score)
    expect(l2?.bestPerformingReels.length).toBeGreaterThan(0)
    expect(l2?.opportunities.length).toBeGreaterThan(0)
    expect(l2?.metrics.postsAnalyzed).toBeGreaterThan(0)
  }, 15000)

  it('convertLegacyToLevel2 produces full fields and preserves username and metrics', () => {
    const mockReport: AuditReport = {
      session: {
        id: 'test-session-123',
        instagram_username: 'mybusiness',
        status: 'COMPLETED',
        overall_score: 74,
        audit_version: '2.0.0',
        data_source: 'META',
        created_at: new Date().toISOString(),
        completed_at: new Date().toISOString(),
        session_token: 'token-123',
      },
      profile: {
        id: 'p-1',
        audit_id: 'test-session-123',
        username: 'mybusiness',
        display_name: 'My Business Store',
        bio: 'Quality apparel and accessories in Bengaluru. DM to order!',
        profile_image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        followers_count: 14200,
        following_count: 320,
        posts_count: 180,
        website_url: 'https://mybusiness.example.com',
        is_business_account: true,
        is_creator_account: false,
        data_source: 'META',
        category: 'Clothing Store',
        created_at: new Date().toISOString(),
      },
      media: [
        {
          id: 'm-1',
          audit_id: 'test-session-123',
          external_media_id: 'ext-1',
          caption: 'Summer arrivals are finally here! #fashion #style',
          media_type: 'REEL',
          media_url: 'https://instagram.com/p/1',
          thumbnail_url: 'https://instagram.com/p/1/thumb',
          permalink: 'https://instagram.com/p/1',
          published_at: new Date().toISOString(),
          like_count: 550,
          comment_count: 48,
          view_count: 8500,
          share_count: 32,
          save_count: 41,
          engagement_rate: 4.8,
          content_category: 'PRODUCT',
        },
      ],
      scores: {
        id: 's-1',
        audit_id: 'test-session-123',
        overall_score: 74,
        profile_score: 78,
        content_score: 72,
        reels_score: 75,
        engagement_score: 75,
        consistency_score: 70,
        branding_score: 70,
        conversion_score: 75,
        created_at: new Date().toISOString(),
      },
      findings: [],
      recommendations: [],
      growthPlan: [],
      lead: null,
      dataCompleteness: {
        profile: true,
        media: true,
        engagement: true,
        reels: true,
      },
    }

    const l2 = convertLegacyToLevel2(mockReport)
    expect(l2.profile.username).toBe('mybusiness')
    expect(l2.score.total).toBe(74)
    expect(l2.score.breakdown.profile).toBeGreaterThanOrEqual(0)
    expect(l2.score.breakdown.profile).toBeLessThanOrEqual(20)
    expect(l2.score.breakdown.content).toBeGreaterThanOrEqual(0)
    expect(l2.score.breakdown.content).toBeLessThanOrEqual(25)
    expect(l2.contentAnalysis.contentMix.reelsPercentage).toBeGreaterThanOrEqual(0)
    expect(l2.opportunities.length).toBeGreaterThan(0)
    expect(l2.metrics.postsAnalyzed).toBe(1)
  })
})