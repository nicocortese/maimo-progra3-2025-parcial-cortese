import Image from "next/image";
import Link from "next/link";
export default function Card({ movie }) {
  return (
    <div
      key={movie.id}
      className="col_3 flex flex-col justify-center items-center gap-3 bg-white p-4 rounded-lg text-black"
    >
      <Image
        src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
        width={500}
        height={200}
        alt={movie.title}
        className="rounded-t-lg"
      />
      <h2 className="flex text-center font-bold">{movie.title}</h2>
      <Link 
      href={`/movie/${movie.id}`}
      className="bg-slate-600 mt-3  postion-relative bottom-0 p-4 rounded-b-lg w-[260px] text-center hover:bg-slate-400 font-semibold">
        Ver detalle</Link>
    </div>
  );
}
