import React from 'react';
import { useParams } from 'react-router-dom';
import useGetData from '../hooks/useGetData';

function About() {
  const { id } = useParams(); 
  const { data, loading, error } = useGetData();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <span className="loading loading-spinner loading-md"></span>
      </div>
    );
  }

  if (error) {
    return <p className="text-red-500">Xatolik yuz berdi: {error.message}</p>;
  }

  const item = data?.find(obj => String(obj.id) === id);

  if (!item) {
    return <p>Foydalanuvchi topilmadi</p>;
  }

  return (
    <div className=" p-4">
      <h1 className="text-2xl font-bold mb-4">{item.name}</h1>
    </div>
  );
}

export default About;
