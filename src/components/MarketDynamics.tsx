import { useEffect, useRef } from "react";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { PieChart, Rocket, GitBranch, Wrench, TrendingUp } from "lucide-react";

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const MarketDynamics = () => {
  const chartData = {
    labels: ['Design & Engineering', 'Construction Management', 'Asset Management', 'Facility Management'],
    datasets: [{
      label: 'Technology Adoption Rate (%)',
      data: [32, 18, 9, 5],
      backgroundColor: '#00C3CC',
      borderColor: '#00C3CC',
      borderWidth: 2,
    }]
  };

  const chartOptions = {
    indexAxis: 'y' as const,
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            return context.raw + '% digitized';
          }
        }
      }
    },
    scales: {
      x: {
        beginAtZero: true,
        max: 100,
        title: {
          display: true,
          text: 'Percentage Digitized',
          color: '#FFFFFF',
          font: {
            family: 'SF Pro Display',
            size: 12
          }
        },
        ticks: {
          color: '#FFFFFF',
          font: {
            family: 'SF Pro Display',
            size: 11
          },
          callback: function(value: any) {
            return value + '%';
          }
        },
        grid: {
          color: '#333333'
        }
      },
      y: {
        ticks: {
          color: '#FFFFFF',
          font: {
            family: 'SF Pro Display',
            size: 11
          }
        },
        grid: {
          display: false
        }
      }
    }
  };

  return (
    <div className="bg-background" style={{ height: '750px', overflow: 'hidden' }}>
      <div className="h-full flex flex-col p-5">
        {/* Header */}
        <div className="mb-3">
          <h1 className="text-3xl font-bold text-primary mb-2">
            The Market RWA Serves
          </h1>
          <h2 className="text-xl font-medium text-foreground">
            GCC Construction: Scale Meets Transformation
          </h2>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3" style={{ height: 'calc(100% - 90px)' }}>
          {/* Left Column - Market Data and Chart */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {/* Market Overview */}
            <div className="bg-card border border-border rounded-lg p-3 flex-shrink-0">
              <p className="text-sm text-muted-foreground mb-3">
                The GCC construction market represents one of the world's most dynamic sectors, 
                combining massive scale with increasing technological sophistication.
              </p>
              
              {/* Market Points Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className="flex items-start gap-2 p-2 bg-muted/50 border-l-4 border-primary">
                  <PieChart className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs">
                      <span className="font-semibold text-primary">Massive Scale:</span> GCC construction market: 
                      <span className="font-semibold text-primary"> $147.1B</span> (2024)
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2 p-2 bg-muted/50 border-l-4 border-primary">
                  <Rocket className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs">
                      <span className="font-semibold text-primary">Accelerating Growth:</span> Pipeline: 
                      <span className="font-semibold text-primary"> $1.2 trillion</span>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2 p-2 bg-muted/50 border-l-4 border-primary">
                  <GitBranch className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs">
                      <span className="font-semibold text-primary">Complexity:</span> Increased 
                      <span className="font-semibold text-primary"> 300%</span> over past decade
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2 p-2 bg-muted/50 border-l-4 border-primary">
                  <Wrench className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs">
                      <span className="font-semibold text-primary">Traditional:</span> 
                      <span className="font-semibold text-primary"> 85%</span> use conventional methods
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Technology Adoption Chart */}
            <div className="bg-card border border-border rounded-lg p-3 flex-1 flex flex-col">
              <h3 className="font-semibold mb-2 text-sm">Technology Adoption by Segment:</h3>
              <div className="flex-1" style={{ minHeight: '200px' }}>
                <Bar data={chartData} options={chartOptions} />
              </div>
            </div>
          </div>

          {/* Right Column - Market Highlight */}
          <div className="lg:col-span-5">
            <div className="relative h-full rounded-lg overflow-hidden border border-border">
              {/* Background Image */}
              <div 
                className="absolute inset-0"
                style={{
                  backgroundImage: 'linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.5) 100%), url("/images/modern-blue-atrium.png")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  filter: 'grayscale(100%) sepia(100%) hue-rotate(140deg) saturate(1.5) brightness(0.5)'
                }}
              />
              
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div 
                  className="absolute inset-0" 
                  style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, hsl(var(--primary) / 0.3) 35px, hsl(var(--primary) / 0.3) 70px)'
                  }}
                />
              </div>
              
              {/* Content */}
              <div className="relative z-10 flex flex-col items-center justify-center h-full text-center p-6">
                <h3 className="text-3xl font-bold text-primary mb-3">$147.1 Billion</h3>
                <p className="text-lg mb-1">GCC Construction Market</p>
                <p className="text-base text-muted-foreground mb-6">2024</p>
                
                <div className="border-t border-border pt-4 mt-4 w-full">
                  <div className="flex items-center justify-center gap-3">
                    <TrendingUp className="w-6 h-6 text-primary" />
                    <div className="text-left">
                      <p className="text-xs text-muted-foreground">Projected Pipeline</p>
                      <p className="text-base font-semibold">$1.2 Trillion</p>
                      <p className="text-xs text-muted-foreground">Next Decade</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketDynamics;