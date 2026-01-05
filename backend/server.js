const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

const cppDir = path.join(__dirname, '..', 'cpp');
const cppFile = path.join(cppDir, 'dijkstra.cpp');
const exeFile = path.join(cppDir, 'dijkstra.exe');

function compileCpp() {
    return new Promise((resolve, reject) => {
        const compileCmd = `g++ "${cppFile}" -o "${exeFile}" -std=c++17`;

        exec(compileCmd, (error, stdout, stderr) => {
            if (error) {
                console.error('Compilation error:', stderr);
                reject(error);
            } else {
                console.log('✓ C++ code compiled successfully');
                resolve();
            }
        });
    });
}

function parseCppOutput(output) {
    const lines = output.trim().split('\n');
    const result = {};

    lines.forEach(line => {
        if (line.startsWith('NEAREST_CAB:')) {
            result.nearestCab = parseInt(line.split(':')[1]);
        } else if (line.startsWith('DISTANCE:')) {
            result.distance = parseFloat(line.split(':')[1]);
        } else if (line.startsWith('PATH:')) {
            result.path = line.split(':')[1].split('->').map(n => parseInt(n));
        } else if (line.startsWith('ALL_CABS:')) {
            const cabsData = line.split(':')[1].split(';');
            result.allCabs = cabsData.map(cab => {
                const [id, dist] = cab.split(',');
                return { id: parseInt(id), distance: parseFloat(dist) };
            });
        }
    });

    return result;
}

app.post('/api/find-nearest-cab', async (req, res) => {
    const startTime = Date.now();

    try {
        const { userLocation, cabs } = req.body;

        if (!userLocation || !userLocation.latitude || !userLocation.longitude) {
            return res.status(400).json({ error: 'Invalid user location' });
        }

        if (!cabs || cabs.length === 0) {
            return res.status(400).json({ error: 'No cabs provided' });
        }

        let input = `${userLocation.latitude} ${userLocation.longitude}\n`;
        input += `${cabs.length}\n`;
        cabs.forEach(cab => {
            input += `${cab.latitude} ${cab.longitude}\n`;
        });

        const execPromise = new Promise((resolve, reject) => {
            const process = exec(`"${exeFile}"`, (error, stdout, stderr) => {
                if (error) {
                    reject({ error: error.message, stderr });
                } else {
                    resolve({ stdout, stderr });
                }
            });

            process.stdin.write(input);
            process.stdin.end();
        });

        const { stdout, stderr } = await execPromise;
        const executionTime = Date.now() - startTime;

        const result = parseCppOutput(stdout);

        result.executionTime = executionTime;
        result.userLocation = userLocation;
        result.cabs = cabs;
        result.rawOutput = stdout;

        res.json({
            success: true,
            data: result
        });

    } catch (error) {
        console.error('Error executing C++ program:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to execute algorithm',
            details: error.error || error.message,
            stderr: error.stderr
        });
    }
});

app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Cab Detection API is running',
        timestamp: new Date().toISOString()
    });
});

app.get('/api/test-compilation', async (req, res) => {
    try {
        await compileCpp();
        res.json({ success: true, message: 'C++ code compiled successfully' });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Compilation failed',
            details: error.message
        });
    }
});

async function initServer() {
    try {
        
        exec('g++ --version', (error, stdout) => {
            if (error) {
                console.error('⚠ Warning: g++ not found. Please install MinGW or GCC.');
            } else {
                console.log('✓ g++ compiler detected');
            }
        });

        await compileCpp();

        app.listen(PORT, () => {
            console.log(`\n🚀 Server running on http://localhost:${PORT}`);
            console.log(`📡 API endpoint: http://localhost:${PORT}/api/find-nearest-cab`);
            console.log(`💚 Health check: http://localhost:${PORT}/api/health\n`);
        });

    } catch (error) {
        console.error('Failed to initialize server:', error.message);
        console.log('\n⚠ Server started but C++ compilation failed.');
        console.log('Please ensure g++ is installed and accessible from command line.\n');

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT} (without C++ compilation)`);
        });
    }
}

initServer();