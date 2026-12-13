import type { PoolDraft } from '../pool/domain/PoolDraft';

export interface StepProps {
  draft: PoolDraft;
  onChange: (change: Partial<PoolDraft>) => void;
}
