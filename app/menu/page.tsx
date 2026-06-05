// app/menu/page.tsx
import Link from 'next/link';
 
// Prisma-ს include: { category: true } ამატებს category ობიექტს
interface Category {
  id:   number;
  name: string;
  slug: string;
}
 
interface MenuItem {
  id:          number;
  name:        string;
  description: string;
  price:       number;
  available:   boolean;
  categoryId:  number;
  category:    Category;  // ← include-დან მოდის
}
 
export default async function MenuPage() {
  const [menuRes, catRes] = await Promise.all([
    fetch('http://localhost:3000/api/menu', {
      next: { revalidate: 60 },
    }),
    fetch('http://localhost:3000/api/categories', {
      next: { revalidate: 60 },
    }),
  ]);
 
  const { data: items }      = await menuRes.json();
  const { data: categories } = await catRes.json();
 
  return (
    <main className='p-8 max-w-6xl mx-auto'>
      <h1 className='text-3xl font-bold mb-2'>🍽️ Savanna Restaurant</h1>
      <p className='text-gray-500 mb-8'>ჩვენი მენიუ</p>
 
      {/* კატეგორიების ჩვენება */}
      <div className='flex gap-3 mb-8 flex-wrap'>
        {categories?.map((cat: Category) => (
          <span key={cat.id}
            className='px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium'>
            {cat.name}
          </span>
        ))}
      </div>
 
      {/* კერძების Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {items?.map((item: MenuItem) => (
          <Link key={item.id} href={`/menu/${item.id}`}>
            <div className='border rounded-xl p-5 hover:shadow-lg transition'>
              <div className='flex justify-between items-start mb-2'>
                <h2 className='font-bold text-lg'>{item.name}</h2>
                {!item.available && (
                  <span className='text-xs bg-red-100 text-red-600 px-2 py-1 rounded'>
                    არ არის
                  </span>
                )}
              </div>
              <p className='text-xs text-blue-500 mb-2'>{item.category.name}</p>
              <p className='text-gray-500 text-sm mb-4'>{item.description}</p>
              <p className='font-bold text-blue-600 text-xl'>{item.price} ₾</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}

