'use client';

import { useEffect, useState } from 'react';
import { collection, onSnapshot, QueryDocumentSnapshot, DocumentData } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Booking {
  id: string;
  brideName: string;
  groomName: string;
  weddingDate: string;
  selectedAttire: string[];
  selectedStylist: string;
}

export default function BookingsPage() {
  const firestore = useFirestore();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firestore) return;

    const unsubscribe = onSnapshot(collection(firestore, 'bookings'), (querySnapshot) => {
      const bookingsData = querySnapshot.docs.map((doc: QueryDocumentSnapshot<DocumentData>) => {
        const data = doc.data();
        return {
          id: doc.id,
          brideName: data.brideName,
          groomName: data.groomName,
          weddingDate: data.weddingDate,
          selectedAttire: data.selectedAttire,
          selectedStylist: data.selectedStylist,
        };
      });
      setBookings(bookingsData);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching bookings: ', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Daftar Pemesanan</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p>Memuat data pemesanan...</p>
            ) : bookings.length === 0 ? (
              <p>Belum ada pemesanan.</p>
            ) : (
              <Table>
                <TableCaption>Daftar semua permintaan pemesanan.</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Mempelai Wanita</TableHead>
                    <TableHead>Mempelai Pria</TableHead>
                    <TableHead>Tanggal Pernikahan</TableHead>
                    <TableHead>Pilihan Pakaian</TableHead>
                    <TableHead>Pilihan Penata Rias</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell>{booking.brideName}</TableCell>
                      <TableCell>{booking.groomName}</TableCell>
                      <TableCell>{booking.weddingDate}</TableCell>
                      <TableCell>{booking.selectedAttire.join(', ')}</TableCell>
                      <TableCell>{booking.selectedStylist}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
