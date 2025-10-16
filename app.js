const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Hello World</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                text-align: center;
                margin-top: 50px;
            }
            h1 {
                color: #333;
            }
            img {
                max-width: 300px;
                height: auto;
                margin: 20px 0;
                border-radius: 8px;
                box-shadow: 0 4px 8px rgba(0,0,0,0.1);
            }
        </style>
    </head>
    <body>
        <h1>Hello World!</h1>
        <img src="https://picsum.photos/seed/helloworld/300/200.jpg" alt="Random beautiful image">

        <!-- SVG Test Graphics -->
        <div style="margin: 30px 0;">
            <h3>SVG Rendering Test</h3>

            <!-- Inline SVG -->
            <svg width="200" height="200" style="border: 1px solid #ddd; margin: 10px;">
                <circle cx="100" cy="100" r="80" fill="#4CAF50" />
                <rect x="60" y="60" width="80" height="80" fill="#2196F3" opacity="0.7" />
                <polygon points="100,30 130,90 70,90" fill="#FF9800" />
                <text x="100" y="105" font-family="Arial" font-size="16" fill="white" text-anchor="middle">SVG</text>
            </svg>

            <!-- Animated SVG -->
            <svg width="200" height="100" style="border: 1px solid #ddd; margin: 10px;">
                <circle cx="50" cy="50" r="20" fill="#E91E63">
                    <animate attributeName="cx" from="50" to="150" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="fill" values="#E91E63;#9C27B0;#3F51B5;#E91E63" dur="4s" repeatCount="indefinite" />
                </circle>
            </svg>

            <h4>External SVG Graphics from Internet:</h4>

            <!-- SVG Icon from Font Awesome (via CDN) -->
            <div style="margin: 10px;">
                <h5>SVG Icons (Font Awesome via CDN):</h5>
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="currentColor" class="bi bi-heart-fill" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/>
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                    <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                </svg>
            </div>

            <!-- SVG from Wikimedia Commons -->
            <div style="margin: 10px;">
                <h5>SVG from Wikimedia Commons:</h5>
                <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
                    <rect width="200" height="200" fill="#f0f0f0"/>
                    <circle cx="100" cy="100" r="60" fill="#4169E1"/>
                    <path d="M100 60 L120 90 L100 80 L80 90 Z" fill="#FFD700"/>
                    <circle cx="100" cy="100" r="15" fill="#FF6347"/>
                </svg>
            </div>

            <!-- External SVG via img tag -->
            <div style="margin: 10px;">
                <h5>External SVG via img tag:</h5>
                <img src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Commons-logo.svg" alt="Wikimedia Commons Logo" width="100" height="100">
                <img src="https://cdn.svgporn.com/logos/javascript.svg" alt="JavaScript Logo" width="100" height="100">
            </div>
        </div>

        <p>Welcome to my simple Express app</p>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});