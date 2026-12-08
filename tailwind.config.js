/** Build ulang CSS setiap kali class di index.html diubah:
 *   npx tailwindcss@3.4.17 -i ./src/input.css -o ./css/styles.css --minify
 */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        navy: '#0B2E59',
        blue: '#1D4ED8',
        accent: '#00843F',      // hijau brand versi lebih gelap (kontras teks putih 4.8:1); asli #00A651
        sectionbg: '#F5F7FA',
        bodytext: '#1F2937'
      },
      fontFamily: { sans: ['Montserrat', 'sans-serif'] },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(11,46,89,0.15)',
        card: '0 4px 20px rgba(15,23,42,0.06)',
        'card-strong': '0 2px 4px rgba(15,23,42,0.06), 0 16px 32px -12px rgba(11,46,89,0.22)'
      }
    }
  }
}
