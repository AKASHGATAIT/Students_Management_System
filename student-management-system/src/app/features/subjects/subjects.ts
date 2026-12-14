import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../../layout/header/header';
import { Footer } from '../../layout/footer/footer';

interface Subject {
  code: string;
  name: string;
  type: 'Core' | 'Elective';
  credits: number;
  semester: string;
  status: 'Enrolled' | 'Completed';
}

@Component({
  selector: 'app-subjects',
  standalone: true,
  imports: [Header, CommonModule, Footer],
  templateUrl: './subjects.html',
  styleUrl: './subjects.css'
})
export class Subjects {

  courseName = 'B.Tech in Computer Science';
  semester = '6th Semester';
  academicYear = '2026-2027';

  subjects: Subject[] = [
    {
      code: 'CS601',
      name: 'Data Structures and Algorithms',
      type: 'Core',
      credits: 4,
      semester: '6th',
      status: 'Enrolled'
    },
    {
      code: 'CS602',
      name: 'Database Management System',
      type: 'Core',
      credits: 4,
      semester: '6th',
      status: 'Enrolled'
    },
    {
      code: 'CS603',
      name: 'Operating System',
      type: 'Core',
      credits: 3,
      semester: '6th',
      status: 'Enrolled'
    },
    {
      code: 'CS604',
      name: 'Computer Networks',
      type: 'Core',
      credits: 3,
      semester: '6th',
      status: 'Enrolled'
    },
    {
      code: 'CS605',
      name: 'Artificial Intelligence',
      type: 'Elective',
      credits: 3,
      semester: '6th',
      status: 'Enrolled'
    },
    {
      code: 'CS606',
      name: 'Cloud Computing',
      type: 'Elective',
      credits: 3,
      semester: '6th',
      status: 'Completed'
    }
  ];

  selectedFilter: 'All' | 'Core' | 'Elective' = 'All';

  get filteredSubjects(): Subject[] {
    if (this.selectedFilter === 'All') {
      return this.subjects;
    }

    return this.subjects.filter(
      subject => subject.type === this.selectedFilter
    );
  }

  get totalCredits(): number {
    return this.subjects.reduce(
      (total, subject) => total + subject.credits, 0
    );
  }

  get coreCount(): number {
    return this.subjects.filter(
      subject => subject.type === 'Core'
    ).length;
  }

  get electiveCount(): number {
    return this.subjects.filter(
      subject => subject.type === 'Elective'
    ).length;
  }

  setFilter(filter: 'All' | 'Core' | 'Elective'): void {
    this.selectedFilter = filter;
  }
}