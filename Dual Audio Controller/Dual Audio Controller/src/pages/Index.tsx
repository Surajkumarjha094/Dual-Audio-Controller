import { useState } from 'react';
import { Volume2, Headphones, Speaker, Settings, Power } from 'lucide-react';
import AudioSource from '@/components/AudioSource';
import OutputDevice from '@/components/OutputDevice';
import AudioMeter from '@/components/AudioMeter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';

const Index = () => {
  const [isActive, setIsActive] = useState(false);
  const [audioSources] = useState([
    { id: 1, name: 'Google Chrome', app: 'chrome', level: 65, isActive: true },
    { id: 2, name: 'Microsoft Edge', app: 'edge', level: 45, isActive: true },
    { id: 3, name: 'Spotify', app: 'spotify', level: 80, isActive: false },
    { id: 4, name: 'Discord', app: 'discord', level: 30, isActive: false }
  ]);

  const [outputDevices] = useState([
    { id: 1, name: 'Wireless Headphones', type: 'headphones', isConnected: true },
    { id: 2, name: 'Built-in Speakers', type: 'speakers', isConnected: true },
    { id: 3, name: 'External Monitor', type: 'monitor', isConnected: false }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-audio-dark via-slate-900 to-audio-dark">
      {/* Animated background waves */}
      <div className="absolute inset-0 audio-wave opacity-20"></div>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-r from-audio-primary/10 to-transparent rounded-full animate-wave"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-l from-audio-secondary/10 to-transparent rounded-full animate-wave" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="relative z-10 container mx-auto p-6 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg audio-gradient">
                <Volume2 className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white">Dual Audio Controller</h1>
                <p className="text-audio-muted">Route audio from different applications to separate output devices</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-audio-muted">System Active</span>
                <Switch 
                  checked={isActive} 
                  onCheckedChange={setIsActive}
                  className="data-[state=checked]:bg-audio-primary"
                />
              </div>
              <Button variant="outline" size="icon" className="border-audio-muted hover:bg-audio-card">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Status indicator */}
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
            isActive 
              ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
              : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
          }`}>
            <Power className="h-4 w-4" />
            {isActive ? 'Audio Routing Active' : 'Audio Routing Inactive'}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Audio Sources */}
          <div className="space-y-6">
            <Card className="bg-audio-card/50 border-audio-muted/30 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Volume2 className="h-5 w-5 text-audio-primary" />
                  Audio Sources
                </CardTitle>
                <CardDescription className="text-audio-muted">
                  Applications currently playing audio
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {audioSources.map((source) => (
                  <AudioSource key={source.id} source={source} />
                ))}
              </CardContent>
            </Card>

            {/* Quick Presets */}
            <Card className="bg-audio-card/50 border-audio-muted/30 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white">Quick Presets</CardTitle>
                <CardDescription className="text-audio-muted">
                  Common audio routing configurations
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-3">
                <Button 
                  variant="outline" 
                  className="border-audio-primary/50 hover:bg-audio-primary/20 text-white"
                >
                  Gaming Setup
                </Button>
                <Button 
                  variant="outline" 
                  className="border-audio-secondary/50 hover:bg-audio-secondary/20 text-white"
                >
                  Work Mode
                </Button>
                <Button 
                  variant="outline" 
                  className="border-audio-primary/50 hover:bg-audio-primary/20 text-white"
                >
                  Music Focus
                </Button>
                <Button 
                  variant="outline" 
                  className="border-audio-secondary/50 hover:bg-audio-secondary/20 text-white"
                >
                  Stream Setup
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Output Devices */}
          <div className="space-y-6">
            <Card className="bg-audio-card/50 border-audio-muted/30 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Headphones className="h-5 w-5 text-audio-secondary" />
                  Output Devices
                </CardTitle>
                <CardDescription className="text-audio-muted">
                  Available audio output devices
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {outputDevices.map((device) => (
                  <OutputDevice key={device.id} device={device} />
                ))}
              </CardContent>
            </Card>

            {/* Audio Levels */}
            <Card className="bg-audio-card/50 border-audio-muted/30 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white">System Audio Levels</CardTitle>
                <CardDescription className="text-audio-muted">
                  Real-time audio monitoring
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <AudioMeter label="Master Volume" level={75} color="primary" />
                <AudioMeter label="Headphones" level={65} color="secondary" />
                <AudioMeter label="Speakers" level={45} color="primary" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
