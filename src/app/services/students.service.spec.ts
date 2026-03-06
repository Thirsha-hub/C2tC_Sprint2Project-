import { TestBed } from '@angular/core/testing';
import { StudentsService } from './students.service';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

describe('StudentsService', () => {

  let service: StudentsService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        StudentsService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(StudentsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch students (GET)', () => {
    const dummyStudents = [
      {
        id: 1,
        name: 'Surya',
        college: 'ABC College',
        roll: 101,
        qualification: 'B.Tech',
        course: 'ECE',
        year: 4,
        certificate: 'Yes',
        hallTicketNo: 12345
      }
    ];

    service.getStudents().subscribe(students => {
      expect(students.length).toBe(1);
      expect(students).toEqual(dummyStudents);
    });

    const req = httpMock.expectOne('http://localhost:8080/students');
    expect(req.request.method).toBe('GET');
    req.flush(dummyStudents);
  });

});