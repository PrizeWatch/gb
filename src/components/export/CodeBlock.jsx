import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Clipboard, Check } from 'lucide-react';

export default function CodeBlock({ title, code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden my-6">
      <div className="flex justify-between items-center p-4 bg-gray-900 border-b border-gray-700">
        <h3 className="font-mono text-lg text-yellow-400">{title}</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="text-gray-300 hover:bg-gray-700 hover:text-white"
        >
          {copied ? (
            <Check className="w-4 h-4 text-green-400" />
          ) : (
            <Clipboard className="w-4 h-4" />
          )}
          <span className="ml-2">{copied ? 'Másolva!' : 'Másolás'}</span>
        </Button>
      </div>
      <pre className="p-4 text-sm text-white overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
}