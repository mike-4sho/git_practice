function CallMetrics({ metrics }) {
  const metricCards = [
    {
      label: 'Talk Ratio',
      value: `${metrics.talkRatio.salesperson}% / ${metrics.talkRatio.customer}%`,
      subLabel: 'Sales / Customer',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      color: 'indigo',
      status: metrics.talkRatio.salesperson <= 60 ? 'good' : 'warning',
    },
    {
      label: 'Questions Asked',
      value: metrics.questionsAsked,
      subLabel: 'Discovery questions',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'purple',
      status: metrics.questionsAsked >= 5 ? 'good' : 'warning',
    },
    {
      label: 'Avg Response Time',
      value: `${metrics.avgResponseTime}s`,
      subLabel: 'Time to respond',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'emerald',
      status: metrics.avgResponseTime <= 2 ? 'good' : 'warning',
    },
    {
      label: 'Filler Words',
      value: metrics.fillerWords,
      subLabel: 'Um, uh, like, etc.',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
        </svg>
      ),
      color: 'amber',
      status: metrics.fillerWords <= 10 ? 'good' : 'warning',
    },
    {
      label: 'Interruptions',
      value: metrics.interruptions,
      subLabel: 'Times interrupted',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
        </svg>
      ),
      color: 'red',
      status: metrics.interruptions <= 3 ? 'good' : 'warning',
    },
    {
      label: 'Positive Language',
      value: `${metrics.positiveLanguage}%`,
      subLabel: 'Positive word usage',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'green',
      status: metrics.positiveLanguage >= 70 ? 'good' : 'warning',
    },
  ];

  const getColorClasses = (color, status) => {
    const colors = {
      indigo: {
        bg: 'bg-indigo-500/10',
        border: status === 'good' ? 'border-indigo-500/30' : 'border-amber-500/30',
        icon: 'text-indigo-400',
        value: 'text-indigo-300',
      },
      purple: {
        bg: 'bg-purple-500/10',
        border: status === 'good' ? 'border-purple-500/30' : 'border-amber-500/30',
        icon: 'text-purple-400',
        value: 'text-purple-300',
      },
      emerald: {
        bg: 'bg-emerald-500/10',
        border: status === 'good' ? 'border-emerald-500/30' : 'border-amber-500/30',
        icon: 'text-emerald-400',
        value: 'text-emerald-300',
      },
      amber: {
        bg: 'bg-amber-500/10',
        border: status === 'good' ? 'border-amber-500/30' : 'border-red-500/30',
        icon: 'text-amber-400',
        value: 'text-amber-300',
      },
      red: {
        bg: 'bg-red-500/10',
        border: status === 'good' ? 'border-green-500/30' : 'border-red-500/30',
        icon: 'text-red-400',
        value: status === 'good' ? 'text-green-300' : 'text-red-300',
      },
      green: {
        bg: 'bg-green-500/10',
        border: status === 'good' ? 'border-green-500/30' : 'border-amber-500/30',
        icon: 'text-green-400',
        value: 'text-green-300',
      },
    };
    return colors[color];
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {metricCards.map((metric, index) => {
        const colors = getColorClasses(metric.color, metric.status);
        return (
          <div
            key={index}
            className={`${colors.bg} border ${colors.border} rounded-xl p-4 transition-all hover:scale-105`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className={colors.icon}>{metric.icon}</span>
              {metric.status === 'good' ? (
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
              ) : (
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              )}
            </div>
            <p className={`text-2xl font-bold ${colors.value} mb-1`}>{metric.value}</p>
            <p className="text-xs text-slate-400">{metric.label}</p>
            <p className="text-xs text-slate-500 mt-0.5">{metric.subLabel}</p>
          </div>
        );
      })}
    </div>
  );
}

export default CallMetrics;
