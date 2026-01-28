import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrintFileComponent } from './print-file.component';

describe('PrintFileComponent', () => {
  let component: PrintFileComponent;
  let fixture: ComponentFixture<PrintFileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrintFileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrintFileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
