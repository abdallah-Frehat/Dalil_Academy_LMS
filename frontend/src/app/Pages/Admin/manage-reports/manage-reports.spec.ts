import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManageReports } from './manage-reports';

describe('ManageReports', () => {
  let component: ManageReports;
  let fixture: ComponentFixture<ManageReports>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageReports],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageReports);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
