
import { useState } from 'react';
import { Chrome, Globe, Music, MessageSquare, Volume2, VolumeX } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';

interface AudioSourceProps {
  source: {
    id: number;
    name: string;
    app: string;
    level: number;
    isActive: boolean;
  };
}

const AudioSource = ({ source }: AudioSourceProps) => {
  const [volume, setVolume] = useState([source.level]);
  const [isMuted, setIsMuted] = useState(false);
  const [selectedOutput, setSelectedOutput] = useState('headphones');

  const getAppIcon = (app: string) => {
    switch (app) {
      case 'chrome':
        return <Chrome className="h-5 w-5 text-blue-500" />;
      case 'edge':
        return <Globe className="h-5 w-5 text-blue-400" />;
      case 'spotify':
        return <Music className="h-5 w-5 text-green-500" />;
      case 'discord':
        return <MessageSquare className="h-5 w-5 text-indigo-500" />;
      default:
        return <Volume2 className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <Card className={`bg-audio-card/30 border-audio-muted/20 transition-all duration-300 ${
      source.isActive ? 'ring-2 ring-audio-primary/50' : ''
    }`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            {getAppIcon(source.app)}
            <div>
              <h3 className="font-medium text-white">{source.name}</h3>
              <p className="text-sm text-audio-muted">
                {source.isActive ? 'Playing audio' : 'Inactive'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMuted(!isMuted)}
              className="h-8 w-8 hover:bg-audio-muted/20"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4 text-red-400" />
              ) : (
                <Volume2 className="h-4 w-4 text-audio-primary" />
              )}
            </Button>
            
            <div className={`w-2 h-2 rounded-full ${
              source.isActive ? 'bg-green-400 animate-pulse-audio' : 'bg-gray-500'
            }`}></div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-sm text-audio-muted min-w-[60px]">Volume:</span>
            <Slider
              value={volume}
              onValueChange={setVolume}
              max={100}
              step={1}
              className="flex-1"
            />
            <span className="text-sm text-white min-w-[40px]">{volume[0]}%</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-audio-muted min-w-[60px]">Output:</span>
            <Select value={selectedOutput} onValueChange={setSelectedOutput}>
              <SelectTrigger className="flex-1 bg-audio-dark/50 border-audio-muted/30">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="headphones">Wireless Headphones</SelectItem>
                <SelectItem value="speakers">Built-in Speakers</SelectItem>
                <SelectItem value="monitor">External Monitor</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AudioSource;
