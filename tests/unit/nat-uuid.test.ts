/**
 * Rule UUIDs come from the platform's cryptographic generator, not Math.random.
 */
import { describe, it, expect, vi, afterEach } from 'vitest';
import { NATResource } from '../../src/resources/firewall/nat.js';

describe('NATResource.generateUUID', () => {
  afterEach(() => vi.restoreAllMocks());

  it('returns a v4 UUID without using Math.random', () => {
    const random = vi.spyOn(Math, 'random');
    const uuid = (new NATResource({} as any) as any).generateUUID();
    expect(uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(random).not.toHaveBeenCalled();
  });
});
