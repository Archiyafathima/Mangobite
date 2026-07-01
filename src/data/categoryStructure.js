// Category structure for navbar mega menu dropdowns
const categoryStructure = {
  'Web Themes & Templates': {
    icon: '🎨',
    subcategories: {
      'Platforms': {
        items: ['All Items', 'WordPress', 'Elementor', 'HTML', 'Shopify', 'Jamstack']
      },
      'Categories': {
        items: ['CMS', 'eCommerce', 'Marketing']
      },
      'Resources': {
        items: ['Hosting', 'UI Templates', 'Plugins', 'More']
      }
    }
  },
  'Code': {
    icon: '💻',
    subcategories: {
      'Web Scripts': {
        items: ['All Items', 'PHP Scripts', 'JavaScript', 'CSS', 'HTML5']
      },
      'Solutions': {
        items: ['WordPress', 'eCommerce', 'Mobile', 'AI Tools']
      },
      'Tools & More': {
        items: ['WP Themes', 'Plugins', 'Mockup Generator', 'More']
      }
    }
  },
  'Video': {
    icon: '📹',
    subcategories: {
      'Video Editors': {
        items: ['All Items', 'After Effects', 'Premiere Pro', 'Apple Motion', 'DaVinci Resolve']
      },
      'Motion & Footage': {
        items: ['Motion Graphics', 'Stock Footage']
      },
      'Tools & More': {
        items: ['Add Ons', 'Video Maker', 'More']
      }
    }
  },
  'Audio': {
    icon: '🎧',
    subcategories: {
      'Music': {
        items: ['All Items', 'Music', 'Music Packs', 'Music Kits']
      },
      'Sound Effects': {
        items: ['Logos & Idents', 'Sound Effects']
      },
      'Tools': {
        items: ['Video Maker']
      }
    }
  },
  'Graphics': {
    icon: '🖼️',
    subcategories: {
      'Design': {
        items: ['All Items', 'Graphics', 'Print', 'Web Elements']
      },
      'Assets': {
        items: ['Vectors', 'Presentations', 'Icons', 'Fonts', 'Logos']
      },
      'Tools & More': {
        items: ['Add-ons', 'Design Maker', 'More']
      }
    }
  },
  'Photos': {
    icon: '📸',
    subcategories: {
      'Nature & Business': {
        items: ['All Items', 'Animals', 'Architecture', 'Business', 'Food']
      },
      'Lifestyle & Tech': {
        items: ['Health', 'Sports', 'People', 'Technology', 'Travel']
      },
      'Tools': {
        items: ['Video Footage', 'Mockup Generator']
      }
    }
  },
  '3D Files': {
    icon: '🧊',
    subcategories: {
      'Models': {
        items: ['All Items', '3D Models', 'Cars', 'Base Meshes']
      },
      'Rendering': {
        items: ['HDRI Images', 'CG Textures', 'Materials & Shaders']
      },
      'Tools & More': {
        items: ['Scripts & Plugins', 'More']
      }
    }
  },
  'App Studio': {
    icon: '📱',
    subcategories: {
      'Mobile Apps': {
        items: ['All Items', 'Games', 'Utilities', 'AI Tools', 'Marketplace']
      },
      'Educational app': {  
        items: ['Training', 'Exam app', 'Tution app', 'Informative app']
      },
      'More': {
        items: ['Gaming app' ,'Toys section', 'Babies section', 'Fruit section', 'Spiritual section']
      }
    }
  },
  'Hot Sales': {
    icon: '🔥',
    subcategories: {
      'Top Deals': {
        items: ['All Items', 'Limited Time Offers', 'Bestsellers']
      },
      'Featured Categories': {
        items: ['WordPress Themes', 'Scripts', 'Video Templates']
      }
    }
  },
  'AI Tools & Unlimited Stock Assets': {
    icon: '🤖',
    subcategories: {}
  }
};

// Function to get products by subcategory
export const getProductsBySubcategory = (products, category, subcategory, subtype = null) => {
  return Object.values(products).filter(product => {
    const categoryMatch = product.category === category;
    const subcategoryMatch = !subcategory || product.subcategory === subcategory;
    const subtypeMatch = !subtype || product.subtype === subtype;
    return categoryMatch && subcategoryMatch && subtypeMatch;
  });
};

// Function to get all categories with product counts
export const getCategoriesWithCounts = (products) => {
  const counts = {};
  Object.values(products).forEach(product => {
    const key = `${product.category}|${product.subcategory}|${product.subtype || 'all'}`;
    counts[key] = (counts[key] || 0) + 1;
  });
  return counts;
};

export default categoryStructure;