// Global type definitions will be added here

export interface PageProps {
  params: { [key: string]: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

export interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
}

// Add more global types as needed
