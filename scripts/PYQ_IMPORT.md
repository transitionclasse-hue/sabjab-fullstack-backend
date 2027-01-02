# Adding previous-year questions

Open **Education Controls → Add PYQs** in Sabjab Manager or the manager website. You can also start from **Question Difficulty & Media**. The manager backend must include the new import and scan routes and dependencies before either client can publish.

## Photo or PDF practice

Use **Photo** to take or select a picture of one question. Include options and figures in the frame. Choose board, class or exam, subject, chapter and year, then publish. **Add next photo** keeps those details.

Use **Scan PDF** for a numbered paper up to 10 MB and 100 pages. Selectable text is read directly. Image-only pages use English OCR. Check the detected question boundaries, formulas and choices, especially for columns and questions that span pages. Diagrams require a separate photo or a diagram added under **Question Difficulty & Media**. Edit any text, exclude unwanted rows and set the paper details once. Change the chapter on individual rows for mixed papers. For unnumbered pages, edit the page text, put `---` on a line between questions and select the rows to publish.

**Publish selected PYQs** sends batches of up to 100 and skips exact repeats within the same paper details. Retry the same selection after an interruption. Both photo and PDF questions are ungraded and excluded from scored tests. Use the solved-question forms below for verified answers.

**Scan PDF → Saved PDFs** lists private originals. **Scan again** starts from the original, without prior edits. **Delete PDF** removes that file and its file metadata from Cloudinary. Published questions remain in MongoDB. Closing a scan discards unsaved edits.

### Release requirements

Use Node.js 22.13+ with the backend lockfile and platform dependencies for PDF.js and canvas. Configure the existing Cloudinary account for authenticated raw files and signed PDF delivery. The API reads files in bounded page groups using child processes. Deploy the updated student clients before publishing text-only practice questions. Older builds assume every ungraded question is a photo. Rebuild the native manager app with Expo Document Picker.

## Single question

Choose the exam and board, enter the subject, chapter, year, marks and penalty, and choose the difficulty. Use an existing chapter name where possible. For an MCQ, enter four options and tap the letter of the correct option. For numerical and subjective questions, supply the answer. Add the solution, topic, subtopic, NCERT reference and HTTPS media links as needed.

## Bulk paste and scan

Paste up to 100 questions. Put each option and answer on its own line. A field on a separate line overrides that batch default. Here is an example of formatting only.

```text
Q1. Which organ pumps blood?
A. Heart
B. Kidney
C. Lung
D. Liver
Answer: A
Explanation: The heart pumps blood through the circulatory system.
Marks: 1
Difficulty: Simple

Q2. What is the SI unit of force?
Answer: Newton
Marks: 1
```

Scan accepts one English JPEG or PNG at a time. For several pages, add them in order. The app can take photos and the website can select image files. Inspect the recognized text, particularly math, subscripts, question numbers and answer keys. Supply missing answers. Scanning extracts text only. Add any diagrams separately.

## From a spreadsheet or Python

Copy `Backend/scripts/pyq_template.csv` to a new CSV, keep the header and enter one question per row. Save as UTF-8. Use columns A through D and a letter in correct for MCQs. Use answer for numerical or subjective responses. Blank metadata columns inherit the on-screen defaults. Exam IDs include class9, class10, class11, class12, neet, jee_main, jee_adv, jee and foundation.

From the project root on macOS, copy the converted questions to the clipboard with

```sh
python3 Backend/scripts/pyq_paste.py questions.csv | pbcopy
```

Paste into **Bulk paste**. Other Python scripts can print a JSON array using `print(json.dumps(questions, ensure_ascii=False))`. Use an array of four strings for options and a zero-based correctOptionIndex from 0 to 3. The importer only reads data and never executes pasted Python.

## Review solved questions

Choose **Review questions**, edit or remove flagged rows, check the answer and explanation for every question, then press **Publish**. Review does not save a draft. Do not leave the screen before publishing. The success page lists the assigned codes. Published questions appear after the student app refreshes the corresponding chapter. Rebuild the bundled snapshot separately for future offline installations.

Identical question text and options in the same exam, board, subject, chapter and year are treated as duplicates. Different years are retained. If a network or database error interrupts publishing, review again and remove any already-saved rows before retrying.
