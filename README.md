# World Tourism Day Certificate Generator

A professional, responsive certificate generator for International World Tourism Day, organized by Lucknow University. Built with Next.js, TypeScript, Tailwind CSS, and Firebase.

## ✨ Features

- Informative landing page with event details, highlights, and photos
- Oath modal with blurred background for a modern look
- User form to collect name, gender, profession, and email
- Certificate preview with your official template and dynamic name overlay
- Download certificate as PDF (client-side, high quality)
- Data storage in Firebase Firestore (for tracking participants)
- Responsive, accessible, and styled like a government/university website
- Professor and college details, social links, and contact info

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```


3. **Add your certificate template and images:**
   - Place your certificate template as `public/images/certificate-bg.png`
   - Add event and professor images in `public/images/`

4. **Run the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) to view the app.

## 📝 Customization

- Edit `app/page.tsx` for landing content and event details.
- Edit `app/components/CertificatePreview.tsx` to adjust name placement on the certificate.
- Edit `app/components/UserForm.tsx` to add or change form fields.
- Update professor and college info in `app/components/ProfessorCard.tsx`.

## 🛡️ Security & Best Practices

- Do **not** commit your `.env.local` file.
- All user data is stored securely in Firebase Firestore.
- The app uses modern, accessible, and responsive design.


## 📄 License

MIT

---

Developed by Ghanshyam Singh | [Lucknow University](https://www.lkouniv.ac.in/)