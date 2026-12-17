import { Toaster as Sonner } from 'sonner';

function Toaster(props) {
  return (
    <Sonner
      theme="light"
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast: 'border border-border bg-card text-foreground shadow-md rounded-xl font-sans text-[13px]',
          description: 'text-muted-foreground text-[12px]',
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
