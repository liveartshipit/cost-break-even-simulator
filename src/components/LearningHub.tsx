import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BookOpenIcon, VideoIcon, FileTextIcon, ExternalLinkIcon } from "lucide-react";

export function LearningHub() {
  const resources = [
    {
      title: 'Understanding Break-even Analysis',
      type: 'Article',
      icon: FileTextIcon,
      description: 'Learn the fundamentals of break-even analysis and how it impacts business decisions.',
      content: `Break-even analysis is a financial calculation that determines the point at which revenue equals costs. At this point, a business neither makes a profit nor incurs a loss.

Key Components:
• Fixed Costs: Expenses that remain constant regardless of production volume (rent, salaries, insurance)
• Variable Costs: Expenses that change with production volume (raw materials, packaging)
• Revenue: Income generated from selling products or services

The break-even point formula:
Break-even Units = Fixed Costs / (Revenue per Unit - Variable Cost per Unit)

Understanding your break-even point helps you:
- Set realistic sales targets
- Make informed pricing decisions
- Evaluate the financial viability of new products
- Assess the impact of cost changes on profitability`,
    },
    {
      title: 'Cost-Volume-Profit (CVP) Analysis',
      type: 'Article',
      icon: BookOpenIcon,
      description: 'Explore how changes in costs and volume affect company profits.',
      content: `Cost-Volume-Profit (CVP) analysis examines the relationship between costs, sales volume, and profit. It's a powerful tool for short-term decision making.

Key Concepts:
• Contribution Margin: The amount each unit contributes to covering fixed costs and generating profit
  Formula: Revenue per Unit - Variable Cost per Unit

• Margin of Safety: How much sales can drop before reaching the break-even point
  Formula: (Actual Sales - Break-even Sales) / Actual Sales

• Operating Leverage: The degree to which a company uses fixed costs in its operations

Applications:
- Pricing strategy development
- Product mix decisions
- Make-or-buy decisions
- Capacity planning
- Target profit analysis`,
    },
    {
      title: 'Practical Applications in Business',
      type: 'Guide',
      icon: VideoIcon,
      description: 'Real-world examples of break-even analysis in action.',
      content: `Break-even analysis is used across various business scenarios:

1. New Product Launch
Before launching a new product, calculate the break-even point to determine if the venture is financially viable.

2. Pricing Decisions
Understand how different price points affect your break-even volume and profitability.

3. Cost Reduction Initiatives
Evaluate how reducing fixed or variable costs impacts your break-even point and profit margins.

4. Expansion Planning
Assess whether expanding operations (which increases fixed costs) is justified by expected sales increases.

5. Scenario Planning
Model different business scenarios to understand their financial implications.

Best Practices:
- Regularly update your analysis with current cost data
- Consider multiple scenarios (optimistic, realistic, pessimistic)
- Factor in market conditions and competition
- Use sensitivity analysis to understand key drivers`,
    },
  ];

  const externalResources = [
    {
      title: 'Investopedia: Break-Even Analysis',
      url: 'https://www.investopedia.com/terms/b/breakevenanalysis.asp',
      description: 'Comprehensive guide to break-even analysis concepts',
    },
    {
      title: 'Khan Academy: Cost-Volume-Profit Analysis',
      url: 'https://www.khanacademy.org/economics-finance-domain/core-finance',
      description: 'VideoIcon lessons on financial analysis fundamentals',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-heading font-semibold text-2xl text-foreground mb-2">
          Learning Hub
        </h2>
        <p className="text-muted-foreground">
          Educational resources to help you master break-even analysis
        </p>
      </div>

      {/* Educational Content */}
      <Card className="p-6 bg-card border-border">
        <h3 className="font-heading font-semibold text-lg text-foreground mb-6">
          Core Concepts
        </h3>
        
        <Accordion type="single" collapsible className="w-full">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <AccordionItem key={index} value={`item-${index}`} className="border-border">
                <AccordionTrigger className="hover:no-underline text-foreground">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-accent">
                      <Icon className="w-5 h-5 text-secondary" strokeWidth={2} />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-foreground">{resource.title}</p>
                      <p className="text-sm text-muted-foreground">{resource.description}</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-foreground">
                  <div className="pl-14 pr-4 pt-2 whitespace-pre-line">
                    {resource.content}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </Card>

      {/* External Resources */}
      <Card className="p-6 bg-card border-border">
        <h3 className="font-heading font-semibold text-lg text-foreground mb-6">
          External Resources
        </h3>
        
        <div className="space-y-4">
          {externalResources.map((resource, index) => (
            <a
              key={index}
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 p-4 rounded-lg border border-border hover:bg-accent transition-colors duration-150"
            >
              <div className="p-2 rounded-lg bg-accent">
                <ExternalLinkIcon className="w-5 h-5 text-secondary" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground mb-1">{resource.title}</p>
                <p className="text-sm text-muted-foreground">{resource.description}</p>
              </div>
            </a>
          ))}
        </div>
      </Card>

      {/* Quick Tips */}
      <Card className="p-6 bg-gradient-1 border-0">
        <h3 className="font-heading font-semibold text-lg text-primary-foreground mb-4">
          Quick Tips for Effective Analysis
        </h3>
        <ul className="space-y-2 text-primary-foreground/90">
          <li className="flex items-start gap-2">
            <span className="text-primary-foreground">•</span>
            <span>Always use accurate, up-to-date cost data for reliable results</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary-foreground">•</span>
            <span>Consider seasonal variations and market trends in your analysis</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary-foreground">•</span>
            <span>Regularly review and update your break-even calculations</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary-foreground">•</span>
            <span>Use sensitivity analysis to understand how changes affect profitability</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary-foreground">•</span>
            <span>Combine break-even analysis with other financial metrics for comprehensive insights</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
