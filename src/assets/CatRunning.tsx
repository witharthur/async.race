interface CarRunningProps {
  color: string;
}

function CarRunning({ color }: CarRunningProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill={color}
    >
      {/* Motion lines (слева) */}
      <path d="M4 28h8v2H4zM0 34h12v2H0zM6 40h6v2H6z" />

      {/* Car body */}
      <path d="M54 26h-2.6l-4.7-9.4A4 4 0 0 0 43.2 15H20.8a4 4 0 0 0-3.5 1.6L12.6 26H10a6 6 0 0 0-6 6v6a4 4 0 0 0 4 4h2a6 6 0 0 0 12 0h20a6 6 0 0 0 12 0h2a4 4 0 0 0 4-4v-6a6 6 0 0 0-6-6zM20.8 19h22.4l4 8H16.8l4-8zM12 44a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm40 0a4 4 0 1 1 0-8 4 4 0 0 1 0 8z" />
    </svg>
  );
}

export default CarRunning;
