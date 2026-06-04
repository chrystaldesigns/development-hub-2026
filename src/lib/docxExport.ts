import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  ShadingType,
  TextRun
} from 'docx';
import { saveAs } from 'file-saver';
import type { GeneratedDocument } from '../types';

const PT = 2;
const INCH = 1440;
const SINGLE_LINE = 240;
const line = (multiple: number) => Math.round(SINGLE_LINE * multiple);
const pt = (value: number) => Math.round(value * 20);

const baseRun = { font: 'Aptos', size: 12 * PT, color: '000000' };

function cleanHeadingText(line: string) {
  return line.replace(/^#+\s*/, '').trim();
}

function isSeparator(line: string) {
  return /^[-=_]{3,}$/.test(line.trim());
}

function makeTextRun(text: string, options: { bold?: boolean; italics?: boolean } = {}) {
  return new TextRun({ text, ...baseRun, ...options });
}

function paragraphFromLine(lineText: string) {
  const trimmed = lineText.trim();

  if (!trimmed || isSeparator(trimmed)) {
    return new Paragraph({ text: '', style: 'Normal' });
  }

  if (/^#{1}\s+/.test(trimmed)) {
    return new Paragraph({ text: cleanHeadingText(trimmed), heading: HeadingLevel.HEADING_1 });
  }

  if (/^#{2}\s+/.test(trimmed)) {
    return new Paragraph({ text: cleanHeadingText(trimmed), heading: HeadingLevel.HEADING_2 });
  }

  if (/^#{3}\s+/.test(trimmed)) {
    return new Paragraph({ text: cleanHeadingText(trimmed), heading: HeadingLevel.HEADING_3 });
  }

  if (/^#{4}\s+/.test(trimmed)) {
    return new Paragraph({ text: cleanHeadingText(trimmed), style: 'Heading4' });
  }

  if (/^(COURSE INFORMATION|ALIGNED LEARNING OUTCOMES|ACTIVITY INTRODUCTION|ACTIVITY INSTRUCTIONS|H5P ACTIVITY CONTENT|INTERACTIVE BOOK SECTIONS|FLASHCARDS|KNOWLEDGE CHECK QUESTIONS|ACTIVITY COMPLETION SUMMARY|QUALITY MATTERS|QM ALIGNMENT|GRADING|SUBMISSION|INSTRUCTIONS|REFERENCES|APA CITATION)/i.test(trimmed)) {
    return new Paragraph({ text: cleanHeadingText(trimmed.replace(/:$/, '')), heading: HeadingLevel.HEADING_1 });
  }

  if (/^(Description and Focus|APA Citation|Correct Answer|Correct Answers|Explanation|Question|Statement|Instructions|Column A|Column B|Correct Matches|Draggable Items|Drop Zones|Correct Placements):/i.test(trimmed)) {
    return new Paragraph({ children: [makeTextRun(trimmed, { bold: true })], style: trimmed.startsWith('APA Citation') ? 'Bibliography' : 'Strong' });
  }

  if (/^(Note|Reminder|Important):/i.test(trimmed)) {
    return new Paragraph({ children: [makeTextRun(trimmed)], style: 'MessageHeader' });
  }

  if (trimmed.startsWith('- ')) {
    return new Paragraph({
      children: [makeTextRun(trimmed.replace(/^-\s+/, ''))],
      bullet: { level: 0 },
      style: 'Normal'
    });
  }

  if (/^\d+[.)]\s+/.test(trimmed)) {
    return new Paragraph({ children: [makeTextRun(trimmed)], style: 'Normal' });
  }

  return new Paragraph({ children: [makeTextRun(trimmed)], style: 'Normal' });
}

