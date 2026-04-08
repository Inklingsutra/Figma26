import { useState } from 'react';
import { AudioVisualizer } from './components/AudioVisualizer';
import { useAudioAnalyzer } from './hooks/useAudioAnalyzer';
import { Button } from './components/ui/button';
import { Slider } from './components/ui/slider';
import { Switch } from './components/ui/switch';
import { Label } from './components/ui/label';
import { Play, Pause, StopCircle, Settings, X, Upload, Music } from 'lucide-react';

export default function App() {
  const { 
    audioData, 
    isPlaying, 
    audioFile,
    duration,
    currentTime,
    loadAudioFile, 
    play, 
    pause,
    stop,
    seek,
    error 
  } = useAudioAnalyzer(2048);
  const [showControls, setShowControls] = useState(true);
  const [sensitivity, setSensitivity] = useState(1.5);
  const [complexity, setComplexity] = useState(0.5);
  const [particleCount, setParticleCount] = useState(5000);
  const [symmetry, setSymmetry] = useState(true);
  const [color1, setColor1] = useState('#1a1a3a');
  const [color2, setColor2] = useState('#3a3a6a');
  const [color3, setColor3] = useState('#5a5a9a');

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('audio/')) {
      loadAudioFile(file);
    }
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      <AudioVisualizer
        audioData={audioData}
        isActive={isPlaying}
        sensitivity={sensitivity}
        complexity={complexity}
        particleCount={particleCount}
        color1={color1}
        color2={color2}
        color3={color3}
        symmetry={symmetry}
      />

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10 bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex items-center gap-3">
          <h1 className="text-white text-2xl font-bold tracking-tight">Audio Reactive Visualizer</h1>
          {isPlaying && (
            <div className="flex gap-3 items-center text-sm">
              {audioData.bpm > 0 && (
                <div className="flex items-center gap-2 text-white/90">
                  <div 
                    className={`w-3 h-3 rounded-full transition-all ${
                      audioData.onBeat ? 'bg-green-400 scale-150' : 'bg-green-600 scale-100'
                    }`}
                  />
                  <span className="font-mono font-bold">{audioData.bpm} BPM</span>
                </div>
              )}
              <div className="flex gap-1 items-center text-white/70">
                <div 
                  className="w-1 bg-red-500 rounded transition-all" 
                  style={{ height: `${audioData.kick * 30 + 4}px` }} 
                  title="Kick"
                />
                <div 
                  className="w-1 bg-blue-500 rounded transition-all" 
                  style={{ height: `${audioData.bass * 20 + 4}px` }}
                  title="Bass"
                />
                <div 
                  className="w-1 bg-purple-500 rounded transition-all" 
                  style={{ height: `${audioData.mid * 20 + 4}px` }}
                  title="Mid"
                />
                <div 
                  className="w-1 bg-pink-500 rounded transition-all" 
                  style={{ height: `${audioData.treble * 20 + 4}px` }}
                  title="Treble"
                />
              </div>
              <span className="text-white/70">PLAYING</span>
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => setShowControls(!showControls)}
            variant="outline"
            size="lg"
          >
            {showControls ? <X className="w-4 h-4" /> : <Settings className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      {/* Audio controls */}
      {audioFile && (
        <div className="absolute top-20 left-4 right-4 z-10 max-w-2xl mx-auto">
          <div className="bg-black/60 backdrop-blur-md rounded-lg p-4 border border-white/10">
            <div className="flex items-center gap-4 mb-3">
              <div className="flex-1">
                <p className="text-white font-medium truncate">{audioFile.name}</p>
                <p className="text-white/60 text-sm">{formatTime(currentTime)} / {formatTime(duration)}</p>
              </div>
            </div>
            
            {/* Progress bar */}
            <div className="mb-3">
              <input
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime}
                onChange={(e) => seek(Number(e.target.value))}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider-thumb"
                style={{
                  background: `linear-gradient(to right, rgb(59, 130, 246) 0%, rgb(59, 130, 246) ${(currentTime / duration) * 100}%, rgba(255,255,255,0.2) ${(currentTime / duration) * 100}%, rgba(255,255,255,0.2) 100%)`
                }}
              />
            </div>
            
            {/* Playback controls */}
            <div className="flex justify-center gap-2">
              <Button
                onClick={handlePlayPause}
                variant="default"
                size="lg"
                className="gap-2"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-5 h-5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    Play
                  </>
                )}
              </Button>
              <Button
                onClick={stop}
                variant="outline"
                size="lg"
                className="gap-2"
              >
                <StopCircle className="w-5 h-5" />
                Stop
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Control panel */}
      {showControls && (
        <div className="absolute bottom-0 left-0 right-0 p-6 z-10 bg-gradient-to-t from-black/90 to-transparent backdrop-blur-sm">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Sensitivity */}
            <div className="space-y-2">
              <Label className="text-white">Sensitivity: {sensitivity.toFixed(1)}x</Label>
              <Slider
                value={[sensitivity]}
                onValueChange={(val) => setSensitivity(val[0])}
                min={0.1}
                max={3}
                step={0.1}
                className="w-full"
              />
            </div>

            {/* Complexity */}
            <div className="space-y-2">
              <Label className="text-white">Complexity: {complexity.toFixed(2)}</Label>
              <Slider
                value={[complexity]}
                onValueChange={(val) => setComplexity(val[0])}
                min={0}
                max={1}
                step={0.01}
                className="w-full"
              />
            </div>

            {/* Particle Count */}
            <div className="space-y-2">
              <Label className="text-white">Particles: {particleCount}</Label>
              <Slider
                value={[particleCount]}
                onValueChange={(val) => setParticleCount(Math.round(val[0]))}
                min={1000}
                max={10000}
                step={500}
                className="w-full"
              />
            </div>

            {/* Color 1 */}
            <div className="space-y-2">
              <Label className="text-white">Primary Color</Label>
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  value={color1}
                  onChange={(e) => setColor1(e.target.value)}
                  className="w-12 h-10 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={color1}
                  onChange={(e) => setColor1(e.target.value)}
                  className="flex-1 px-3 py-2 bg-white/10 text-white rounded border border-white/20"
                />
              </div>
            </div>

            {/* Color 2 */}
            <div className="space-y-2">
              <Label className="text-white">Secondary Color</Label>
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  value={color2}
                  onChange={(e) => setColor2(e.target.value)}
                  className="w-12 h-10 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={color2}
                  onChange={(e) => setColor2(e.target.value)}
                  className="flex-1 px-3 py-2 bg-white/10 text-white rounded border border-white/20"
                />
              </div>
            </div>

            {/* Color 3 */}
            <div className="space-y-2">
              <Label className="text-white">Accent Color</Label>
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  value={color3}
                  onChange={(e) => setColor3(e.target.value)}
                  className="w-12 h-10 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={color3}
                  onChange={(e) => setColor3(e.target.value)}
                  className="flex-1 px-3 py-2 bg-white/10 text-white rounded border border-white/20"
                />
              </div>
            </div>

            {/* Symmetry */}
            <div className="flex items-center justify-between space-x-2">
              <Label className="text-white">Symmetric Fractals</Label>
              <Switch checked={symmetry} onCheckedChange={setSymmetry} />
            </div>
          </div>
        </div>
      )}

      {/* Info overlay when no file loaded */}
      {!audioFile && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center space-y-6 p-8 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 pointer-events-auto max-w-md">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <Music className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-white text-xl mb-2">Upload Your Music</h2>
              <p className="text-white/60 text-sm">
                Experience real-time fractal patterns and particles that dance to your music
              </p>
            </div>
            <label className="inline-block">
              <input
                type="file"
                accept="audio/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <div className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg cursor-pointer transition-all flex items-center gap-2 justify-center font-medium">
                <Upload className="w-5 h-5" />
                Choose Audio File
              </div>
            </label>
            <p className="text-white/40 text-xs">
              Supports MP3, WAV, OGG, and other audio formats
            </p>
          </div>
        </div>
      )}

      {/* Error notification */}
      {error && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-20 max-w-md pointer-events-auto">
          <div className="bg-red-500/90 backdrop-blur-sm text-white p-4 rounded-lg shadow-lg flex items-start gap-3 border border-red-400">
            <div className="flex-1">
              <p className="font-semibold mb-1">Error</p>
              <p className="text-sm text-white/90">{error}</p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}