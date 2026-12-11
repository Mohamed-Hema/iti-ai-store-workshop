import { BeanIcon } from "@/components/Icons";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap font-semibold tracking-tight ${className}`}>
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-white">
        <BeanIcon className="h-5 w-5" />
      </span>
      <span>
        Bean <span className="text-accent">&amp;</span> Byte
      </span>
    </span>
  );
}
