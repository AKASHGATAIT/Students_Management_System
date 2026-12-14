import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../../layout/header/header';
import { Footer } from '../../layout/footer/footer';

interface FeeItem {
  name: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  dueDate: string;
}

interface Payment {
  transactionId: string;
  date: string;
  description: string;
  amount: number;
  method: string;
  status: 'Success' | 'Pending' | 'Failed';
}

@Component({
  selector: 'app-fees',
  standalone: true,
  imports: [Header, CommonModule, Footer],
  templateUrl: './fees.html',
  styleUrl: './fees.css'
})
export class Fees {

  totalFees = 50000;
  paidAmount = 30000;
  pendingAmount = 20000;

  get paymentPercentage(): number {
    return this.totalFees > 0
      ? (this.paidAmount / this.totalFees) * 100
      : 0;
  }

  feeItems: FeeItem[] = [
    {
      name: 'Tuition Fee',
      amount: 30000,
      status: 'Paid',
      dueDate: '2026-08-10'
    },
    {
      name: 'Examination Fee',
      amount: 5000,
      status: 'Paid',
      dueDate: '2026-09-15'
    },
    {
      name: 'Library Fee',
      amount: 5000,
      status: 'Pending',
      dueDate: '2026-12-25'
    },
    {
      name: 'Laboratory Fee',
      amount: 5000,
      status: 'Pending',
      dueDate: '2026-12-25'
    },
    {
      name: 'Development Fee',
      amount: 5000,
      status: 'Pending',
      dueDate: '2026-12-25'
    }
  ];

  payments: Payment[] = [
    {
      transactionId: 'TXN1001',
      date: '2026-08-10',
      description: 'Tuition Fee',
      amount: 20000,
      method: 'UPI',
      status: 'Success'
    },
    {
      transactionId: 'TXN1002',
      date: '2026-09-15',
      description: 'Examination Fee',
      amount: 5000,
      method: 'Debit Card',
      status: 'Success'
    },
    {
      transactionId: 'TXN1003',
      date: '2026-10-10',
      description: 'Tuition Fee',
      amount: 5000,
      method: 'Net Banking',
      status: 'Success'
    }
  ];

  payNow(): void {
    alert('Payment gateway integration will be added here.');
  }

  downloadReceipt(payment: Payment): void {
    alert(`Receipt for transaction ${payment.transactionId} will be available here.`);
  }
}