import { useState } from 'react';
import { BookOpenCheck, Send } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { authService } from '../../services/authService';
import { getApiErrorMessage } from '../../utils/apiError';

const suggestedQuestions = [
  'Bagaimana cara menggunakan menu POS?',
  'Apa perbedaan role Admin, Kasir, dan Dapur?',
  'Apa yang perlu diperiksa sebelum menyimpan data?',
];

export default function Assistant() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setAnswer('');
    setError('');
    try {
      const result = await authService.askAssistant(question.trim());
      setAnswer(result.answer);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Asisten tidak dapat menjawab saat ini.'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="max-w-3xl space-y-5">
      <header>
        <h1 className="text-2xl font-semibold text-slate-800">Panduan sistem</h1>
        <p className="mt-1 text-sm text-slate-600">Tanyakan cara menggunakan fitur dan alur kerja SPPGIndonesia.</p>
      </header>

      <div className="rounded border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <BookOpenCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#3c8dbc]" />
          <div>
            <h2 className="font-semibold text-slate-800">Asisten berbasis Gemini</h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Ajukan pertanyaan tentang penggunaan sistem. Jawaban dibuat otomatis; pastikan informasi penting tetap diperiksa oleh petugas.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {suggestedQuestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => setQuestion(suggestion)}
              className="rounded border border-slate-300 px-3 py-1.5 text-left text-xs text-slate-700 hover:border-[#3c8dbc] hover:text-[#367fa9]"
            >
              {suggestion}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          <label htmlFor="assistant-question" className="block text-sm font-medium text-slate-700">
            Pertanyaan
          </label>
          <textarea
            id="assistant-question"
            required
            maxLength={1000}
            rows={4}
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Tulis pertanyaan panduan penggunaan..."
            className="block w-full resize-y rounded border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#3c8dbc] focus:ring-2 focus:ring-[#3c8dbc]/20"
          />
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-slate-500">{question.length}/1000 karakter</span>
            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="inline-flex items-center gap-2 rounded bg-[#3c8dbc] px-4 py-2 text-sm font-semibold text-white hover:bg-[#367fa9] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {loading ? 'Meminta jawaban...' : 'Tanyakan'}
            </button>
          </div>
        </form>
      </div>

      {error && <p role="alert" className="rounded border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">{error}</p>}
      {answer && (
        <article className="rounded border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-800">Jawaban</h2>
          <div className="mt-2 text-sm leading-relaxed text-slate-700">
            <ReactMarkdown
              components={{
                h1: ({ children }) => <h3 className="mb-2 mt-4 text-base font-semibold text-slate-800 first:mt-0">{children}</h3>,
                h2: ({ children }) => <h3 className="mb-2 mt-4 text-base font-semibold text-slate-800 first:mt-0">{children}</h3>,
                h3: ({ children }) => <h3 className="mb-2 mt-4 text-sm font-semibold text-slate-800 first:mt-0">{children}</h3>,
                p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
                ul: ({ children }) => <ul className="my-3 list-disc space-y-1 pl-5">{children}</ul>,
                ol: ({ children }) => <ol className="my-3 list-decimal space-y-1 pl-5">{children}</ol>,
                li: ({ children }) => <li className="pl-1">{children}</li>,
                strong: ({ children }) => <strong className="font-semibold text-slate-900">{children}</strong>,
                blockquote: ({ children }) => <blockquote className="my-3 border-l-2 border-slate-300 pl-3 text-slate-600">{children}</blockquote>,
                pre: ({ children }) => <pre className="my-3 overflow-x-auto rounded bg-slate-900 p-3 text-slate-100">{children}</pre>,
                code: ({ children }) => <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-xs">{children}</code>,
              }}
            >
              {answer}
            </ReactMarkdown>
          </div>
        </article>
      )}
    </section>
  );
}
