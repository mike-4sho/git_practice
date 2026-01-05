import { useState } from 'react';

function TranscriptViewer({ transcript }) {
  const [filter, setFilter] = useState('all');
  const [expandedSegment, setExpandedSegment] = useState(null);

  const filteredTranscript = filter === 'all'
    ? transcript
    : transcript.filter(item => item.speaker === filter);

  const getSpeakerColor = (speaker) => {
    return speaker === 'Salesperson'
      ? 'from-indigo-500 to-purple-500'
      : 'from-emerald-500 to-teal-500';
  };

  const getSpeakerBg = (speaker) => {
    return speaker === 'Salesperson'
      ? 'bg-indigo-500/10 border-indigo-500/30'
      : 'bg-emerald-500/10 border-emerald-500/30';
  };

  const getSentimentIcon = (sentiment) => {
    if (sentiment >= 0.6) {
      return (
        <span className="text-green-400" title="Positive sentiment">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-.464 5.535a1 1 0 10-1.415-1.414 3 3 0 01-4.242 0 1 1 0 00-1.415 1.414 5 5 0 007.072 0z" clipRule="evenodd" />
          </svg>
        </span>
      );
    } else if (sentiment >= 0.4) {
      return (
        <span className="text-yellow-400" title="Neutral sentiment">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-7 4a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
          </svg>
        </span>
      );
    } else {
      return (
        <span className="text-red-400" title="Negative sentiment">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-3.536 6.536a1 1 0 10-1.414 1.414 3 3 0 004.242 0 1 1 0 10-1.414-1.414 1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </span>
      );
    }
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-slate-700/50 flex-shrink-0">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Diarized Transcript
          </h3>
          <span className="text-xs text-slate-500">{transcript.length} segments</span>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              filter === 'all'
                ? 'bg-slate-600 text-white'
                : 'bg-slate-700/50 text-slate-400 hover:text-white'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('Salesperson')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              filter === 'Salesperson'
                ? 'bg-indigo-500/30 text-indigo-300'
                : 'bg-slate-700/50 text-slate-400 hover:text-indigo-300'
            }`}
          >
            Salesperson
          </button>
          <button
            onClick={() => setFilter('Customer')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              filter === 'Customer'
                ? 'bg-emerald-500/30 text-emerald-300'
                : 'bg-slate-700/50 text-slate-400 hover:text-emerald-300'
            }`}
          >
            Customer
          </button>
        </div>
      </div>

      {/* Transcript Content */}
      <div className="p-4 space-y-3 overflow-y-auto max-h-[500px] flex-1">
        {filteredTranscript.map((item, index) => (
          <div
            key={index}
            className={`rounded-xl border p-3 transition-all cursor-pointer ${getSpeakerBg(item.speaker)} ${
              expandedSegment === index ? 'ring-2 ring-indigo-500/50' : ''
            }`}
            onClick={() => setExpandedSegment(expandedSegment === index ? null : index)}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${getSpeakerColor(item.speaker)}`}></div>
                <span className={`text-xs font-semibold ${
                  item.speaker === 'Salesperson' ? 'text-indigo-300' : 'text-emerald-300'
                }`}>
                  {item.speaker}
                </span>
                <span className="text-xs text-slate-500">{item.timestamp}</span>
              </div>
              <div className="flex items-center gap-2">
                {getSentimentIcon(item.sentiment)}
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{item.text}</p>

            {expandedSegment === index && (
              <div className="mt-3 pt-3 border-t border-slate-600/30">
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span>Confidence: {Math.round(item.confidence * 100)}%</span>
                  <span>Sentiment: {Math.round(item.sentiment * 100)}%</span>
                  {item.keywords && (
                    <span>Keywords: {item.keywords.join(', ')}</span>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TranscriptViewer;
