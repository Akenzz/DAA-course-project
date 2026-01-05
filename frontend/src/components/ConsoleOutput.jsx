import React, { useState } from 'react';
import { Terminal, ChevronDown, ChevronUp } from 'lucide-react';
import './ConsoleOutput.css';

function ConsoleOutput({ output, result }) {
    const [isExpanded, setIsExpanded] = useState(true);

    if (!output) return null;

    const transformedOutput = output.split('\n').map(line => {
        if (line.startsWith('NEAREST_CAB:') && result?.nearestCabOriginalId) {
            return `NEAREST_CAB:${result.nearestCabOriginalId}`;
        }
        if (line.startsWith('PATH:') && result?.nearestCabOriginalId) {
            return `PATH:User->Cab ${result.nearestCabOriginalId}`;
        }
        if (line.startsWith('ALL_CABS:') && result?.allCabs) {
            const cabsStr = result.allCabs
                .map(cab => `${cab.originalId},${cab.distance.toFixed(3)}`)
                .join(';');
            return `ALL_CABS:${cabsStr};`;
        }
        return line;
    }).join('\n');

    return (
        <div className="card console-output">
            <div className="console-header" onClick={() => setIsExpanded(!isExpanded)}>
                <div className="console-title">
                    <Terminal className="icon-md" />
                    <h3>Console Output</h3>
                </div>
                <button className="expand-btn">
                    {isExpanded ? <ChevronUp className="icon-md" /> : <ChevronDown className="icon-md" />}
                </button>
            </div>

            {isExpanded && (
                <div className="console-content">
                    <div className="console-controls">
                        <div className="console-dots">
                            <span className="dot red"></span>
                            <span className="dot yellow"></span>
                            <span className="dot green"></span>
                        </div>
                        <span className="console-label">C++ Program Output</span>
                    </div>
                    <pre className="console-text">
                        {transformedOutput.split('\n').map((line, index) => (
                            <div key={index} className="console-line">
                                <span className="line-number">{String(index + 1).padStart(2, '0')}</span>
                                <span className="line-content">{line || ' '}</span>
                            </div>
                        ))}
                    </pre>
                </div>
            )}
        </div>
    );
}

export default ConsoleOutput;
