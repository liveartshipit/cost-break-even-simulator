import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/appStore";
import { DollarSignIcon, TrendingUpIcon, PackageIcon, TargetIcon } from "lucide-react";
import { useEffect } from "react";

export function Dashboard() {
  const { 
    getTotalFixedCosts, 
    getTotalVariableCostPerUnit, 
    revenuePerUnit, 
    getBreakEvenUnits,
    setCurrentView,
    liveFeedPrice,
    setLiveFeedPrice
  } = useAppStore();

  const totalFixed = getTotalFixedCosts();
  const totalVariable = getTotalVariableCostPerUnit();
  const breakEvenUnits = getBreakEvenUnits();

  useEffect(() => {
    // Simulate FRED API call
    const fetchLiveFeed = () => {
      const mockPrice = 45.50 + (Math.random() * 10 - 5);
      setLiveFeedPrice(Number(mockPrice.toFixed(2)));
    };

    fetchLiveFeed();
    const interval = setInterval(fetchLiveFeed, 30000);

    return () => clearInterval(interval);
  }, [setLiveFeedPrice]);

  const summaryCards = [
    {
      title: 'Total Fixed Costs',
      value: `$${totalFixed.toLocaleString()}`,
      icon: DollarSignIcon,
      color: 'text-primary',
    },
    {
      title: 'Variable Cost per Unit',
      value: `$${totalVariable.toFixed(2)}`,
      icon: PackageIcon,
      color: 'text-secondary',
    },
    {
      title: 'Revenue per Unit',
      value: `$${revenuePerUnit.toFixed(2)}`,
      icon: TrendingUpIcon,
      color: 'text-tertiary',
    },
    {
      title: 'Break-even Units',
      value: breakEvenUnits.toLocaleString(),
      icon: TargetIcon,
      color: 'text-success',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading font-semibold text-2xl text-foreground mb-2">
          Dashboard Overview
        </h2>
        <p className="text-muted-foreground">
          Monitor your key financial metrics and break-even analysis
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.title} className="p-6 bg-card border-border">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    {card.title}
                  </p>
                  <p className="text-3xl font-heading font-bold text-foreground">
                    {card.value}
                  </p>
                </div>
                <div className={`p-3 rounded-lg bg-accent ${card.color}`}>
                  <Icon className="w-6 h-6" strokeWidth={2} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Live Feed Widget */}
      <Card className="p-6 bg-card border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-heading font-semibold text-lg text-foreground mb-1">
              Live Market Price Feed
            </h3>
            <p className="text-sm text-muted-foreground">
              Real-time pricing data via FRED API
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-sm text-muted-foreground">Live</span>
          </div>
        </div>
        
        <div className="flex items-baseline gap-3">
          <span className="text-4xl font-heading font-bold text-foreground">
            ${liveFeedPrice?.toFixed(2) || '0.00'}
          </span>
          <span className="text-sm text-success">+2.4%</span>
        </div>
        
        <p className="text-sm text-muted-foreground mt-2">
          Last updated: {new Date().toLocaleTimeString()}
        </p>
      </Card>

      {/* CTA Section */}
      <Card className="p-8 bg-gradient-1 border-0">
        <div className="max-w-2xl">
          <h3 className="font-heading font-semibold text-2xl text-primary-foreground mb-3">
            Ready to analyze your break-even point?
          </h3>
          <p className="text-primary-foreground/90 mb-6">
            Visualize your cost structure and identify the exact sales volume needed to cover all expenses.
          </p>
          <Button 
            size="lg"
            className="bg-card text-foreground hover:bg-card/90 hover:text-foreground"
            onClick={() => setCurrentView('chart')}
          >
            <TrendingUpIcon className="w-5 h-5 mr-2" strokeWidth={2} />
            Open Chart
          </Button>
        </div>
      </Card>
    </div>
  );
}
