module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
		 colors: {
	'headertone': '#26222f',
	'paratone': '#4c455f',
	'highlight': '#805aed',
	'darkerlight': '#6d4cc7',
	'teallight': '#8efbda',
  },
  keyframes: {
	 
	   wiggle: {
                    '0%, 100%': {
                        transform: 'rotate(-3deg)'
                    },
                    '50%': {
                        transform: 'rotate(3deg)'
                    },
                },
                fadeIn: {
                  "0%": { opacity: 0 },
                  "100%": { opacity: 1 },
                }

  },
  animation: {
	   wiggle: 'wiggle 1s ease-in-out infinite',
     fadeIn: "fadeIn 1s ease-in forwards",
  },
	},
  },
  plugins: [],
}
