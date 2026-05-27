import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PLATFORM_ID } from '@angular/core';
import { WorkerDemoComponent } from './worker-demo.component';

describe('WorkerDemoComponent', () => {
  let component: WorkerDemoComponent;
  let fixture: ComponentFixture<WorkerDemoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WorkerDemoComponent],
      // Use 'server' so no timers or Workers start in jsdom
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    }).compileComponents();

    fixture = TestBed.createComponent(WorkerDemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not start the counter interval in a non-browser environment', () => {
    expect(component.counter).toBe(0);
  });

  it('runMainThread should set mainThreadTime after setTimeout fires', () => {
    jest.useFakeTimers();
    component.runMainThread();
    expect(component.isRunningMain).toBe(true);
    jest.runAllTimers();
    expect(component.mainThreadTime).not.toBeNull();
    expect(component.isRunningMain).toBe(false);
    jest.useRealTimers();
  });
});
