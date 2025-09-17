import React from 'react'
import useGetData from '../hooks/useGetData';
import { Link } from 'react-router-dom';

function Home() {
  const { data, error, loading } = useGetData();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <span className="loading loading-spinner loading-md"></span>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="flex justify-center items-center text-3xl font-bold mb-6">Foydalanuvchilar</h1>
      {data && (
        <ul className="flex flex-col gap-3">
          {data.map((obj) => {
            return (
              <li key={obj.id}>
                <Link 
                  to={"/about/" + obj.id} 
                  className="block w-full bg-white shadow-md rounded-lg px-4 py-3  hover:bg-gray-100 hover:shadow-lg transition-all border border-gray-200"
                >
                  <span className="text-lg font-medium text-gray-800">{obj.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default Home;
