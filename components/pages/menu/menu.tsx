'use client';
import useCounterStore from "@/shared/store/counter.store";


export default function MenuPage() {
    const { count, inc, dec } = useCounterStore();


  return (
    <div className="mt-12">
      <h1>Menu</h1>
      <div className="flex gap-2">
        <button className="bg-blue-500 text-white p-2 rounded-md" onClick={() => dec()}>Decrement</button>
        <span>{count}</span>
        <button className="bg-blue-500 text-white p-2 rounded-md" onClick={() => inc()}>Increment</button>
      </div>
    </div>
  );
}