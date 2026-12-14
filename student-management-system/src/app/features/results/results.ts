import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../../layout/header/header';
import { Footer } from '../../layout/footer/footer';

interface SubjectResult {
  code: string;
  subject: string;
  credits: number;
  marks: number;
  grade: string;
  gradePoint: number;
  status: 'Pass' | 'Fail';
}

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [Header, CommonModule, Footer],
  templateUrl: './results.html',
  styleUrl: './results.css'
})
export class Results {

  studentName = 'Akash Gatait';
  courseName = 'B.Tech in Computer Science';
  semester = '6th Semester';
  academicYear = '2026-2027';

  cgpa = 7.52;
  sgpa = 8.10;
  totalCredits = 24;
  resultStatus = 'Passed';

  subjects: SubjectResult[] = [
    {
      code: 'CS601',
      subject: 'Data Structures and Algorithms',
      credits: 4,
      marks: 85,
      grade: 'A',
      gradePoint: 9,
      status: 'Pass'
    },
    {
      code: 'CS602',
      subject: 'Database Management System',
      credits: 4,
      marks: 78,
      grade: 'B+',
      gradePoint: 8,
      status: 'Pass'
    },
    {
      code: 'CS603',
      subject: 'Operating System',
      credits: 4,
      marks: 82,
      grade: 'A',
      gradePoint: 9,
      status: 'Pass'
    },
    {
      code: 'CS604',
      subject: 'Computer Networks',
      credits: 4,
      marks: 75,
      grade: 'B+',
      gradePoint: 8,
      status: 'Pass'
    },
    {
      code: 'CS605',
      subject: 'Artificial Intelligence',
      credits: 4,
      marks: 88,
      grade: 'A',
      gradePoint: 9,
      status: 'Pass'
    },
    {
      code: 'CS606',
      subject: 'Cloud Computing',
      credits: 4,
      marks: 80,
      grade: 'A',
      gradePoint: 9,
      status: 'Pass'
    }
  ];

  get passedSubjects(): number {
    return this.subjects.filter(s => s.status === 'Pass').length;
  }

  get failedSubjects(): number {
    return this.subjects.filter(s => s.status === 'Fail').length;
  }

  get averageMarks(): number {
    if (this.subjects.length === 0) return 0;

    const total = this.subjects.reduce(
      (sum, subject) => sum + subject.marks, 0
    );

    return total / this.subjects.length;
  }

  downloadResult(): void {
    window.print();
  }
}
