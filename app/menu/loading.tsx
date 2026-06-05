// app/menu/loading.tsx
export default function Loading() {
  return (
    <div className='p-8 max-w-6xl mx-auto'>
      <div className='animate-pulse'>
        <div className='h-8 bg-gray-200 rounded w-64 mb-8' />
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          {[1,2,3,4,5].map((i) => (
            <div key={i} className='border rounded-xl p-5'>
              <div className='h-5 bg-gray-200 rounded mb-2' />
              <div className='h-4 bg-gray-100 rounded mb-4 w-3/4' />
              <div className='h-6 bg-gray-200 rounded w-16' />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

