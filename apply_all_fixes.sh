#!/bin/bash

echo "🚀 Applying ALL fixes to HomeMart..."

# Copy Logo component
echo "✅ Copying Logo component..."
cp /home/claude/homemart-complete/src/components/Logo.jsx src/components/

# Copy Christmas Modal
echo "✅ Copying Christmas Modal..."
cp /home/claude/homemart-complete/src/components/ChristmasModal.jsx src/components/

# Copy products database
echo "✅ Copying products database..."
cp /home/claude/homemart-complete/src/data/products.js src/data/

echo "✅ All components copied!"
echo "🎯 Now updating integration files..."

