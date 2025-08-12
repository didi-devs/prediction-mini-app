import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import { Button, Card, Select, Input, Textarea, Badge, Alert } from './ui';

interface AIEvent {
  title: string;
  description: string;
  category: string;
  deadline: number;
  oracleCategory: string;
  dataSource: string;
  apiEndpoint: string;
  dataPath: string;
  threshold?: number;
}

interface AIEventGeneratorProps {
  onEventGenerated?: (events: AIEvent[]) => void;
  onEventCreated?: (result: any) => void;
}

export const AIEventGenerator: React.FC<AIEventGeneratorProps> = ({
  onEventGenerated,
  onEventCreated
}) => {
  const { address, isConnected } = useAccount();
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [maxEvents, setMaxEvents] = useState<number>(3);
  const [generatedEvents, setGeneratedEvents] = useState<AIEvent[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');

  const categories = [
    { value: '', label: 'All Categories' },
    { value: 'football', label: '⚽ Football' },
    { value: 'crypto', label: '₿ Crypto' },
    { value: 'defi', label: '🏦 DeFi' }
  ];

  const generateEvents = async () => {
    if (!isConnected) {
      setError('Please connect your wallet first');
      return;
    }

    setIsGenerating(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          category: selectedCategory || undefined
        }),
      });

      const result = await response.json();

      if (result.success) {
        setGeneratedEvents(result.events);
        setSuccess(`Generated ${result.count} events successfully!`);
        onEventGenerated?.(result.events);
      } else {
        setError(result.error || 'Failed to generate events');
      }
    } catch (err) {
      setError('Failed to connect to AI service');
    } finally {
      setIsGenerating(false);
    }
  };

  const createEvents = async () => {
    if (!isConnected) {
      setError('Please connect your wallet first');
      return;
    }

    if (generatedEvents.length === 0) {
      setError('No events to create. Generate events first.');
      return;
    }

    setIsCreating(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/ai/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          category: selectedCategory || undefined,
          maxEvents: maxEvents
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSuccess(`Created ${result.count} events on blockchain!`);
        setGeneratedEvents([]);
        onEventCreated?.(result);
      } else {
        setError(result.error || 'Failed to create events');
      }
    } catch (err) {
      setError('Failed to create events on blockchain');
    } finally {
      setIsCreating(false);
    }
  };

  const formatDeadline = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleString();
  };

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'football': return '⚽';
      case 'crypto': return '₿';
      case 'defi': return '🏦';
      default: return '📊';
    }
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-2xl font-bold mb-4">🤖 AI Event Generator</h2>
        <p className="text-gray-600 mb-6">
          Automatically generate prediction events using AI and real-time data from football matches, 
          crypto prices, and DeFi protocols.
        </p>

        {error && (
          <Alert variant="destructive" className="mb-4">
            {error}
          </Alert>
        )}

        {success && (
          <Alert className="mb-4">
            {success}
          </Alert>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <Select
              value={selectedCategory}
              onValueChange={setSelectedCategory}
            >
              {categories.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Max Events</label>
            <Input
              type="number"
              min="1"
              max="10"
              value={maxEvents}
              onChange={(e) => setMaxEvents(Number(e.target.value))}
              placeholder="3"
            />
          </div>

          <div className="flex items-end">
            <Button
              onClick={generateEvents}
              disabled={isGenerating || !isConnected}
              className="w-full"
            >
              {isGenerating ? 'Generating...' : 'Generate Events'}
            </Button>
          </div>
        </div>

        {generatedEvents.length > 0 && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">
                Generated Events ({generatedEvents.length})
              </h3>
              <Button
                onClick={createEvents}
                disabled={isCreating || !isConnected}
                variant="outline"
              >
                {isCreating ? 'Creating...' : 'Create on Blockchain'}
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {generatedEvents.slice(0, maxEvents).map((event, index) => (
                <Card key={index} className="p-4 border-l-4 border-blue-500">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xl">
                          {getCategoryIcon(event.category)}
                        </span>
                        <Badge variant="secondary">
                          {event.category.toUpperCase()}
                        </Badge>
                        <Badge variant="outline">
                          {event.dataSource}
                        </Badge>
                      </div>
                      
                      <h4 className="font-semibold text-lg mb-2">
                        {event.title}
                      </h4>
                      
                      <p className="text-gray-600 mb-3">
                        {event.description}
                      </p>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Deadline:</span>
                          <br />
                          <span className="text-gray-600">
                            {formatDeadline(event.deadline)}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium">Oracle:</span>
                          <br />
                          <span className="text-gray-600">
                            {event.oracleCategory}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {!isConnected && (
          <Alert className="mt-4">
            <span className="font-medium">Wallet Required</span>
            <br />
            Please connect your wallet to generate and create AI events.
          </Alert>
        )}
      </Card>
    </div>
  );
};
