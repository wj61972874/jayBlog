import { TestBed } from '@angular/core/testing';

import { SectionContextService } from './section-context.service';

describe('SectionContextService', () => {
  let service: SectionContextService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SectionContextService);
  });

  it('should be created', () => {
    // 测试测试测试
    expect(service).toBeTruthy();
    // 公网部署机器人测试
  });
});
