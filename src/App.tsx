import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Advanced'; 
const TEST_UNIT = '1'; 

// Using your perfect Unit 1 Webhook to ensure 50-answer sync
const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec'; 
// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" cy="9" x2="9" y2="15"/><line x1="9" cy="9" x2="15" y2="15"/></svg>;
const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: "grammar",
      title: "GRAMMAR",
      instructions: "Tick (✓) A, B, or C to complete the sentences.",
      questions: [
        { id: "g1", text: "1. How many books ________? I've never seen so many!", options: ["have you", "you have", "have you got"], correct: 2, explanation: "'Have you got' is the standard form for expressing possession in questions." },
        { id: "g2", text: "2. He was late for the interview. ________, he won't be considered for the job.", options: ["However", "Consequently", "Even though"], correct: 1, explanation: "'Consequently' introduces a formal result or consequence." },
        { id: "g3", text: "3. You ________ cousins in Sweden, don't you?", options: ["have to", "got", "have"], correct: 2, explanation: "We use 'have' for possession here to match the auxiliary in the 'don't you?' question tag." },
        { id: "g4", text: "4. The climbing course was cancelled ________ adverse weather conditions.", options: ["because", "due to", "seeing as"], correct: 1, explanation: "'Due to' means 'because of' and must be followed by a noun phrase." },
        { id: "g5", text: "5. Keir ________ his phone stolen from his bag when he was in the gym.", options: ["has", "'s got", "had"], correct: 2, explanation: "The causative 'had' is used here for an unpleasant experience that happened to someone in the past." },
        { id: "g6", text: "6. We asked our barbecue guests to talk quietly after 7.30 p.m. ________ wake the neighbours' young children.", options: ["in case", "so as not to", "in order to"], correct: 1, explanation: "'So as not to' expresses a negative purpose or intention." },
        { id: "g7", text: "7. Ana can't go to the conference in Australia ________ she hasn't got a visa.", options: ["but", "so", "since"], correct: 2, explanation: "'Since' is used as a conjunction meaning 'because' or 'as'." },
        { id: "g8", text: "8. I ________ my car serviced tomorrow afternoon.", options: ["'m having", "have to", "had"], correct: 0, explanation: "Present Continuous is used for a future arrangement using the causative 'have'." },
        { id: "g9", text: "9. Di Yang moved to Auckland ________ improve her English.", options: ["as a result to", "in order to", "because"], correct: 1, explanation: "'In order to' expresses purpose and is always followed by an infinitive." },
        { id: "g10", text: "10. I've never ________ such a laugh before! Let's do this again some time.", options: ["has", "have got", "had"], correct: 2, explanation: "Present Perfect uses 'have' + past participle. The past participle of the main verb 'have' is 'had'." },
        { id: "g11", text: "11. The match went ahead ________ the rain.", options: ["in case of", "in spite of", "even though"], correct: 1, explanation: "'In spite of' is followed by a noun phrase to show contrast." },
        { id: "g12", text: "12. We enjoy good food. ________, neither of us is a particularly good cook.", options: ["However", "Owing to", "Consequently"], correct: 0, explanation: "'However' introduces a contrasting statement." },
        { id: "g13", text: "13. I have ________ it with this job. I'm quitting right now!", options: ["got", "had", "done"], correct: 1, explanation: "'I have had it' is an idiom meaning 'I can't tolerate it anymore'." },
        { id: "g14", text: "14. Anja passed all her exams. ________, she got into her first choice of university.", options: ["As a result", "Nevertheless", "Yet"], correct: 0, explanation: "'As a result' introduces the logical consequence of a previous action." },
        { id: "g15", text: "15. We ________ to be at the meeting until 2.30. Shall we get some lunch first?", options: ["haven't", "don't have", "haven't got"], correct: 1, explanation: "The negative of obligation 'have to' is 'don't have to'." },
        { id: "g16", text: "16. I really enjoy going to salsa classes, ________ I'm a pretty bad dancer.", options: ["despite", "consequently", "even though"], correct: 2, explanation: "'Even though' introduces a concession clause followed by a subject and verb." },
        { id: "g17", text: "17. We're going to ________ the house repainted next week.", options: ["have", "have to", "have got"], correct: 0, explanation: "Future plan using the causative form 'have something done'." },
        { id: "g18", text: "18. My grandmother ________ living in the same place since 1938.", options: ["has to", "had", "has been"], correct: 2, explanation: "Present Perfect Continuous ('has been living') for an action starting in the past and continuing to the present." },
        { id: "g19", text: "19. Jack has to do an assignment this evening, ________ he can't join us.", options: ["so as to", "so that", "so"], correct: 2, explanation: "'So' is used as a coordinating conjunction introducing a result." },
        { id: "g20", text: "20. What time do you ________ be at the station tomorrow?", options: ["have to", "got to", "have"], correct: 0, explanation: "'Have to' expresses external obligation in question forms." }
      ]
    },
    {
      id: "vocabulary",
      title: "VOCABULARY",
      instructions: "Highlight the correct word(s) A, B, or C.",
      questions: [
        { id: "v1", text: "21. extra things an employee gets from a company as well as a salary", options: ["made redundant", "perks", "a pay rise"], correct: 1, explanation: "Perks are extra benefits like a company car or health insurance." },
        { id: "v2", text: "22. to stop employing somebody because there is not enough work for them to do", options: ["lay off", "resign", "hire"], correct: 0, explanation: "To lay off means to make someone redundant due to lack of work." },
        { id: "v3", text: "23. doing the same thing over and over", options: ["rewarding", "repetitive", "demanding"], correct: 1, explanation: "Repetitive describes an action that repeats the same pattern continuously." },
        { id: "v4", text: "24. the system where people improve their job prospects step by step", options: ["work experience", "career ladder", "academic qualifications"], correct: 1, explanation: "The career ladder refers to the series of stages by which you can progress in your working life." },
        { id: "v5", text: "25. the time off work that men get when their partner has had a baby", options: ["compassionate leave", "unpaid leave", "paternity leave"], correct: 2, explanation: "Paternity leave is designated time off for a father after his baby is born." },
        { id: "v6", text: "26. a word to describe a job that will never lead to a better career", options: ["tedious", "freelance", "dead-end"], correct: 2, explanation: "A dead-end job has no prospects for promotion or advancement." },
        { id: "v7", text: "27. I wouldn't describe myself as ________. I hardly ever do anything without planning ahead.", options: ["spontaneous", "straightforward", "determined"], correct: 0, explanation: "Spontaneous means acting on impulse without planning." },
        { id: "v8", text: "28. Leah's always been very ________. She never lets anything get in the way of achieving her goals.", options: ["determined", "sarcastic", "thorough"], correct: 0, explanation: "Determined means having a firm purpose or strong desire to succeed." },
        { id: "v9", text: "29. We're pretty ________ – we grow most of our own vegetables, and we keep chickens.", options: ["spontaneous", "self-sufficient", "steady"], correct: 1, explanation: "Self-sufficient means able to provide for yourself without outside help." },
        { id: "v10", text: "30. My colleagues are extremely ________. They worked together through the night to solve the technical problems.", options: ["bright", "conscientious", "steady"], correct: 1, explanation: "Conscientious means wishing to do one's work well and thoroughly." },
        { id: "v11", text: "31. Please stop being so ________. There's no need to make me feel like a complete idiot!", options: ["spontaneous", "sympathetic", "sarcastic"], correct: 2, explanation: "Sarcastic means using irony to mock or convey contempt." },
        { id: "v12", text: "32. You really need to be ________ to do this job – there's a lot of detail to remember.", options: ["gentle", "thorough", "resourceful"], correct: 1, explanation: "Thorough means paying close attention to every detail." },
        { id: "v13", text: "33. I think Aidan sometimes comes ________ as a bit bossy but he's actually really nice.", options: ["across", "up", "down"], correct: 0, explanation: "To 'come across' means to give a certain impression or appearance." },
        { id: "v14", text: "34. It was a tough interview, but ________, I think I did OK.", options: ["on the surface", "deep down", "on the whole"], correct: 2, explanation: "'On the whole' means generally or overall." },
        { id: "v15", text: "35. I like Kerry as a person but she's a bit ________ a control freak to work with.", options: ["on", "of", "too"], correct: 1, explanation: "'A bit of a...' is a common phrase used to soften a noun descriptor." },
        { id: "v16", text: "36. The boss said that if I keep my ________ to the grindstone, I could get a promotion quite soon.", options: ["head", "nose", "hand"], correct: 1, explanation: "To 'keep your nose to the grindstone' is an idiom meaning to work very hard." },
        { id: "v17", text: "37. When I make a decision, I ________ with my gut feeling.", options: ["go", "put", "get"], correct: 0, explanation: "To 'go with your gut feeling' means to trust and follow your intuition." },
        { id: "v18", text: "38. Gemma is a great manager because she always ________ problems head-on.", options: ["plans", "catches", "faces"], correct: 2, explanation: "To 'face a problem head-on' means to deal with it directly and confidently." },
        { id: "v19", text: "39. Ramon's such a ________. He lets the kids do whatever they want.", options: ["cold fish", "soft touch", "heart of gold"], correct: 1, explanation: "A 'soft touch' is someone who is easily persuaded or manipulated." },
        { id: "v20", text: "40. I caught my sister telling my mum a ________ lie – she said she was writing an essay when she was actually updating her blog.", options: ["black", "green", "white"], correct: 2, explanation: "A 'white lie' is a small, harmless lie told to avoid trouble or hurting someone." }
      ]
    },
    {
      id: "pronunciation",
      title: "PRONUNCIATION",
      instructions: "Tick (✓) A, B, or C.",
      questions: [
        { id: "p1", text: "41. Which word has a different sound?", options: ["d<b>E</b>manding", "r<b>E</b>petitive", "t<b>E</b>dious"], correct: 2, explanation: "'Tedious' has the /i:/ sound; demanding and repetitive use /ɪ/ or /ə/." },
        { id: "p2", text: "42. Which word has a different sound?", options: ["f<b>I</b>red", "sk<b>I</b>ll", "s<b>I</b>ster"], correct: 0, explanation: "'Fired' has the /aɪ/ sound; skill and sister have the short /ɪ/." },
        { id: "p3", text: "43. Which word has a different sound?", options: ["spont<b>A</b>neous", "p<b>E</b>rmanent", "str<b>AIGH</b>tforward"], correct: 1, explanation: "'Permanent' has the /ɜː/ sound; spontaneous and straightforward have /eɪ/." },
        { id: "p4", text: "44. Which word has a different sound?", options: ["c<b>O</b>mpany", "c<b>O</b>lleague", "c<b>O</b>nsequently"], correct: 0, explanation: "'Company' has the /ʌ/ sound; colleague and consequently have /ɒ/." },
        { id: "p5", text: "45. Which word has a different sound?", options: ["m<b>O</b>notonous", "qualificati<b>O</b>ns", "th<b>O</b>rough"], correct: 2, explanation: "'Thorough' has the /ʌ/ sound; monotonous and qualifications have /ə/." },
        { id: "p6", text: "46. Which is the correctly stressed syllable?", options: ["<b>CHALL</b>enging", "chal<b>LENG</b>ing", "challeng<b>ING</b>"], correct: 0, explanation: "Correct stress is CHAL-leng-ing." },
        { id: "p7", text: "47. Which is the correctly stressed syllable?", options: ["<b>AM</b>bitious", "am<b>BI</b>tious", "ambi<b>TIOUS</b>"], correct: 1, explanation: "Correct stress is am-BI-tious." },
        { id: "p8", text: "48. Which is the correctly stressed syllable?", options: ["<b>DE</b>termined", "de<b>TER</b>mined", "deter<b>MINED</b>"], correct: 1, explanation: "Correct stress is de-TER-mined." },
        { id: "p9", text: "49. Which is the correctly stressed syllable?", options: ["<b>MO</b>notonous", "mo<b>NO</b>tonous", "mono<b>TO</b>nous"], correct: 1, explanation: "Correct stress is mo-NO-to-nous." },
        { id: "p10", text: "50. Which is the correctly stressed syllable?", options: ["<b>RE</b>sourceful", "re<b>SOURCE</b>ful", "resource<b>FUL</b>"], correct: 1, explanation: "Correct stress is re-SOURCE-ful." }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section => 
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray)); 
      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left text-lg leading-relaxed">{q.text}</p>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span> 
                            <span className="text-slate-700 text-left" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left">{q.text}</p>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = "border-slate-100 text-slate-400 opacity-60";
                                if (isThisCorrect) style = "bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]";
                                else if (isThisSelected) style = "bg-red-50 border-red-500 text-red-950 font-bold";
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span> 
                                      <span dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-900 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span> 
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}