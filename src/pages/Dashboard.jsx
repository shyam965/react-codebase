import React, { useState } from 'react';
import Chart from 'react-apexcharts';
import { Activity, Ambulance, Users, Clock, AlertTriangle, Heart, Phone, MapPin, TrendingUp, Calendar, ChevronDown, CheckCircle, XCircle, Settings } from 'lucide-react';

const Dashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('24h');

  // Modern and professional color palette
  const colors = {
    primary: '#4338ca', // Indigo
    success: '#16a34a', // Green
    danger: '#dc2626',  // Red
    warning: '#f97316', // Orange
    info: '#0284c7',    // Sky
    slate: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
    }
  };

  // --- Chart Configurations ---

  const responseTimeOptions = {
    chart: {
      id: 'response-time',
      toolbar: { show: false },
      sparkline: { enabled: true },
    },
    stroke: { curve: 'smooth', width: 2 },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.1,
        stops: [0, 100]
      }
    },
    colors: [colors.primary],
    tooltip: {
      theme: 'dark',
      x: { show: false },
      y: {
        formatter: (val) => `${val.toFixed(1)} min`,
        title: { formatter: () => '' }
      },
    },
    grid: {
      padding: { top: 10, bottom: 10, left: 0, right: 0 }
    }
  };
  const responseTimeSeries = [{ name: 'Time', data: [8.2, 7.8, 9.1, 10.2, 11.5, 9.8] }];

  const callVolumeOptions = {
    chart: {
      id: 'call-volume',
      toolbar: { show: false },
      sparkline: { enabled: true },
    },
    plotOptions: { bar: { columnWidth: '70%', borderRadius: 4 } },
    colors: [colors.success],
    tooltip: {
      theme: 'dark',
      x: { show: false },
      y: {
        formatter: (val) => `${val} calls`,
        title: { formatter: () => '' }
      },
    },
    grid: {
      padding: { top: 10, bottom: 10, left: 0, right: 0 }
    }
  };
  const callVolumeSeries = [{ name: 'Volume', data: [12, 25, 45, 38, 52, 41, 28] }];

  const incidentTypeOptions = {
    chart: { id: 'incident-types' },
    labels: ['Cardiac', 'Trauma', 'Respiratory', 'Stroke', 'Other'],
    colors: [colors.danger, colors.warning, colors.info, colors.success, colors.slate[400]],
    legend: { show: false },
    dataLabels: { enabled: false },
    plotOptions: {
      pie: {
        donut: {
          size: '75%',
          labels: {
            show: true,
            total: {
              show: true,
              label: 'Total',
              fontSize: '18px',
              fontWeight: 600,
              color: colors.slate[800],
            }
          }
        }
      }
    },
  };
  const incidentTypeSeries = [35, 28, 20, 12, 5];
  const incidentTypeData = [
    { name: 'Cardiac', value: 35, color: colors.danger },
    { name: 'Trauma', value: 28, color: colors.warning },
    { name: 'Respiratory', value: 20, color: colors.info },
    { name: 'Stroke', value: 12, color: colors.success },
    { name: 'Other', value: 5, color: colors.slate[400] },
  ];


  const StatCard = ({ title, value, icon: Icon, color, chartOptions, chartSeries, chartType }) => (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 flex flex-col justify-between transition hover:shadow-lg hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-600">{title}</p>
        <div className={`p-2 bg-${color}-100 rounded-lg`}>
          <Icon className={`w-5 h-5 text-${color}-600`} />
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-800 mt-2">{value}</p>
      </div>
      {chartOptions && (
        <div className="h-16 -mb-4 -mx-4">
          <Chart options={chartOptions} series={chartSeries} type={chartType} height="100%" />
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen  font-sans">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg shadow-sm sticky top-0 z-20">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-red-100 p-2 rounded-lg">
                <Activity className="w-6 h-6 text-red-600" />
              </div>
              <h1 className="text-xl font-bold text-slate-800">
                EMS Command
              </h1>
            </div>
            <div className="flex items-center space-x-4">
               <div className="relative">
                 <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="appearance-none bg-slate-100 border border-slate-300 rounded-lg pl-4 pr-8 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition"
                >
                  <option value="24h">Last 24 Hours</option>
                  <option value="7d">Last 7 Days</option>
                  <option value="30d">Last 30 Days</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
               <div className="flex items-center space-x-2 text-sm text-slate-600">
                <Calendar className="w-4 h-4" />
                <span>Last updated: <span className="font-semibold text-slate-800">Just now</span></span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatCard title="Active Incidents" value="23" icon={Phone} color="red" />
          <StatCard title="Available Units" value="18" icon={Ambulance} color="green" />
          <StatCard title="Avg. Response" value="8.4 min" icon={Clock} color="blue" />
          <StatCard title="Transported" value="142" icon={Users} color="purple" />
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Center Column */}
          <div className="lg:col-span-3 flex flex-col gap-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                    <h3 className="text-lg font-semibold text-slate-900">Response Time Trend</h3>
                    <p className="text-sm text-slate-500 mb-1">vs 8.0 min target</p>
                    <div className="h-40">
                         <Chart options={responseTimeOptions} series={responseTimeSeries} type="area" height="100%" />
                    </div>
                </div>
                 <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                    <h3 className="text-lg font-semibold text-slate-900">Call Volume</h3>
                    <p className="text-sm text-slate-500 mb-1">Peak hours: 6PM</p>
                     <div className="h-40">
                         <Chart options={callVolumeOptions} series={callVolumeSeries} type="bar" height="100%" />
                    </div>
                </div>
            </div>
             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Fleet Status</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <FleetStatusItem count={18} status="Available" icon={CheckCircle} color="green" total={38}/>
                    <FleetStatusItem count={8} status="En Route" icon={TrendingUp} color="blue" total={38}/>
                    <FleetStatusItem count={6} status="On Scene" icon={MapPin} color="orange" total={38}/>
                    <FleetStatusItem count={2} status="Out of Service" icon={Settings} color="slate" total={38}/>
                </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                 <h3 className="text-lg font-semibold text-slate-900 mb-4">Incident Types</h3>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                    <div className="flex items-center justify-center row-span-2">
                         <div className="h-40 w-40">
                            <Chart options={incidentTypeOptions} series={incidentTypeSeries} type="donut" height="100%" />
                         </div>
                    </div>
                    {incidentTypeData.map(item => (
                         <div key={item.name} className="flex items-center">
                            <div className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                            <span className="text-sm font-medium text-slate-600">{item.name}</span>
                            <span className="ml-auto text-sm font-bold text-slate-800">{item.value}%</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-900">Critical Alerts</h3>
                <Heart className="w-5 h-5 text-red-500 animate-pulse" />
              </div>
              <div className="space-y-3">
                 <AlertItem icon={AlertTriangle} color="red" title="Unit 15 - Equipment Issue" time="2m ago" />
                 <AlertItem icon={Clock} color="orange" title="District 3 High Response Time" time="15m ago" />
                 <AlertItem icon={MapPin} color="blue" title="High Call Volume: Downtown" time="5m ago" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const AlertItem = ({ icon: Icon, color, title, time }) => (
  <div className={`flex items-center p-3 rounded-lg bg-${color}-50`}>
    <Icon className={`w-5 h-5 text-${color}-500 mr-3 flex-shrink-0`} />
    <div className="flex-grow">
      <p className="text-sm font-medium text-slate-800">{title}</p>
    </div>
    <p className="text-xs text-slate-500 ml-2">{time}</p>
  </div>
)

const FleetStatusItem = ({count, status, icon: Icon, color, total}) => {
    const percentage = (count/total)*100;
    return (
        <div className="flex flex-col items-center">
            <div className="relative w-20 h-20">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                    <path
                        className="text-slate-200"
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                    />
                    <path
                        className={`text-${color}-500`}
                        strokeDasharray={`${percentage}, 100`}
                         d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                </svg>
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <Icon className={`w-6 h-6 text-${color}-600`}/>
                 </div>
            </div>
            <p className="text-lg font-bold text-slate-800 mt-2">{count}</p>
            <p className="text-xs text-slate-500">{status}</p>
        </div>
    )
}

export default Dashboard;