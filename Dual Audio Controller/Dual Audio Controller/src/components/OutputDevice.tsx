import { Headphones, Speaker, Monitor, Wifi, WifiOff } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface OutputDeviceProps {
  device: {
    id: number;
    name: string;
    type: string;
    isConnected: boolean;
  };
}

const OutputDevice = ({ device }: OutputDeviceProps) => {
  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'headphones':
        return <Headphones className="h-5 w-5 text-audio-primary" />;
      case 'speakers':
        return <Speaker className="h-5 w-5 text-audio-secondary" />;
      case 'monitor':
        return <Monitor className="h-5 w-5 text-blue-400" />;
      default:
        return <Speaker className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <Card className={`bg-audio-card/30 border-audio-muted/20 transition-all duration-300 ${
      device.isConnected ? 'ring-2 ring-audio-secondary/50' : ''
    }`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {getDeviceIcon(device.type)}
            <div>
              <h3 className="font-medium text-white">{device.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                {device.isConnected ? (
                  <Wifi className="h-3 w-3 text-green-400" />
                ) : (
                  <WifiOff className="h-3 w-3 text-red-400" />
                )}
                <span className="text-sm text-audio-muted">
                  {device.isConnected ? 'Connected' : 'Disconnected'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge 
              variant={device.isConnected ? 'default' : 'secondary'}
              className={device.isConnected 
                ? 'bg-green-500/20 text-green-400 border-green-500/30' 
                : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
              }
            >
              {device.isConnected ? 'Active' : 'Inactive'}
            </Badge>
            
            <Button
              variant="ghost"
              size="sm"
              className="hover:bg-audio-muted/20 text-audio-primary hover:text-white"
            >
              {device.isConnected ? 'Disconnect' : 'Connect'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default OutputDevice;
