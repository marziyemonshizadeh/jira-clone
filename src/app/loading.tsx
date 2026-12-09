import { Loader } from '@/components/ui/loader';

export default function Loading() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center">
      <Loader
        variant="blocks-wave"
        size="xl"
        className="[&>div]:bg-[#1379f0]!"
      />
    </div>
  );
}