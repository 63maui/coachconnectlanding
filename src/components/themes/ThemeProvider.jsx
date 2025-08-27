export const themes = {
  modern: {
    name: "Modern",
    heroBackground: "bg-gradient-to-br from-slate-50 to-blue-50",
    sectionBackground: "bg-white",
    footerBackground: "bg-slate-50",
    textPrimary: "text-slate-900",
    textSecondary: "text-slate-600", 
    primaryButton: "bg-[#ff9a26] hover:bg-[#fbc587] text-white",
    logoBackground: "bg-gradient-to-br from-[#ff9a26] to-[#fbc587]",
    featureIconBg: "bg-[#fbc587]/20",
    featureIcon: "text-[#ff9a26]",
    socialButton: "bg-slate-100 hover:bg-slate-200 text-slate-600",
    linkHover: "text-[#ff9a26]"
  },
  
  retro: {
    name: "Retro",
    heroBackground: "bg-gradient-to-br from-orange-50 to-red-50",
    sectionBackground: "bg-cream-50",
    footerBackground: "bg-orange-100",
    textPrimary: "text-orange-900",
    textSecondary: "text-orange-700",
    primaryButton: "bg-[#ff9a26] hover:bg-[#fbc587] text-white",
    logoBackground: "bg-gradient-to-br from-[#ff9a26] to-[#fbc587]",
    featureIconBg: "bg-[#fbc587]/20",
    featureIcon: "text-[#ff9a26]",
    socialButton: "bg-orange-200 hover:bg-orange-300 text-orange-800",
    linkHover: "text-[#ff9a26]"
  },
  
  super_mario: {
    name: "Super Mario",
    heroBackground: "bg-gradient-to-br from-red-100 to-blue-100",
    sectionBackground: "bg-yellow-50",
    footerBackground: "bg-green-100", 
    textPrimary: "text-red-700",
    textSecondary: "text-blue-700",
    primaryButton: "bg-[#ff9a26] hover:bg-[#fbc587] text-white border-4 border-[#ff9a26]",
    logoBackground: "bg-gradient-to-br from-[#ff9a26] to-[#fbc587]",
    featureIconBg: "bg-[#fbc587]/20",
    featureIcon: "text-[#ff9a26]",
    socialButton: "bg-green-200 hover:bg-green-300 text-green-800 border-2 border-green-400",
    linkHover: "text-[#ff9a26]"
  },
  
  minimalist: {
    name: "Minimalist",
    heroBackground: "bg-white",
    sectionBackground: "bg-gray-50",
    footerBackground: "bg-white",
    textPrimary: "text-black",
    textSecondary: "text-gray-500",
    primaryButton: "bg-[#ff9a26] hover:bg-[#fbc587] text-white",
    logoBackground: "bg-[#ff9a26]",
    featureIconBg: "bg-[#fbc587]/20",
    featureIcon: "text-[#ff9a26]",
    socialButton: "bg-gray-100 hover:bg-gray-200 text-gray-700",
    linkHover: "text-[#ff9a26]"
  },
  
  neon: {
    name: "Neon",
    heroBackground: "bg-gradient-to-br from-purple-900 to-pink-900",
    sectionBackground: "bg-gray-900",
    footerBackground: "bg-black",
    textPrimary: "text-white",
    textSecondary: "text-purple-200",
    primaryButton: "bg-gradient-to-r from-[#ff9a26] to-[#fbc587] hover:opacity-90 text-white shadow-lg shadow-[#ff9a26]/25",
    logoBackground: "bg-gradient-to-br from-[#ff9a26] to-[#fbc587]",
    featureIconBg: "bg-[#ff9a26]/20",
    featureIcon: "text-[#fbc587]",
    socialButton: "bg-[#ff9a26]/20 hover:bg-[#ff9a26]/30 text-[#fbc587] border border-[#ff9a26]/30",
    linkHover: "text-[#fbc587]"
  }
};

export const getTheme = (themeName, customColors = {}) => {
  const baseTheme = themes[themeName] || themes.modern;
  
  // Apply custom colors if provided
  if (customColors.primary_color || customColors.secondary_color) {
    // This is a simplified version - in a real app you'd have more sophisticated color theming
    return {
      ...baseTheme,
      primaryButton: customColors.primary_color ? 
        `bg-[${customColors.primary_color}] hover:opacity-90 text-white` : 
        baseTheme.primaryButton
    };
  }
  
  return baseTheme;
};