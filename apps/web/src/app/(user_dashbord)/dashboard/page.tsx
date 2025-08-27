import React from 'react';
import SummaryCard from '../components/dashboard/SummaryCard';
import TotalFinancesChart from '../components/dashboard/TotalFinancesChart';
import TotalSavingsChart from '../components/dashboard/TotalSavingsChart';
import GoalsSection from '../components/dashboard/GoalsSection';
import StockMarketSection from '../components/dashboard/StockMarketSection';
import TotalExpensesCard from '../components/dashboard/TotalExpensesCard';
import { mockRootProps } from '../dashboardMockData';

export default function DashboardPage() {
  const { summaryCards } = mockRootProps;

  return (
    <div className="dashboard-grid">
      {/* Row 1: Top Summary Cards */}
      {summaryCards.map((card, index) => (
        <SummaryCard
          key={card.title}
          title={card.title}
          amount={card.amount}
          change={card.change}
          changeType={card.changeType}
          period={card.period}
          description={card.description}
        />
      ))}
      
      {/* Total Expenses - Spans rows 1 and 2 */}
      <div className="row-span-2">
        <TotalExpensesCard />
      </div>

      {/* Row 2: Middle Row */}
      <div className="col-span-2">
        <TotalFinancesChart />
      </div>
      <div>
        <TotalSavingsChart />
      </div>
      {/* Empty cell - occupied by Total Expenses spanning from row 1 */}

      {/* Row 3: Bottom Row */}
      <div className="col-span-2">
        <GoalsSection />
      </div>
      <div className="col-span-2">
        <StockMarketSection />
      </div>
    </div>
  );
}