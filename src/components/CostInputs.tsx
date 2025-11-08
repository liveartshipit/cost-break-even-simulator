import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/stores/appStore";
import { PlusIcon, Trash2Icon, DollarSignIcon } from "lucide-react";
import { useState } from "react";

export function CostInputs() {
  const {
    fixedCosts,
    variableCosts,
    revenuePerUnit,
    addFixedCost,
    updateFixedCost,
    removeFixedCost,
    addVariableCost,
    updateVariableCost,
    removeVariableCost,
    setRevenuePerUnit,
    liveFeedPrice,
  } = useAppStore();

  const [newFixedName, setNewFixedName] = useState('');
  const [newFixedAmount, setNewFixedAmount] = useState('');
  const [newVariableName, setNewVariableName] = useState('');
  const [newVariableCost, setNewVariableCost] = useState('');

  const handleAddFixedCost = () => {
    if (newFixedName && newFixedAmount) {
      addFixedCost({
        id: Date.now().toString(),
        name: newFixedName,
        amount: parseFloat(newFixedAmount),
      });
      setNewFixedName('');
      setNewFixedAmount('');
    }
  };

  const handleAddVariableCost = () => {
    if (newVariableName && newVariableCost) {
      addVariableCost({
        id: Date.now().toString(),
        name: newVariableName,
        costPerUnit: parseFloat(newVariableCost),
      });
      setNewVariableName('');
      setNewVariableCost('');
    }
  };

  const handleUseLiveFeed = () => {
    if (liveFeedPrice) {
      setRevenuePerUnit(liveFeedPrice);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading font-semibold text-2xl text-foreground mb-2">
          Cost Inputs
        </h2>
        <p className="text-muted-foreground">
          Configure your fixed costs, variable costs, and revenue parameters
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fixed Costs Card */}
        <Card className="p-6 bg-card border-border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading font-semibold text-lg text-foreground">
              Fixed Costs
            </h3>
            <DollarSignIcon className="w-5 h-5 text-primary" strokeWidth={2} />
          </div>

          <div className="space-y-4 mb-6">
            {fixedCosts.map((cost) => (
              <div key={cost.id} className="flex items-center gap-3">
                <div className="flex-1">
                  <Input
                    value={cost.name}
                    onChange={(e) => updateFixedCost(cost.id, { name: e.target.value })}
                    className="bg-background text-foreground border-border"
                  />
                </div>
                <div className="w-32">
                  <Input
                    type="number"
                    value={cost.amount}
                    onChange={(e) => updateFixedCost(cost.id, { amount: parseFloat(e.target.value) || 0 })}
                    className="bg-background text-foreground border-border"
                  />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeFixedCost(cost.id)}
                  className="bg-transparent text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2Icon className="w-4 h-4" strokeWidth={2} />
                </Button>
              </div>
            ))}
          </div>

          <div className="space-y-3 pt-4 border-t border-border">
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <Input
                  placeholder="Cost name"
                  value={newFixedName}
                  onChange={(e) => setNewFixedName(e.target.value)}
                  className="bg-background text-foreground border-border"
                />
              </div>
              <div className="w-32">
                <Input
                  type="number"
                  placeholder="Amount"
                  value={newFixedAmount}
                  onChange={(e) => setNewFixedAmount(e.target.value)}
                  className="bg-background text-foreground border-border"
                />
              </div>
            </div>
            <Button
              onClick={handleAddFixedCost}
              className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 hover:text-secondary-foreground"
            >
              <PlusIcon className="w-4 h-4 mr-2" strokeWidth={2} />
              Add Fixed Cost
            </Button>
          </div>
        </Card>

        {/* Variable Costs Card */}
        <Card className="p-6 bg-card border-border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading font-semibold text-lg text-foreground">
              Variable Costs
            </h3>
            <DollarSignIcon className="w-5 h-5 text-secondary" strokeWidth={2} />
          </div>

          <div className="space-y-4 mb-6">
            {variableCosts.map((cost) => (
              <div key={cost.id} className="flex items-center gap-3">
                <div className="flex-1">
                  <Input
                    value={cost.name}
                    onChange={(e) => updateVariableCost(cost.id, { name: e.target.value })}
                    className="bg-background text-foreground border-border"
                  />
                </div>
                <div className="w-32">
                  <Input
                    type="number"
                    value={cost.costPerUnit}
                    onChange={(e) => updateVariableCost(cost.id, { costPerUnit: parseFloat(e.target.value) || 0 })}
                    className="bg-background text-foreground border-border"
                  />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeVariableCost(cost.id)}
                  className="bg-transparent text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2Icon className="w-4 h-4" strokeWidth={2} />
                </Button>
              </div>
            ))}
          </div>

          <div className="space-y-3 pt-4 border-t border-border">
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <Input
                  placeholder="Cost name"
                  value={newVariableName}
                  onChange={(e) => setNewVariableName(e.target.value)}
                  className="bg-background text-foreground border-border"
                />
              </div>
              <div className="w-32">
                <Input
                  type="number"
                  placeholder="Per unit"
                  value={newVariableCost}
                  onChange={(e) => setNewVariableCost(e.target.value)}
                  className="bg-background text-foreground border-border"
                />
              </div>
            </div>
            <Button
              onClick={handleAddVariableCost}
              className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 hover:text-secondary-foreground"
            >
              <PlusIcon className="w-4 h-4 mr-2" strokeWidth={2} />
              Add Variable Cost
            </Button>
          </div>
        </Card>
      </div>

      {/* Revenue Input Card */}
      <Card className="p-6 bg-card border-border">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-heading font-semibold text-lg text-foreground mb-1">
              Revenue per Unit
            </h3>
            <p className="text-sm text-muted-foreground">
              Set your selling price per unit
            </p>
          </div>
          <DollarSignIcon className="w-5 h-5 text-tertiary" strokeWidth={2} />
        </div>

        <div className="flex items-end gap-4">
          <div className="flex-1 max-w-xs">
            <Label htmlFor="revenue" className="text-foreground mb-2 block">
              Price per Unit ($)
            </Label>
            <Input
              id="revenue"
              type="number"
              value={revenuePerUnit}
              onChange={(e) => setRevenuePerUnit(parseFloat(e.target.value) || 0)}
              className="bg-background text-foreground border-border"
            />
          </div>
          
          {liveFeedPrice && (
            <Button
              onClick={handleUseLiveFeed}
              className="bg-tertiary text-tertiary-foreground hover:bg-tertiary/90 hover:text-tertiary-foreground"
            >
              Use Live Feed (${liveFeedPrice.toFixed(2)})
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
