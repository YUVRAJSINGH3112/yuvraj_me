import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

import {
  BriefcaseBusiness,
  DollarSign,
} from "lucide-react";

export default function ProjectTab() {
  return (
    <Tabs defaultValue="personal">
      <TabsList
        className="
          self-center mt-2 rounded-sm
          border border-chart-2/15
          bg-muted/50
        "
      >
        <TabsTrigger
          value="personal"
          className="
            rounded-sm transition-all duration-300
            hover:text-chart-3
            dark:hover:text-chart-1
            data-[state=active]:border-chart-2/25
            data-[state=active]:bg-chart-2/10
            data-[state=active]:text-chart-4
            dark:data-[state=active]:bg-chart-5/20
            dark:data-[state=active]:text-chart-1
          "
        >
          <BriefcaseBusiness />
          Personal
        </TabsTrigger>

        <TabsTrigger
          value="client"
          className="
            rounded-sm transition-all duration-300
            hover:text-chart-3
            dark:hover:text-chart-1
            data-[state=active]:border-chart-2/25
            data-[state=active]:bg-chart-2/10
            data-[state=active]:text-chart-4
            dark:data-[state=active]:bg-chart-5/20
            dark:data-[state=active]:text-chart-1
          "
        >
          <DollarSign />
          Client
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}