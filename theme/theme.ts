import { createSystem, defaultConfig, defineConfig, type SystemConfig } from "@chakra-ui/react"

export const theme: SystemConfig = defineConfig({
  theme: {
    tokens: {
      colors: {
        mkv: {
          "blue": { value: '#2563EB' },
          "teal": { value: '#10B981' },
          "red": { value: '#EF4444' }, 
          "orange": { value: '#F97316' },
          "green": { value: '#10B961' },
        },
        gray: {
          "50": { value: '#F9FAFB' }, 
          "700": { value: '#374151' },
          "400": { value: '#6B7280' },
          "200": { value: '#E5E7EB' },
        },
      },

      fonts: {
        body: { value: 'Plus Jakarta Sans, sans-serif' },
        heading: { value: 'Plus Jakarta Sans, sans-serif' },
      },

      fontWeights: {
        normal: { value: '400' },
        medium: { value: '500' },
        semibold: { value: '600' },
        bold: { value: '700' },
      },

      radii: {
        md: { value: '0.375rem' },
        lg: { value: '0.5rem' },  
        xl: { value: '1rem' }, 
      },

      shadows: {
        card: { value: '0 1px 2px rgba(0,0,0,0.05)' },
        button: { value: '0 2px 6px rgba(0,0,0,0.1)' },
        modal: { value: '0 4px 16px rgba(0,0,0,0.15)' },
      },
    },
  },
})

export const system = createSystem(defaultConfig, theme);