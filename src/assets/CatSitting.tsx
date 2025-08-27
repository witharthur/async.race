interface CarIconProps {
  color: string;
  size?: number;
}

const DEFAULT_SIZE = 50;

function CarIcon({ color, size = DEFAULT_SIZE }: CarIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill={color}
    >
      <path d="M54 26h-2.586l-4.707-9.414A4 4 0 0 0 43.171 15H20.829a4 4 0 0 0-3.536 1.586L12.586 26H10a6 6 0 0 0-6 6v10a4 4 0 0 0 4 4v4a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-4h28v4a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-4a4 4 0 0 0 4-4V32a6 6 0 0 0-6-6zM20.829 19h22.342l4 8H16.829l4-8zM12 46a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm40 0a4 4 0 1 1 0-8 4 4 0 0 1 0 8z" />
    </svg>
  );
}

export default CarIcon;
