# PharmD Connect: setup

1. **Firebase** (console.firebase.google.com): create a project, then Build > Authentication > Email/Password > enable. Build > Firestore Database > create (production mode). Project settings > add a Web app > copy the config into `app.js` (top of file).
2. **Rules**: Firestore > Rules > paste `firestore.rules` > Publish.
3. **Admins** (2 accounts): Authentication > Add user (email+password). Copy each user's UID. Firestore > start collection `admins` > Document ID = that UID, add any field (e.g. role = "admin").
4. **Host**: upload all files to a GitHub repo > Settings > Pages. Then Firebase > Authentication > Settings > Authorized domains > add `yourname.github.io`.
5. **Students**: log in as admin > Students tab > add/import the list. Students open the link > Sign up with their registration number.
6. **Android APK**: pwabuilder.com > paste your site link > Package for Android > download. **iPhone**: Safari > Share > Add to Home Screen.

## Class list and suggestions
- Admin > Students > **Load Class D list (60)** adds the 60 students from `students.csv` in one tap (existing ones are skipped). Add each student's WhatsApp number later with Edit.
- **Ideas** tab: students send suggestions (optionally anonymous). Only admins can read them. Remember to publish the updated `firestore.rules`.

## New tabs
Study Hub (resources), Quiz builder, Polls (one vote per student), Attendance, Conduct, Me (student progress + Excellence index), Report (weekly summary, recognition board). Republish `firestore.rules` after updating. Students only ever read their own marks, attendance and conduct records.
