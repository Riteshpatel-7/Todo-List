import moon from "/assets/icon-moon.svg"

export default function Header() {
  return (
    <div className="flex justify-between items-center w-full bg-transparent mb-12">
        <div className="text-4xl font-bold text-[hsl(0,0%,98%)] tracking-[0.6rem]">TODO</div>
        <img src={moon} alt="" />
    </div>
  )
}