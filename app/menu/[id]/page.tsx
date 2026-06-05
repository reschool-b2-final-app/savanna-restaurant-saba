// app/menu/[id]/page.tsx
import Link from 'next/link';
 
interface Category { id: number; name: string; }
interface MenuItem {
  id: number; name: string; description: string;
  price: number; available: boolean; category: Category;
}
 
export default async function MenuItemPage({
  params,
}: {
  params: { id: string };
}) {
  const res = await fetch(
    `http://localhost:3000/api/menu/${params.id}`
  );
 
  if (!res.ok) {
    return (
      <div className='p-8'>
        <p className='text-red-500 font-bold'>კერძი ვერ მოიძებნა</p>
        <Link href='/menu' className='text-blue-500 mt-4 block'>
          ← მენიუში დაბრუნება
        </Link>
      </div>
    );
  }
 
  const { data: item }: { data: MenuItem } = await res.json();
 
  return (
    <main className='p-8 max-w-2xl mx-auto'>
      <Link href='/menu' className='text-blue-500 mb-6 block'>
        ← მენიუში დაბრუნება
      </Link>
      <p className='text-sm text-blue-500 mb-1'>{item.category.name}</p>
      <h1 className='text-3xl font-bold mb-2'>{item.name}</h1>
      <p className='text-gray-600 mb-6'>{item.description}</p>
      <p className='text-3xl font-bold text-blue-600 mb-8'>{item.price} ₾</p>
      {item.available ? (
        <button className='bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium transition'>
          🛒 კალათაში დამატება
        </button>
      ) : (
        <p className='text-red-500 font-medium'>❌ ახლა შეუძლებელია</p>
      )}
    </main>
  );
}

