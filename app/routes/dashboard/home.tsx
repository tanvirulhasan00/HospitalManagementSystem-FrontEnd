import React from "react";
import { SectionCards } from "~/components/section-cards";
import { ChartAreaInteractive } from "~/components/chart-area-interactive";
import CardSkeleton from "~/components/route-components/loading/card-skeleton";
import CardVisitorsSkeleton from "~/components/route-components/loading/chart-skeleton";

const Home = () => {
  const [loading, setLoading] = React.useState(true);

  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6 px-4 lg:px-6">
          {loading ? <CardSkeleton /> : <SectionCards />}
          <div className="px-4 lg:px-6">
            {loading ? <CardVisitorsSkeleton /> : <ChartAreaInteractive />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
