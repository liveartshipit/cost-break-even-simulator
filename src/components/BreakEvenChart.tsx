import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useAppStore } from "@/stores/appStore";
import { DownloadIcon, FileSpreadsheetIcon, FileTextIcon } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useState } from "react";
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { useToast } from "@/hooks/use-toast";

export function BreakEvenChart() {
  const {
    getTotalFixedCosts,
    getTotalVariableCostPerUnit,
    revenuePerUnit,
    getBreakEvenUnits,
  } = useAppStore();

  const { toast } = useToast();
  const [maxUnits, setMaxUnits] = useState([2000]);

  const totalFixed = getTotalFixedCosts();
  const totalVariable = getTotalVariableCostPerUnit();
  const breakEvenUnits = getBreakEvenUnits();

  const generateChartData = () => {
    const data = [];
    const step = Math.ceil(maxUnits[0] / 20);
    
    for (let units = 0; units <= maxUnits[0]; units += step) {
      const totalCost = totalFixed + (totalVariable * units);
      const revenue = revenuePerUnit * units;
      const profit = revenue - totalCost;
      
      data.push({
        units,
        totalCost,
        revenue,
        profit,
      });
    }
    
    return data;
  };

  const chartData = generateChartData();

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(chartData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Break-even Analysis");
    
    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([wbout], { type: 'application/octet-stream' });
    saveAs(blob, 'breakeven-analysis.xlsx');
    
    toast({
      title: "Export Successful",
      description: "Data exported to Excel file",
    });
  };

  const exportToCSV = () => {
    const ws = XLSX.utils.json_to_sheet(chartData);
    const csv = XLSX.utils.sheet_to_csv(ws);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'breakeven-analysis.csv');
    
    toast({
      title: "Export Successful",
      description: "Data exported to CSV file",
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading font-semibold text-2xl text-foreground mb-2">
          Break-even Chart
        </h2>
        <p className="text-muted-foreground">
          Interactive visualization of your cost-volume-profit analysis
        </p>
      </div>

      {/* Summary Card */}
      <Card className="p-6 bg-card border-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Break-even Point</p>
            <p className="text-3xl font-heading font-bold text-foreground">
              {breakEvenUnits.toLocaleString()} units
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Break-even Revenue</p>
            <p className="text-3xl font-heading font-bold text-foreground">
              ${(breakEvenUnits * revenuePerUnit).toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Contribution Margin</p>
            <p className="text-3xl font-heading font-bold text-foreground">
              ${(revenuePerUnit - totalVariable).toFixed(2)}
            </p>
          </div>
        </div>
      </Card>

      {/* Chart Card */}
      <Card className="p-6 bg-card border-border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-heading font-semibold text-lg text-foreground">
            Cost-Volume-Profit Analysis
          </h3>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={exportToExcel}
              className="bg-background text-foreground border-border hover:bg-accent hover:text-accent-foreground"
            >
              <FileSpreadsheetIcon className="w-4 h-4 mr-2" strokeWidth={2} />
              Excel
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={exportToCSV}
              className="bg-background text-foreground border-border hover:bg-accent hover:text-accent-foreground"
            >
              <FileTextIcon className="w-4 h-4 mr-2" strokeWidth={2} />
              CSV
            </Button>
          </div>
        </div>

        <div className="h-96 mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="units" 
                stroke="hsl(var(--foreground))"
                label={{ value: 'Units Sold', position: 'insideBottom', offset: -5, fill: 'hsl(var(--foreground))' }}
              />
              <YAxis 
                stroke="hsl(var(--foreground))"
                label={{ value: 'Amount ($)', angle: -90, position: 'insideLeft', fill: 'hsl(var(--foreground))' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  border: '1px solid hsl(var(--border))',
                  color: 'hsl(var(--foreground))'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="totalCost" 
                stroke="hsl(222, 44%, 20%)" 
                strokeWidth={2}
                name="Total Cost"
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="hsl(218, 68%, 56%)" 
                strokeWidth={2}
                name="Revenue"
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="profit" 
                stroke="hsl(187, 64%, 48%)" 
                strokeWidth={2}
                name="Profit"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-foreground">
              Adjust Maximum Units
            </label>
            <span className="text-sm text-muted-foreground">
              {maxUnits[0].toLocaleString()} units
            </span>
          </div>
          <Slider
            value={maxUnits}
            onValueChange={setMaxUnits}
            min={500}
            max={10000}
            step={100}
            className="w-full"
          />
        </div>
      </Card>

      {/* Insights Card */}
      <Card className="p-6 bg-card border-border">
        <h3 className="font-heading font-semibold text-lg text-foreground mb-4">
          Key Insights
        </h3>
        <div className="space-y-3 text-foreground">
          <p className="text-sm">
            • Your break-even point is at <strong>{breakEvenUnits} units</strong>, where total revenue equals total costs.
          </p>
          <p className="text-sm">
            • Each unit sold contributes <strong>${(revenuePerUnit - totalVariable).toFixed(2)}</strong> toward covering fixed costs and generating profit.
          </p>
          <p className="text-sm">
            • After reaching break-even, each additional unit generates <strong>${(revenuePerUnit - totalVariable).toFixed(2)}</strong> in profit.
          </p>
          <p className="text-sm">
            • Total fixed costs of <strong>${totalFixed.toLocaleString()}</strong> must be covered regardless of sales volume.
          </p>
        </div>
      </Card>
    </div>
  );
}
