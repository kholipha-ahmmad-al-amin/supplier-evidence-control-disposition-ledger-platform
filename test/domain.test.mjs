import { describe, expect, it } from 'vitest';
import { ControlDispositionLedger } from '../domain.mjs';
describe('ControlDispositionLedger', () => {
  it('records a disposition when a choice and rationale are provided', () => {
    const l = new ControlDispositionLedger();
    expect(l.record({supplierId:'SUP-1',controlId:'C-1',decidedBy:'board',dispositionSelected:true,rationaleRecorded:true}).status).toBe('disposition-recorded');
  });
  it('keeps disposition pending when no rationale is recorded', () => {
    const l = new ControlDispositionLedger();
    expect(l.record({supplierId:'SUP-2',controlId:'C-2',decidedBy:'board',dispositionSelected:true,rationaleRecorded:false}).status).toBe('pending-disposition');
  });
});
