import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FilmCreate } from './film-create';

describe('FilmCreate', () => {
  let component: FilmCreate;
  let fixture: ComponentFixture<FilmCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilmCreate],
    }).compileComponents();

    fixture = TestBed.createComponent(FilmCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
