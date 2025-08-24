"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import Image from 'next/image';
import { collection, query, where, getDocs } from "firebase/firestore";

interface Book {
  id: string;
  title: string;
  grade: string;
  region: string;
  imageUrl?: string;
}

export default function ProfilePage() {
  const { data: session } = useSession();
  const [userBooks, setUserBooks] = useState<Book[]>([]);

  useEffect(() => {
    const fetchUserBooks = async () => {
      if (!session?.user?.email) return;

      const q = query(
        collection(db, "books"),
        where("ownerEmail", "==", session.user.email)
      );

      const querySnapshot = await getDocs(q);
      const books = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Book[];

      setUserBooks(books);
    };

    fetchUserBooks();
  }, [session]);

  return (
    <div className="max-w-6xl mx-auto p-6">

      <header className="bg-green-600 text-white p-8 rounded-2xl shadow-2xl">
        <h1 className="text-3xl font-bold">مرحبا {session?.user?.name || "عزيزي/عزيزتي"}</h1>
        <p className="mt-2 text-green-100 text-lg">عدد كتبك المضافة: {userBooks.length}</p>
      </header>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-green-700 mb-6">كتبك المضافة</h2>
        
        {userBooks.length === 0 ? (
          <div className="text-center py-16 bg-green-50 rounded-2xl shadow-inner border border-green-100">
            <p className="text-gray-500 text-lg italic">لم تقم بإضافة أي كتب بعد</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {userBooks.map(book => (
              <div
                key={book.id}
                className="bg-white border border-green-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                {book.imageUrl ? (
                  <Image
                    src={book.imageUrl} 
                    alt={book.title}
                    width={300}     
                    height={200}
                    className="w-full h-48 object-cover"
                    priority={false}      
                  />
                ) : (
                  <div className="w-full h-48 bg-green-50 flex items-center justify-center text-green-300 text-xl">
                    لا توجد صورة
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-bold text-lg text-gray-800">{book.title}</h3>
                  <div className="flex justify-between mt-3 text-sm text-gray-600">
                    <span>{book.grade}</span>
                    <span>{book.region}</span>
                  </div>
                  <button className="mt-5 w-full bg-green-100 text-green-700 py-2 rounded-xl hover:bg-green-200 transition-all duration-300 font-semibold">
                    تعديل
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
