import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      
        <Link
          href="/addSchool"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          

          Add School
          
        </Link>
      <Link
        href="/showSchools"
        className="bg-blue-500 ml-0.5 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Show Schools
      </Link>
    </div>
  );
}
