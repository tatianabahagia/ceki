export class TrialLimitService {
  private readonly TRIAL_LIMIT = 3;
  private readonly STORAGE_KEY = 'cekiceki_trial_count';
  private readonly STORAGE_TIMESTAMP_KEY = 'cekiceki_trial_timestamp';

  getTrialCount(): number {
    const count = localStorage.getItem(this.STORAGE_KEY);
    return count ? parseInt(count, 10) : 0;
  }

  getRemainingTrials(): number {
    return Math.max(0, this.TRIAL_LIMIT - this.getTrialCount());
  }

  canUseTrial(): boolean {
    return this.getTrialCount() < this.TRIAL_LIMIT;
  }

  incrementTrialCount(): void {
    const currentCount = this.getTrialCount();
    const newCount = currentCount + 1;
    
    localStorage.setItem(this.STORAGE_KEY, newCount.toString());
    localStorage.setItem(this.STORAGE_TIMESTAMP_KEY, new Date().toISOString());
  }

  resetTrialCount(): void {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.STORAGE_TIMESTAMP_KEY);
  }

  getTrialInfo(): {
    used: number;
    remaining: number;
    total: number;
    canUse: boolean;
  } {
    const used = this.getTrialCount();
    const remaining = this.getRemainingTrials();
    
    return {
      used,
      remaining,
      total: this.TRIAL_LIMIT,
      canUse: this.canUseTrial()
    };
  }

  // Get when the first trial was used
  getFirstTrialTimestamp(): Date | null {
    const timestamp = localStorage.getItem(this.STORAGE_TIMESTAMP_KEY);
    return timestamp ? new Date(timestamp) : null;
  }
}

export const trialLimitService = new TrialLimitService();