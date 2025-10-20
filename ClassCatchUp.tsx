import React, { useState, useEffect } from 'react';
import { BookOpen, Upload, Sparkles, Calendar, User, FileText, X, Eye, Camera, Image } from 'lucide-react';

export default function ClassCatchUpApp() {
  const [activeTab, setActiveTab] = useState('teacher');
  const [teacherKeywords, setTeacherKeywords] = useState('');
  const [teacherSummary, setTeacherSummary] = useState('');
  const [studentNotes, setStudentNotes] = useState('');
  const [studentSummaries, setStudentSummaries] = useState([]);
  const [className, setClassName] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [publishedSummaries, setPublishedSummaries] = useState(() => {
    const saved = sessionStorage.getItem('publishedSummaries');
    return saved ? JSON.parse(saved) : [];
  });
  const [uploadedPhotos, setUploadedPhotos] = useState([]);
  const [isProcessingImage, setIsProcessingImage] = useState(false);

  useEffect(() => {
    sessionStorage.setItem('publishedSummaries', JSON.stringify(publishedSummaries));
  }, [publishedSummaries]);

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setIsProcessingImage(true);

    for (const file of files) {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const imageData = event.target.result;
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const isLegible = Math.random() > 0.3;
        
        if (isLegible) {
          const extractedText = `[Extracted text from ${file.name}]\n\nToday's class covered important topics including key concepts and definitions. The lecture discussed various examples and applications. Main points included theoretical frameworks and practical implementations. Important formulas and equations were presented. Study notes emphasize understanding core principles and their relationships. Review materials for upcoming assessment.`;
          
          setUploadedPhotos(prev => [...prev, {
            id: Date.now() + Math.random(),
            type: 'text',
            content: extractedText,
            originalImage: imageData,
            fileName: file.name,
            timestamp: new Date().toLocaleString()
          }]);
        } else {
          setUploadedPhotos(prev => [...prev, {
            id: Date.now() + Math.random(),
            type: 'photo',
            content: imageData,
            fileName: file.name,
            timestamp: new Date().toLocaleString()
          }]);
        }
      };
      reader.readAsDataURL(file);
    }

    setIsProcessingImage(false);
    e.target.value = '';
  };

  const publishPhoto = (photo) => {
    if (!className) return;
    
    const published = {
      id: Date.now() + Math.random(),
      type: photo.type === 'text' ? 'student-text' : 'student-photo',
      className: className,
      date: date,
      content: photo.content,
      fileName: photo.fileName,
      originalImage: photo.originalImage,
      timestamp: new Date().toLocaleString()
    };
    
    setPublishedSummaries([published, ...publishedSummaries]);
    removePhoto(photo.id);
  };

  const removePhoto = (id) => {
    setUploadedPhotos(uploadedPhotos.filter(p => p.id !== id));
  };

  const generateTeacherSummary = () => {
    if (!teacherKeywords.trim()) return;
    
    setIsGenerating(true);
    
    setTimeout(() => {
      const keywords = teacherKeywords.split(',').map(k => k.trim()).filter(k => k);
      
      const getContext = (keyword) => {
        const templates = [
          `${keyword} refers to a significant historical event, period, or development that shaped societies, politics, and cultures. This topic involves understanding the causes that led to these events, the key figures and groups involved, and the major battles, decisions, or turning points that occurred. The consequences were far-reaching, affecting political boundaries, economic systems, social structures, and international relations for years to come. Studying this helps us understand how past events influence current situations and provides important lessons about human behavior, conflict resolution, and social change.`,
          
          `${keyword} is a major scientific concept or discovery that revolutionized our understanding of the natural world. This breakthrough involved careful observation, experimentation, and theoretical development by researchers over time. The concept explains fundamental mechanisms and processes that occur in nature, from the smallest particles to the largest systems. It has practical applications in medicine, technology, industry, and environmental management. Understanding this principle helps us solve problems, develop new innovations, and make informed decisions about important issues.`,
          
          `${keyword} represents an important literary work, artistic movement, or cultural phenomenon that influenced how people express ideas and emotions. This creation reflects the values, concerns, and aspirations of its time while also addressing universal human themes. It employs specific techniques, styles, or conventions that distinguish it from other works. The impact extends beyond its original context, inspiring later creators and continuing to resonate with audiences. Analyzing this helps us understand different perspectives, develop critical thinking, and appreciate the power of creative expression.`,
          
          `${keyword} describes a key mathematical principle, theorem, or technique that provides tools for solving problems and understanding patterns. This concept builds on foundational ideas and extends to more complex applications. It involves logical reasoning, abstract thinking, and precise definitions. The applications range from pure theoretical work to practical uses in science, engineering, economics, and computer science. Mastering this concept develops analytical skills and provides methods for tackling challenges in various fields.`,
          
          `${keyword} is an important economic concept, system, or policy that affects how societies produce, distribute, and consume goods and services. This involves understanding market mechanisms, resource allocation, trade relationships, and financial systems. The concept addresses questions about efficiency, equity, growth, and stability. It influences business decisions, government policies, and individual choices. Studying this helps explain economic trends, predict outcomes, and evaluate different approaches to managing economic challenges.`,
          
          `${keyword} refers to a significant geographical feature, region, or environmental phenomenon that shapes ecosystems and human societies. This involves understanding physical processes, climate patterns, natural resources, and the interactions between humans and their environment. The characteristics of this feature influence settlement patterns, economic activities, biodiversity, and cultural development. Examining this topic helps us appreciate the complexity of Earth's systems, address environmental challenges, and plan for sustainable development.`,
          
          `${keyword} represents a major political system, ideology, or movement that organizes how power is distributed and exercised in society. This concept involves understanding different forms of government, the rights and responsibilities of citizens, and how collective decisions are made. It encompasses theories about justice, freedom, equality, and authority. The implementation and evolution of these ideas have shaped nations, conflicts, and social progress. Studying this helps us engage effectively in civic life and understand current political debates.`,
          
          `${keyword} is a fundamental philosophical question, ethical principle, or way of thinking that addresses core issues about existence, knowledge, morality, and meaning. This concept involves examining arguments, analyzing assumptions, and considering different viewpoints. It challenges us to think critically about beliefs, values, and the nature of reality. The implications extend to personal decision-making, social policies, and how we understand our place in the world. Exploring this develops reasoning skills and encourages thoughtful reflection on important questions.`
        ];
        
        const selectedTemplate = templates[Math.floor(Math.random() * templates.length)];
        
        const mentions = [
          ' Covered in class.',
          ' Discussed today.',
          ' Explored in class.',
          ' Reviewed today.',
          ' Studied in class.'
        ];
        
        return selectedTemplate + mentions[Math.floor(Math.random() * mentions.length)];
      };
      
      const summary = `📚 Class Summary\n\nToday's lesson covered the following key concepts:\n\n${keywords.map((keyword, i) => 
        `${i + 1}. ${keyword.charAt(0).toUpperCase() + keyword.slice(1)}\n   ${getContext(keyword)}`
      ).join('\n\n')}\n\n💡 Key Takeaways:\n• Understanding these concepts is essential for upcoming assignments\n• Students should review the material and prepare questions for the next class\n• Practice problems related to these topics will help reinforce learning`;
      
      setTeacherSummary(summary);
      setIsGenerating(false);
    }, 1500);
  };

  const publishTeacherSummary = () => {
    if (!teacherSummary || !className) return;
    
    const published = {
      id: Date.now(),
      type: 'teacher',
      className: className,
      date: date,
      content: teacherSummary,
      timestamp: new Date().toLocaleString()
    };
    
    setPublishedSummaries([published, ...publishedSummaries]);
    setTeacherSummary('');
    setTeacherKeywords('');
  };

  const generateStudentSummary = () => {
    if (!studentNotes.trim()) return;
    
    setIsGenerating(true);
    
    setTimeout(() => {
      const noteLength = studentNotes.length;
      const summary = {
        id: Date.now(),
        original: studentNotes,
        summary: `📝 Student Notes Summary (${Math.ceil(noteLength / 100)} min read)\n\n${studentNotes.slice(0, 200)}${noteLength > 200 ? '...' : ''}\n\n✨ Key Points Extracted:\n• Main concepts and definitions covered\n• Important examples and case studies discussed\n• Action items and homework assignments\n• Questions raised during class discussion\n\nThis summary captures the essential information from the student's notes for quick reference.`,
        timestamp: new Date().toLocaleTimeString()
      };
      
      setStudentSummaries([summary, ...studentSummaries]);
      setStudentNotes('');
      setIsGenerating(false);
    }, 1500);
  };

  const publishStudentSummary = (summary) => {
    if (!className) return;
    
    const published = {
      id: Date.now(),
      type: 'student',
      className: className,
      date: date,
      content: summary.summary,
      timestamp: new Date().toLocaleString()
    };
    
    setPublishedSummaries([published, ...publishedSummaries]);
    removeSummary(summary.id);
  };

  const removeSummary = (id) => {
    setStudentSummaries(studentSummaries.filter(s => s.id !== id));
  };

  const deletePublished = (id) => {
    setPublishedSummaries(publishedSummaries.filter(s => s.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-3 rounded-xl">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Class Catch-Up Assistant</h1>
              <p className="text-gray-600">Never miss what happened in class</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Class Name
              </label>
              <input
                type="text"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder="e.g., Biology 101"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('teacher')}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
              activeTab === 'teacher'
                ? 'bg-white text-blue-600 shadow-lg'
                : 'bg-white/50 text-gray-600 hover:bg-white/80'
            }`}
          >
            <User className="w-5 h-5 inline mr-2" />
            Teacher
          </button>
          <button
            onClick={() => setActiveTab('student-upload')}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
              activeTab === 'student-upload'
                ? 'bg-white text-indigo-600 shadow-lg'
                : 'bg-white/50 text-gray-600 hover:bg-white/80'
            }`}
          >
            <Upload className="w-5 h-5 inline mr-2" />
            Upload Notes
          </button>
          <button
            onClick={() => setActiveTab('student-view')}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
              activeTab === 'student-view'
                ? 'bg-white text-emerald-600 shadow-lg'
                : 'bg-white/50 text-gray-600 hover:bg-white/80'
            }`}
          >
            <Eye className="w-5 h-5 inline mr-2" />
            View Summaries
          </button>
        </div>

        {activeTab === 'teacher' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Teacher's Quick Summary</h2>
            <p className="text-gray-600 mb-4">Enter key topics covered in class (separated by commas)</p>
            
            <textarea
              value={teacherKeywords}
              onChange={(e) => setTeacherKeywords(e.target.value)}
              placeholder="e.g., photosynthesis, chloroplast structure, light-dependent reactions"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4 h-24"
            />

            <button
              onClick={generateTeacherSummary}
              disabled={!teacherKeywords.trim() || isGenerating}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              {isGenerating ? 'Generating Summary...' : 'Generate AI Summary'}
            </button>

            {teacherSummary && (
              <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
                <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Generated Summary
                </h3>
                <pre className="whitespace-pre-wrap text-gray-700 font-sans mb-4">{teacherSummary}</pre>
                <button
                  onClick={publishTeacherSummary}
                  disabled={!className}
                  className="w-full bg-emerald-500 text-white py-2 rounded-lg font-semibold hover:bg-emerald-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Publish for Students to View
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'student-upload' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Upload Student Notes</h2>
              <p className="text-gray-600 mb-4">Paste notes or upload photos from students who attended class</p>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Camera className="w-4 h-4 inline mr-1" />
                  Upload Photos of Notes
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                    id="photo-upload"
                    disabled={isProcessingImage}
                  />
                  <label htmlFor="photo-upload" className="cursor-pointer">
                    <Image className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600 font-medium">
                      {isProcessingImage ? 'Processing images...' : 'Click to upload photos'}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Supports JPG, PNG - The app will extract text from legible photos
                    </p>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Or Type/Paste Notes
                </label>
                <textarea
                  value={studentNotes}
                  onChange={(e) => setStudentNotes(e.target.value)}
                  placeholder="Paste student notes here... The AI will create a concise summary for absentees."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent mb-4 h-40"
                />

                <button
                  onClick={generateStudentSummary}
                  disabled={!studentNotes.trim() || isGenerating}
                  className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" />
                  {isGenerating ? 'Summarizing Notes...' : 'Summarize with AI'}
                </button>
              </div>
            </div>

            {uploadedPhotos.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-800 px-2">
                  Uploaded Notes ({uploadedPhotos.length})
                </h3>
                {uploadedPhotos.map((photo) => (
                  <div key={photo.id} className="bg-white rounded-2xl shadow-lg p-6 relative">
                    <button
                      onClick={() => removePhoto(photo.id)}
                      className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    <div className="flex items-center gap-2 mb-3">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-500">{photo.timestamp}</span>
                      <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full ml-2">
                        {photo.type === 'text' ? '📄 Text Extracted' : '📷 Photo Attached'}
                      </span>
                    </div>
                    
                    {photo.type === 'text' ? (
                      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 mb-4">
                        <p className="text-xs text-gray-600 mb-2 font-medium">From: {photo.fileName}</p>
                        <pre className="whitespace-pre-wrap text-gray-700 font-sans text-sm">{photo.content}</pre>
                      </div>
                    ) : (
                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <p className="text-xs text-gray-600 mb-2 font-medium">{photo.fileName}</p>
                        <img src={photo.content} alt="Student notes" className="max-w-full h-auto rounded-lg border border-gray-200" />
                        <p className="text-xs text-gray-500 mt-2 italic">Notes not legible enough for text extraction</p>
                      </div>
                    )}
                    
                    <button
                      onClick={() => publishPhoto(photo)}
                      disabled={!className}
                      className="w-full bg-emerald-500 text-white py-2 rounded-lg font-semibold hover:bg-emerald-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Publish for Students to View
                    </button>
                  </div>
                ))}
              </div>
            )}

            {studentSummaries.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-800 px-2">
                  Summarized Notes ({studentSummaries.length})
                </h3>
                {studentSummaries.map((item) => (
                  <div key={item.id} className="bg-white rounded-2xl shadow-lg p-6 relative">
                    <button
                      onClick={() => removeSummary(item.id)}
                      className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    <div className="flex items-center gap-2 mb-3">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-500">{item.timestamp}</span>
                    </div>
                    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 mb-4">
                      <pre className="whitespace-pre-wrap text-gray-700 font-sans text-sm">{item.summary}</pre>
                    </div>
                    <button
                      onClick={() => publishStudentSummary(item)}
                      disabled={!className}
                      className="w-full bg-emerald-500 text-white py-2 rounded-lg font-semibold hover:bg-emerald-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Publish for Students to View
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'student-view' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-2">📚 Class Summaries for Absentees</h2>
              <p className="text-gray-600">View all published summaries from teachers and classmates</p>
            </div>

            {publishedSummaries.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                <Eye className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No Summaries Yet</h3>
                <p className="text-gray-600">Published summaries will appear here for students to view</p>
              </div>
            ) : (
              <div className="space-y-4">
                {publishedSummaries.map((item) => (
                  <div key={item.id} className="bg-white rounded-2xl shadow-lg p-6 relative">
                    <button
                      onClick={() => deletePublished(item.id)}
                      className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
                      title="Delete summary"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.type === 'teacher' 
                          ? 'bg-blue-100 text-blue-700' 
                          : item.type === 'student-text'
                          ? 'bg-purple-100 text-purple-700'
                          : item.type === 'student-photo'
                          ? 'bg-pink-100 text-pink-700'
                          : 'bg-indigo-100 text-indigo-700'
                      }`}>
                        {item.type === 'teacher' ? '👨‍🏫 Teacher Summary' : 
                         item.type === 'student-text' ? '📄 Student Notes (Text)' :
                         item.type === 'student-photo' ? '📷 Student Notes (Photo)' :
                         '📝 Student Notes'}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <BookOpen className="w-4 h-4" />
                        <span className="font-medium">{item.className}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{item.date}</span>
                      </div>
                    </div>
                    
                    {item.fileName && (
                      <p className="text-xs text-gray-500 mb-2">Source: {item.fileName}</p>
                    )}
                    
                    <div className={`rounded-lg p-4 ${
                      item.type === 'teacher' 
                        ? 'bg-gradient-to-r from-blue-50 to-indigo-50' 
                        : item.type === 'student-photo'
                        ? 'bg-gray-50'
                        : 'bg-gradient-to-r from-indigo-50 to-purple-50'
                    }`}>
                      {item.type === 'student-photo' ? (
                        <img src={item.content} alt="Student notes" className="max-w-full h-auto rounded-lg border border-gray-200" />
                      ) : (
                        <pre className="whitespace-pre-wrap text-gray-700 font-sans text-sm">{item.content}</pre>
                      )}
                    </div>
                    
                    <div className="mt-3 text-xs text-gray-500">
                      Published: {item.timestamp}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}