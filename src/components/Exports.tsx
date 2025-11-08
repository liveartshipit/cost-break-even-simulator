import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/appStore";
import { DownloadIcon, FileSpreadsheetIcon, FileTextIcon, ImageIcon } from "lucide-react";
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { useToast } from "@/hooks/use-toast";

export function Exports() {
  const {
    fixedCosts,
    variableCosts,
    revenuePerUnit,
    getTotalFixedCosts,
    getTotalVariableCostPerUnit,
    getBreakEvenUnits,
  } = useAppStore();

  const { toast } = useToast();

  const exportFullReport = () => {
    const wb = XLSX.utils.book_new();

    // Fixed Costs Sheet
    const fixedWs = XLSX.utils.json_to_sheet(fixedCosts);
    XLSX.utils.book_append_sheet(wb, fixedWs, "Fixed Costs");

    // Variable Costs Sheet
    const variableWs = XLSX.utils.json_to_sheet(variableCosts);
    XLSX.utils.book_append_sheet(wb, variableWs, "Variable Costs");

    // Summary Sheet
    const summary = [
      { Metric: 'Total Fixed Costs', Value: getTotalFixedCosts() },
      { Metric: 'Variable Cost per Unit', Value: getTotalVariableCostPerUnit() },
      { Metric: 'Revenue per Unit', Value: revenuePerUnit },
      { Metric: 'Break-even Units', Value: getBreakEvenUnits() },
      { Metric: 'Break-even Revenue', Value: getBreakEvenUnits() * revenuePerUnit },
      { Metric: 'Contribution Margin', Value: revenuePerUnit - getTotalVariableCostPerUnit() },
    ];
    const summaryWs = XLSX.utils.json_to_sheet(summary);
    XLSX.utils.book_append_sheet(wb, summaryWs, "Summary");

    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([wbout], { type: 'application/octet-stream' });
    saveAs(blob, 'full-breakeven-report.xlsx');

    toast({
      title: "Export Successful",
      description: "Full report exported to Excel",
    });
  };

  const exportSummaryCSV = () => {
    const summary = [
      { Metric: 'Total Fixed Costs', Value: getTotalFixedCosts() },
      { Metric: 'Variable Cost per Unit', Value: getTotalVariableCostPerUnit() },
      { Metric: 'Revenue per Unit', Value: revenuePerUnit },
      { Metric: 'Break-even Units', Value: getBreakEvenUnits() },
      { Metric: 'Break-even Revenue', Value: getBreakEvenUnits() * revenuePerUnit },
      { Metric: 'Contribution Margin', Value: revenuePerUnit - getTotalVariableCostPerUnit() },
    ];

    const ws = XLSX.utils.json_to_sheet(summary);
    const csv = XLSX.utils.sheet_to_csv(ws);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'breakeven-summary.csv');

    toast({
      title: "Export Successful",
      description: "Summary exported to CSV",
    });
  };

  const exportOptions = [
    {
      title: 'Full Excel Report',
      description: 'Complete analysis with all costs, revenue, and calculations',
      icon: FileSpreadsheetIcon,
      action: exportFullReport,
      buttonText: 'Export XLSX',
    },
    {
      title: 'Summary CSV',
      description: 'Key metrics and break-even calculations in CSV format',
      icon: FileTextIcon,
      action: exportSummaryCSV,
      buttonText: 'Export CSV',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading font-semibold text-2xl text-foreground mb-2">
          Export Data
        </h2>
        <p className="text-muted-foreground">
          DownloadIcon your break-even analysis in various formats
        </p>
      </div>

      {/* Export Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {exportOptions.map((option) => {
          const Icon = option.icon;
          return (
            <Card key={option.title} className="p-6 bg-card border-border">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-lg bg-accent">
                  <Icon className="w-6 h-6 text-secondary" strokeWidth={2} />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-1">
                    {option.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {option.description}
                  </p>
                </div>
              </div>
              <Button
                onClick={option.action}
                className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 hover:text-secondary-foreground"
              >
                <DownloadIcon className="w-4 h-4 mr-2" strokeWidth={2} />
                {option.buttonText}
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Current Data Summary */}
      <Card className="p-6 bg-card border-border">
        <h3 className="font-heading font-semibold text-lg text-foreground mb-6">
          Current Data Summary
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="font-medium text-foreground mb-3">Fixed Costs</h4>
            <div className="space-y-2">
              {fixedCosts.map((cost) => (
                <div key={cost.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{cost.name}</span>
                  <span className="text-foreground font-mono">${cost.amount.toLocaleString()}</span>
                </div>
              ))}
              <div className="flex justify-between text-sm font-semibold pt-2 border-t border-border">
                <span className="text-foreground">Total Fixed Costs</span>
                <span className="text-foreground font-mono">${getTotalFixedCosts().toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-3">Variable Costs</h4>
            <div className="space-y-2">
              {variableCosts.map((cost) => (
                <div key={cost.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{cost.name}</span>
                  <span className="text-foreground font-mono">${cost.costPerUnit.toFixed(2)}/unit</span>
                </div>
              ))}
              <div className="flex justify-between text-sm font-semibold pt-2 border-t border-border">
                <span className="text-foreground">Total Variable Cost per Unit</span>
                <span className="text-foreground font-mono">${getTotalVariableCostPerUnit().toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-3">Key Metrics</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Revenue per Unit</span>
                <span className="text-foreground font-mono">${revenuePerUnit.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Break-even Units</span>
                <span className="text-foreground font-mono">{getBreakEvenUnits().toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Break-even Revenue</span>
                <span className="text-foreground font-mono">${(getBreakEvenUnits() * revenuePerUnit).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
