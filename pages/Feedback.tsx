
import React, { useState } from 'react';
import { Star, Send, CheckCircle2 } from 'lucide-react';

const Feedback: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4">
        <div className="max-w-md w-full bg-white p-12 rounded-3xl shadow-xl text-center">
          <div className="bg-emerald-100 p-4 rounded-full w-fit mx-auto mb-6 text-emerald-600">
            <CheckCircle2 className="h-12 w-12" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Thank You!</h2>
          <p className="text-stone-600 mb-8">
            Your feedback is invaluable to us. It helps us improve our conservation efforts and visitor services.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="bg-emerald-700 text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-800 transition-all"
          >
            Submit Another Response
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Visitor Feedback</h1>
          <p className="text-stone-600">
            We value your voice. Help us better serve Kenya's wildlife and its admirers.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-stone-100 space-y-8">
          {/* Rating */}
          <div className="space-y-4">
            <label className="block text-sm font-bold uppercase tracking-wider text-stone-500">
              Rate Your Experience
            </label>
            <div className="flex space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  className="transition-transform active:scale-90"
                >
                  <Star 
                    className={`h-10 w-10 ${
                      (hoverRating || rating) >= star 
                        ? 'fill-amber-400 text-amber-400' 
                        : 'text-stone-200'
                    } transition-colors`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-semibold text-stone-700">Full Name (Optional)</label>
              <input 
                type="text" 
                id="name"
                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-semibold text-stone-700">Email Address (Optional)</label>
              <input 
                type="email" 
                id="email"
                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="john@example.com"
              />
            </div>
          </div>

          {/* Interests */}
          <div className="space-y-4">
            <label className="block text-sm font-bold uppercase tracking-wider text-stone-500">
              Your Primary Interests
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {['Wildlife', 'Conservation', 'Tourism', 'Volunteering', 'Education', 'Research'].map(interest => (
                <label key={interest} className="flex items-center space-x-3 cursor-pointer group">
                  <div className="relative">
                    <input type="checkbox" className="peer hidden" />
                    <div className="h-5 w-5 border-2 border-stone-300 rounded-md peer-checked:bg-emerald-600 peer-checked:border-emerald-600 transition-all"></div>
                  </div>
                  <span className="text-stone-600 text-sm group-hover:text-emerald-700 transition-colors">{interest}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Comments */}
          <div className="space-y-2">
            <label htmlFor="comments" className="block text-sm font-semibold text-stone-700">Website Experience & Content</label>
            <textarea 
              id="comments"
              rows={4}
              className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none resize-none"
              placeholder="What did you think of the information provided?"
            ></textarea>
          </div>

          <div className="space-y-2">
            <label htmlFor="improvements" className="block text-sm font-semibold text-stone-700">Suggestions for Improvement</label>
            <textarea 
              id="improvements"
              rows={3}
              className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none resize-none"
              placeholder="How can we make this website better?"
            ></textarea>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-emerald-700 text-white rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-emerald-800 transition-all shadow-lg active:scale-[0.98]"
          >
            <span>Send Feedback</span>
            <Send className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Feedback;
