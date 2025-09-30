#!/bin/bash

# Seat Mapping Plugin Installation Script

echo "🎯 Installing Seat Mapping Plugin dependencies..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

# Install dependencies
echo "📦 Installing npm dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
else
    echo "❌ Failed to install dependencies."
    exit 1
fi

# Build assets
echo "🔨 Building assets..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Assets built successfully!"
    echo ""
    echo "🎉 Installation complete!"
    echo ""
    echo "Next steps:"
    echo "1. Activate the plugin in WordPress admin"
    echo "2. Go to 'Seat Mapping' menu to create your first layout"
    echo "3. Use the shortcode [seat_booking] on any page to display the booking interface"
    echo ""
    echo "For development, run: npm run start"
else
    echo "❌ Failed to build assets."
    exit 1
fi

