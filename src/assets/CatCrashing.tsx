interface CarCrashProps {
  color: string;
  size?: number;
}

const DEFAULT_SIZE = 60;

function CarCrash({ color, size = DEFAULT_SIZE }: CarCrashProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill={color}
    >
      <path d="M54 26h-2.6l-4.7-9.4A4 4 0 0 0 43.2 15H20.8a4 4 0 0 0-3.5 1.6L12.6 26H10a6 6 0 0 0-6 6v10a4 4 0 0 0 4 4v4a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-4h16l-4-6 6-2-3-5 5-3-2-5 6-2-2-4h10l4 8H54a6 6 0 0 1 6 6v4l4 2-2 6-6-2v2a4 4 0 0 1-4 4v4a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2v-4H28l-2-3 4-2 2 3h12v-2l-8-3 2-6 6 2v-2l-4-2 2-6 6 2zM12 46a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm40 0a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/>
    </svg>
  );
}

export default CarCrash;