export async function exportDocx(doc: GeneratedDocument) {
  const document = new Document({
    creator: 'FSCJ Development Hub',
    title: doc.title,
    description: 'Generated instructional design draft document',
    styles: {
      default: {
        document: {
          run: baseRun,
          paragraph: {
            spacing: { before: 0, after: pt(8), line: line(1.3) },
            indent: { left: 0, firstLine: 0 }
          }
        }
      },
      paragraphStyles: [
        {
          id: 'Normal',
          name: 'Normal',
          run: baseRun,
          paragraph: {
            spacing: { before: 0, after: pt(8), line: line(1.3) },
            indent: { left: 0, firstLine: 0 }
          }
        },
        {
          id: 'Title',
          name: 'Title',
          basedOn: 'Normal',
          next: 'Normal',
          run: { ...baseRun, bold: true, size: 24 * PT },
          paragraph: {
            spacing: { before: pt(12), after: pt(12), line: line(1.3) },
            indent: { left: 0, firstLine: 0 },
            alignment: AlignmentType.LEFT
          }
        },
        {
          id: 'Subtitle',
          name: 'Subtitle',
          basedOn: 'Normal',
          next: 'Normal',
          run: { ...baseRun, size: 14 * PT },
          paragraph: {
            spacing: { before: pt(8), after: pt(8), line: line(1.3) },
            indent: { left: 0, firstLine: 0 }
          }
        },
        {
          id: 'Heading1',
          name: 'Heading 1',
          basedOn: 'Normal',
          next: 'Normal',
          run: { ...baseRun, bold: true, size: 20 * PT },
          paragraph: {
            spacing: { before: pt(12), after: pt(8), line: line(1.15) },
            indent: { left: 0, firstLine: 0 }
          }
        },
        {
          id: 'Heading2',
          name: 'Heading 2',
          basedOn: 'Normal',
          next: 'Normal',
          run: { ...baseRun, bold: true, size: 16 * PT },
          paragraph: {
            spacing: { before: pt(12), after: pt(8), line: line(1.15) },
            indent: { left: 0, firstLine: 0 }
          }
        },
        {
          id: 'Heading3',
          name: 'Heading 3',
          basedOn: 'Normal',
          next: 'Normal',
          run: { ...baseRun, bold: true, italics: true, size: 14 * PT },
          paragraph: {
            spacing: { before: pt(12), after: pt(8), line: line(1.15) },
            indent: { left: 0, firstLine: 0 }
          }
        },
        {
          id: 'Heading4',
          name: 'Heading 4',
          basedOn: 'Normal',
          next: 'Normal',
          run: { ...baseRun, bold: true, size: 14 * PT },
          paragraph: {
            spacing: { before: pt(8), after: pt(4), line: line(1.15) },
            indent: { left: 0.25 * INCH, firstLine: 0 }
          }
        },
        {
          id: 'Emphasis',
          name: 'Emphasis',
          basedOn: 'Normal',
          next: 'Normal',
          run: { ...baseRun, italics: true },
          paragraph: {
            spacing: { before: 0, after: pt(8), line: line(1.3) },
            indent: { left: 0, firstLine: 0 }
          }
        },
        {
          id: 'Strong',
          name: 'Strong',
          basedOn: 'Normal',
          next: 'Normal',
          run: { ...baseRun, bold: true },
          paragraph: {
            spacing: { before: 0, after: pt(8), line: line(1.3) },
            indent: { left: 0, firstLine: 0 }
          }
        },
        {
          id: 'Bibliography',
          name: 'Bibliography',
          basedOn: 'Normal',
          next: 'Normal',
          run: { ...baseRun, bold: true },
          paragraph: {
            spacing: { before: 0, after: pt(8), line: line(1.3) },
            indent: { hanging: 0.5 * INCH }
          }
        },
        {
          id: 'MessageHeader',
          name: 'Message Header',
          basedOn: 'Normal',
          next: 'Normal',
          run: { ...baseRun, size: 11 * PT },
          paragraph: {
            spacing: { before: 0, after: 0, line: line(1.5) },
            indent: { left: 0, firstLine: 0 },
            border: {
              left: { style: BorderStyle.SINGLE, size: 24, color: '808080', space: 8 }
            },
            shading: { type: ShadingType.CLEAR, fill: 'E7E6E6' }
          }
        }
      ]
    },
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({ text: doc.title, style: 'Title' }),
          new Paragraph({ text: `File Name: ${doc.filename}`, style: 'Subtitle' }),
          new Paragraph({
            children: [makeTextRun(`QM Standards: ${doc.qmStandards.join(', ') || 'Review manually'} | Status: ${doc.qmStatus}`)],
            style: 'MessageHeader'
          }),
          ...doc.content.split('\n').map(paragraphFromLine)
        ]
      }
    ]
  });
  const blob = await Packer.toBlob(document);
  saveAs(blob, doc.filename);
}
