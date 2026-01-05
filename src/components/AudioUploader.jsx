import { useState, useRef } from 'react';
import { generateMockAnalysis } from '../utils/mockAnalysis';

function AudioUploader({ onAnalysisComplete, isProcessing, setIsProcessing }) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [processingStage, setProcessingStage] = useState('');
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    const validTypes = ['audio/mp3', 'audio/wav', 'audio/mpeg', 'audio/ogg', 'audio/webm', 'audio/m4a', 'audio/x-m4a'];
    const extension = file.name.split('.').pop().toLowerCase();
    const validExtensions = ['mp3', 'wav', 'ogg', 'webm', 'm4a', 'aac'];

    if (validTypes.includes(file.type) || validExtensions.includes(extension)) {
      setSelectedFile(file);
    } else {
      alert('Please upload a valid audio file (MP3, WAV, OGG, WebM, M4A)');
    }
  };

  const processAudio = async () => {
    if (!selectedFile) return;

    setIsProcessing(true);

    // Simulate processing stages
    const stages = [
      { text: 'Uploading audio file...', duration: 800 },
      { text: 'Transcribing audio with AI...', duration: 1500 },
      { text: 'Identifying speakers (diarization)...', duration: 1200 },
      { text: 'Analyzing sentiment patterns...', duration: 1000 },
      { text: 'Generating coaching insights...', duration: 1000 },
      { text: 'Finalizing analysis...', duration: 500 },
    ];

    for (const stage of stages) {
      setProcessingStage(stage.text);
      await new Promise(resolve => setTimeout(resolve, stage.duration));
    }

    // Generate mock analysis data
    const analysisData = generateMockAnalysis(selectedFile.name);
    onAnalysisComplete(analysisData);
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-white mb-4">
          Transform Your Sales Calls Into
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"> Actionable Insights</span>
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Upload a sales call recording and get instant AI-powered analysis including speaker diarization,
          sentiment tracking, and personalized coaching recommendations.
        </p>
      </div>

      {/* Upload Area */}
      {!isProcessing ? (
        <div
          className={`relative border-2 border-dashed rounded-2xl p-12 transition-all duration-200 ${
            dragActive
              ? 'border-indigo-500 bg-indigo-500/10'
              : selectedFile
              ? 'border-green-500/50 bg-green-500/5'
              : 'border-slate-600 hover:border-slate-500 bg-slate-800/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            onChange={handleChange}
            className="hidden"
          />

          <div className="text-center">
            {selectedFile ? (
              <>
                <div className="w-20 h-20 mx-auto mb-6 bg-green-500/20 rounded-2xl flex items-center justify-center">
                  <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                  </svg>
                </div>
                <p className="text-white font-semibold text-lg mb-2">{selectedFile.name}</p>
                <p className="text-slate-400 text-sm mb-6">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </p>
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => setSelectedFile(null)}
                    className="px-6 py-3 text-sm font-medium text-slate-300 hover:text-white bg-slate-700 hover:bg-slate-600 rounded-xl transition-colors"
                  >
                    Choose Different File
                  </button>
                  <button
                    onClick={processAudio}
                    className="px-8 py-3 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-xl transition-all shadow-lg shadow-indigo-500/25"
                  >
                    Analyze Call
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="w-20 h-20 mx-auto mb-6 bg-slate-700 rounded-2xl flex items-center justify-center">
                  <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <p className="text-white font-semibold text-lg mb-2">
                  Drop your sales call recording here
                </p>
                <p className="text-slate-400 text-sm mb-6">
                  Supports MP3, WAV, M4A, OGG, WebM • Max 100MB
                </p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-8 py-3 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-xl transition-all shadow-lg shadow-indigo-500/25"
                >
                  Browse Files
                </button>
              </>
            )}
          </div>
        </div>
      ) : (
        /* Processing State */
        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-12">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-8 relative">
              <div className="absolute inset-0 rounded-full border-4 border-slate-700"></div>
              <div className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
              <div className="absolute inset-3 rounded-full bg-slate-800 flex items-center justify-center">
                <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
            </div>
            <p className="text-white font-semibold text-xl mb-2">Processing Your Call</p>
            <p className="text-indigo-400 text-sm animate-pulse">{processingStage}</p>
          </div>
        </div>
      )}

      {/* Features */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
          <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="font-semibold text-white mb-2">Speaker Diarization</h3>
          <p className="text-sm text-slate-400">AI identifies and separates speakers for clear conversation flow</p>
        </div>

        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
          <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 className="font-semibold text-white mb-2">Sentiment Analysis</h3>
          <p className="text-sm text-slate-400">Track engagement and emotional tone throughout the call</p>
        </div>

        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
          <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h3 className="font-semibold text-white mb-2">AI Coaching</h3>
          <p className="text-sm text-slate-400">Get actionable insights on strengths and improvement areas</p>
        </div>
      </div>
    </div>
  );
}

export default AudioUploader;
