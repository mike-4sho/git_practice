import TranscriptViewer from './TranscriptViewer';
import SentimentGraph from './SentimentGraph';
import CoachingCard from './CoachingCard';
import CallMetrics from './CallMetrics';

function Dashboard({ data }) {
  return (
    <div className="space-y-6">
      {/* Header with call info */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Call Analysis Complete</h2>
            <p className="text-slate-400">
              {data.callInfo.fileName} • Duration: {data.callInfo.duration} • {data.callInfo.date}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm text-slate-400">Overall Score</p>
              <p className={`text-3xl font-bold ${
                data.overallScore >= 80 ? 'text-green-400' :
                data.overallScore >= 60 ? 'text-yellow-400' : 'text-red-400'
              }`}>
                {data.overallScore}/100
              </p>
            </div>
            <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${
              data.overallScore >= 80 ? 'bg-green-500/20' :
              data.overallScore >= 60 ? 'bg-yellow-500/20' : 'bg-red-500/20'
            }`}>
              {data.overallScore >= 80 ? (
                <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : data.overallScore >= 60 ? (
                <svg className="w-8 h-8 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              ) : (
                <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <CallMetrics metrics={data.metrics} />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sentiment Graph - Full width on smaller screens */}
        <div className="lg:col-span-2">
          <SentimentGraph sentimentData={data.sentimentData} />
        </div>

        {/* Transcript */}
        <div className="lg:col-span-1">
          <TranscriptViewer transcript={data.transcript} />
        </div>

        {/* Coaching Card */}
        <div className="lg:col-span-1">
          <CoachingCard coaching={data.coaching} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
