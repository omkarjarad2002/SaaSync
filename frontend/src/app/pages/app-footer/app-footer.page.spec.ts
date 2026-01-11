import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppFooterPage } from './app-footer.page';

describe('AppFooterPage', () => {
  let component: AppFooterPage;
  let fixture: ComponentFixture<AppFooterPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AppFooterPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
