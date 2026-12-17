import { Calendar } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DateRangePicker({ value, onChange, options }) {
  return (
    <Tabs value={value} onValueChange={onChange}>
      <TabsList className="h-9 flex-wrap">
        <Calendar className="ml-1.5 mr-1 h-3.5 w-3.5 text-muted-foreground hidden sm:block" />
        {options.map((opt) => (
          <TabsTrigger key={opt.value} value={opt.value}>
            {opt.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
