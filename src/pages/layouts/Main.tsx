import { PropsWithChildren, useState } from "react";
import Navbar from "@/shared/ui/nav";
import { GlobalSearch } from "@/features/global-search/ui/GlobalSearch";
import { DatePicker } from "@/shared/ui/data-picker";

export default function MainLayout(props: PropsWithChildren) {
  const [date, setDate] = useState<Date | null>(null);
  return (
    <div>
      <Navbar />
      <div className="w-full max-w-sm p-4">
        <DatePicker
          label="Дата рождения"
          value={date}
          onChange={setDate}
          placeholder="дд.мм.гггг"
        />
      </div>
      <GlobalSearch />
      {props.children}
    </div>
  );
}
