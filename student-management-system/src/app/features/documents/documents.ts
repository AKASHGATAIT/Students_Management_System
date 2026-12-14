
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../../layout/header/header';
import { Footer } from '../../layout/footer/footer';

interface StudentDocument {
  id: number;
  name: string;
  category: string;
  uploadDate: string;
  fileName: string;
  status: 'Verified' | 'Pending' | 'Rejected';
}

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [Header, CommonModule, Footer],
  templateUrl: './documents.html',
  styleUrl: './documents.css'
})
export class Documents {

  documents: StudentDocument[] = [
    {
      id: 1,
      name: 'Aadhaar Card',
      category: 'Identity Proof',
      uploadDate: '10-12-2026',
      fileName: 'aadhaar.pdf',
      status: 'Verified'
    },
    {
      id: 2,
      name: '10th Marksheet',
      category: 'Academic Document',
      uploadDate: '11-12-2026',
      fileName: '10th-marksheet.pdf',
      status: 'Verified'
    },
    {
      id: 3,
      name: '12th Marksheet',
      category: 'Academic Document',
      uploadDate: '12-12-2026',
      fileName: '12th-marksheet.pdf',
      status: 'Pending'
    },
    {
      id: 4,
      name: 'Transfer Certificate',
      category: 'Academic Document',
      uploadDate: '12-12-2026',
      fileName: 'transfer-certificate.pdf',
      status: 'Rejected'
    }
  ];

  selectedFile: File | null = null;

  get verifiedCount(): number {
    return this.documents.filter(d => d.status === 'Verified').length;
  }

  get pendingCount(): number {
    return this.documents.filter(d => d.status === 'Pending').length;
  }

  get rejectedCount(): number {
    return this.documents.filter(d => d.status === 'Rejected').length;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      const allowedTypes = [
        'application/pdf',
        'image/jpeg',
        'image/png'
      ];

      if (!allowedTypes.includes(file.type)) {
        alert('Please select a PDF, JPG, or PNG file.');
        input.value = '';
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5 MB.');
        input.value = '';
        return;
      }

      this.selectedFile = file;
    }
  }

  uploadDocument(): void {
    if (!this.selectedFile) {
      alert('Please select a document first.');
      return;
    }

    alert(
      `${this.selectedFile.name} selected successfully. Connect an API to upload it to the server.`
    );

    this.selectedFile = null;
  }

  downloadDocument(document: StudentDocument): void {
    alert(`Download API is not connected for ${document.fileName}.`);
  }

  getStatusClass(status: string): string {
    return status.toLowerCase();
  }
}
