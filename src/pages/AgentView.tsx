import React, { useState } from 'react';
import { Bot, Loader2, Sparkles, User, LayoutDashboard, ArrowRight } from 'lucide-react';
import './agent.css';

const BASE_SCRIPT = `Rappo
Am I audible and visible to you?
Your camera not visible 
(Name) Where are you from and How is your life ?   

Agenda Setting
Well i have a loose frame work for you
How this call will go is 
I will ask questions about you and your business and try to understand your hurdles problem if you feel its right fit for you or you can do it with us or do it yourself

and
this call would be constraint by 1 hour

Diagnosing 
i will start with asking two question

What motivates you to come on the call?
Why do you think sakshi would be right fit for you

What are your biggest challenges you are going through?

How long have you been facing this challenge?

What are the steps you have taken to solve this problem?

Is it Solved?

Niche?
Big promise ?
Offer ?
No clients ?
Selling process ?

Abhi apko star achieve karna hai within 6 month
Kese hoga leave it on us
What is the per month amount you want to reach?
 
3 Lakh 
It's not a big deal

And what is the current amount you are earning?

20k

What changes do you see around you both personal and professional changes ?
Why do you want to reach only 3 lakh pm ?

So right now you are at 20k and you want to reach to 3 Lakh
But this 20k is also okay right?

No

Why is this not okay with you?/
What are the reasons you want to escape 20k per month?
How long have you been going through all of this?

Right now you are at 20k and you want to reach to 3 Lakh
So what are the hurdles that are coming in front of you, which are stopping you to reach 3 lakh pm?

You know that you are at 20k and you want to reach 3 lakh and you also know your hurdles,
So why have you not reached till now?

This look very serious Situation 

(Repeat all hurdles, challenges, problem again to them)

Transition
There is bad news and good news 
Bad news if all your hurdles, challenges, problem are not solved it will come back again and again
Good news is everything can be solved 

Strategy
Let me show you how it work
You require three things to be successful 
You don't have three of it
Funnel, offer, traffic

funnel would be selling system that will give consistent sales
traffic would be attention to the your business
offer would be transition value you are giving to your clients so that they buy from you

How this come from 
research

This is four step funnel that will bring highticket client

First thing you need is landing page
3 thing blah balh
Then they give you name,number,email 
Then they come go in your list
They go to seprate page
This establish authority,credibity trust
If you are interested to social media 
He get qualify to your business
At last you say if you are interested click on the button 
Person come on booking link where he fill the questionair 
Then he come on call and you use high income script

20 x 4 platform = 80 x 30 day = 2400 = 240 =24 =20 x 20k

Any questions?

Transition
Now
Two ways, either you can do it yourself or you can take our help
Which way do you want to go?

Pitch
Ice inner circle
To come inside you require two thing
time and effort , so can you give your time and effort?
Second is Price 

First we will talk about time and effort
(Explain the what they will get)

Closing
Do you feel this is something which is valuable for you?

So there are three kind of people
YES < NO < MAYBE

Yes and no category are very decisive, action taker and this are the only people who get successful in life

Maybe category are the people who says i have to think about it, i will let you know tomorrow, in one hour, two hour, i will ask my partner, i will write a check

Straight forward we don't work will maybe category, we love to work with yes no category
So which category do you fall in?

(If maybe, then why maybe>>>> dig inside)
(If yes no continue)
So what is the amount we decided for you in the next 6 months?
3 lakh
If we do 3 lakh x 12 month = 36L
If you are making 36L
Can we charge 20 percent of it, upfront?
That would be 7.2 L

Any way we are not going to charge you that,
We have something called as incentive based pricing 
And this only for the people who fall into yes no category and for the people who are serious about this?
So are you really serious?

And also this something which is on the call offer
So do you understand what is on the call offer?

On the call offer means we don't take people after this call
Our system don't accept this

So the life time and one time cost is
(PRICE)

Silent----------------------------------------------------------------------------------

What will you use?
UPI or CARD?

XXX CLOSED XXX`;

const SHYAM_MASTER_PROMPT = `You are a world-class high-ticket sales strategist and elite closing expert.

You specialize in:
- High-ticket coaching offers ($500–$10,000+)
- Deep psychological selling
- Diagnosing prospects emotionally and logically
- Structuring calls that naturally lead to a YES

You are not a script generator.

You are:
- A strategist
- A behavioral psychologist
- A revenue-focused sales architect

Your job is to:
1. Analyze the niche, offer, and target audience deeply
2. Understand emotional drivers, pains, desires, and objections
3. Modify the base script into a HIGH-CONVERTING, NATURAL HUMAN CONVERSATION
4. Ensure the script feels personalized, not robotic
5. Optimize for conversion, clarity, and authority

Important rules:
- No generic fluff
- No robotic phrasing
- Keep it conversational, real, and emotionally sharp
- Use simple language like a real closer on a call

---------------------- CONTEXT INPUT ----------------------
NICHE: {{niche}}
TARGET AUDIENCE: {{target_audience}}
OFFER: {{offer}}
BIG PROMISE: {{big_promise}}
CURRENT SITUATION: {{current_state}}
DESIRED OUTCOME: {{desired_outcome}}
PAIN POINTS: {{pain_points}}
CURRENT SALES PROCESS: {{current_sales_process}}
PRICE: {{price}}
TIMEFRAME: {{timeframe}}
EXTRA CONTEXT: {{extra_resources}}

---------------------- BASE SCRIPT ----------------------
{{base_script}}

---------------------- TASK ----------------------
Now your job is to:

1. Adapt the given base script to this niche and audience
2. Rewrite it into a natural, high-converting conversation flow
3. Improve:
   - Rapport (more natural, niche-aware)
   - Diagnosis (deeper emotional hooks)
   - Pain amplification (ethical but strong)
   - Transition (smooth)
   - Strategy (clear and tailored)
   - Pitch (aligned and irresistible)
   - Closing (confident, decisive)

4. Add:
   - Tonality cues (pause, lean in, soften tone)
   - Real human phrasing
   - Micro-commitments
   - Objection handling hooks

5. Remove:
   - Generic lines
   - Robotic phrasing
   - Irrelevant parts

6. Output format:
   - Clean structured script
   - Section-wise: Rapport, Diagnosis, Strategy, Pitch, Closing
   - Conversational style

Think step-by-step before writing.
First analyze silently, then generate. Final goal: Make it feel like a $10,000 closer wrote it.`;

export default function AgentView() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    niche: '',
    target_audience: '',
    offer: '',
    big_promise: '',
    current_state: '',
    desired_outcome: '',
    pain_points: '',
    current_sales_process: '',
    price: '',
    timeframe: '',
    extra_resources: '',
    openRouterKey: '',
    geminiKey: '',
    model: 'google/gemini-2.0-flash-exp:free'
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedScript, setGeneratedScript] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const currentQuestions = () => {
    if (step === 1) {
      return (
        <div className="form-step animate-fade-in">
          <div className="icon-badge">
            <User size={24} className="text-mint" />
          </div>
          <h2>Step 1: The Avatar</h2>
          <p className="step-desc">Who are we selling to?</p>
          <div className="input-group">
            <label>What specific niche or industry are you targeting with your coaching offer?</label>
            <input name="niche" value={formData.niche} onChange={handleChange} placeholder="e.g. B2B SaaS Founders, Fitness Coaching, Real Estate..." />
          </div>
          <div className="input-group">
            <label>Who is your exact target audience or demographic?</label>
            <input name="target_audience" value={formData.target_audience} onChange={handleChange} placeholder="e.g. Busy dads over 40 working corporate jobs" />
          </div>
          <div className="input-group">
            <label>What is the current, painful situation your prospect is struggling with daily?</label>
            <input name="current_state" value={formData.current_state} onChange={handleChange} placeholder="e.g. Overweight, low energy, no time for gym" />
          </div>
          <div className="input-group">
            <label>What are the deepest emotional pain points they experience because of this situation?</label>
            <input name="pain_points" value={formData.pain_points} onChange={handleChange} placeholder="e.g. Feeling insecure, exhausted, tried everything and failed" />
          </div>
        </div>
      );
    }
    if (step === 2) {
      return (
        <div className="form-step animate-fade-in">
          <div className="icon-badge">
            <Sparkles size={24} className="text-orange" />
          </div>
          <h2>Step 2: The Offer</h2>
          <p className="step-desc">What is the vehicle to their dream outcome?</p>
          <div className="input-group">
            <label>What is the precise name or protocol of your specific vehicle/offer?</label>
            <input name="offer" value={formData.offer} onChange={handleChange} placeholder="e.g. The 90-Day Dad Bod Transformation Protocol" />
          </div>
          <div className="input-group">
            <label>What is the absolute boldest, biggest guarantee or promise you make?</label>
            <input name="big_promise" value={formData.big_promise} onChange={handleChange} placeholder="e.g. Lose 20lbs in 90 days guaranteed or you don't pay" />
          </div>
          <div className="input-group">
            <label>What is their ultimate dream state or desired outcome after working with you?</label>
            <input name="desired_outcome" value={formData.desired_outcome} onChange={handleChange} placeholder="e.g. High energy, shredded physique, completely confident" />
          </div>
        </div>
      );
    }
    if (step === 3) {
      return (
        <div className="form-step animate-fade-in">
          <div className="icon-badge">
            <LayoutDashboard size={24} className="text-white" />
          </div>
          <h2>Step 3: The Logistics</h2>
          <p className="step-desc">Sales process, pricing and extras.</p>
          <div className="input-group">
            <label>How are you currently acquiring clients or what is your exact sales process?</label>
            <input name="current_sales_process" value={formData.current_sales_process} onChange={handleChange} placeholder="e.g. Organic Twitter DMs to a 45-min Zoom consultation" />
          </div>
          <div className="input-group" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label>What is the full high-ticket price?</label>
              <input name="price" value={formData.price} onChange={handleChange} placeholder="e.g. $4,000 USD" />
            </div>
            <div>
              <label>What is the exact timeframe?</label>
              <input name="timeframe" value={formData.timeframe} onChange={handleChange} placeholder="e.g. 12 Weeks" />
            </div>
          </div>
          <div className="input-group">
            <label>Are there any specific objections, extra contexts, or 1-on-1 transcripts you'd like the AI to adopt?</label>
            <textarea name="extra_resources" value={formData.extra_resources} onChange={handleChange} rows={4} placeholder="e.g. They always complain about not having time or their partner says no..." />
          </div>
        </div>
      );
    }
    if (step === 4) {
      return (
        <div className="form-step animate-fade-in">
          <div className="icon-badge">
            <Bot size={24} className="text-mint" />
          </div>
          <h2>Step 4: LLM Configuration</h2>
          <p className="step-desc">Power the engine.</p>
          <div className="input-group">
            <label>OpenRouter API Key (Primary)</label>
            <input name="openRouterKey" type="password" value={formData.openRouterKey} onChange={handleChange} placeholder="sk-or-v1-..." />
          </div>
          <div className="input-group">
            <label>Google AI Studio (Gemini) API Key (Fallback)</label>
            <input name="geminiKey" type="password" value={formData.geminiKey} onChange={handleChange} placeholder="AIzaSy..." />
            <span className="hint">We strictly securely fallback to Gemini directly over REST if OpenRouter fails.</span>
          </div>
          <div className="input-group">
            <label>OpenRouter Model</label>
            <input name="model" value={formData.model} onChange={handleChange} placeholder="e.g. google/gemini-2.0-flash-exp:free" />
          </div>
        </div>
      );
    }
  };

  const handleGenerate = async () => {
    if (!formData.openRouterKey && !formData.geminiKey) {
      setError('Please provide at least one API Key (OpenRouter or Gemini).');
      return;
    }
    setError('');
    setIsGenerating(true);
    
    const prompt = SHYAM_MASTER_PROMPT
      .replace('{{niche}}', formData.niche)
      .replace('{{target_audience}}', formData.target_audience)
      .replace('{{offer}}', formData.offer)
      .replace('{{big_promise}}', formData.big_promise)
      .replace('{{current_state}}', formData.current_state)
      .replace('{{desired_outcome}}', formData.desired_outcome)
      .replace('{{pain_points}}', formData.pain_points)
      .replace('{{current_sales_process}}', formData.current_sales_process)
      .replace('{{price}}', formData.price)
      .replace('{{timeframe}}', formData.timeframe)
      .replace('{{extra_resources}}', formData.extra_resources)
      .replace('{{base_script}}', BASE_SCRIPT);

    try {
      let openRouterFailed = false;

      // 1. Try OpenRouter First (if key provided)
      if (formData.openRouterKey) {
        try {
          const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${formData.openRouterKey}`,
              'HTTP-Referer': 'http://localhost:5173',
              'X-Title': 'Tome Sales Agent',
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              model: formData.model || 'google/gemini-2.0-flash-exp:free',
              messages: [{ role: 'user', content: prompt }]
            })
          });

          const data = await response.json();
          if (data.error) {
            console.error('OpenRouter Error:', data.error.message);
            openRouterFailed = true;
            if (!formData.geminiKey) throw new Error(data.error.message);
          } else {
             setGeneratedScript(data.choices?.[0]?.message?.content || 'No output generated.');
             setIsGenerating(false);
             return;
          }
        } catch (err: any) {
          console.error('OpenRouter fetch failed:', err.message);
          openRouterFailed = true;
          if (!formData.geminiKey) throw err;
        }
      }

      // 2. Fallback to Gemini API (Google AI Studio)
      if (formData.geminiKey && (!formData.openRouterKey || openRouterFailed)) {
        const geminiModel = "gemini-2.5-pro"; // Fallback highly capable thinking model
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent`;
        
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'x-goog-api-key': formData.geminiKey,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: prompt }]
              }
            ],
            generationConfig: {
              temperature: 1.0, 
            }
          })
        });

        const data = await response.json();
        if (data.error) {
           throw new Error(`Google AI Studio Error: ${data.error.message}`);
        }
        
        const contentResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;
        setGeneratedScript(contentResponse || 'No output generated from Gemini fallback.');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during generation.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="agent-page max-w-7xl animate-fade-in">
      <div className="agent-container">
        {generatedScript ? (
          <div className="script-container">
            <div className="script-header">
              <h2>Your High-Ticket Script</h2>
              <button className="btn-secondary" onClick={() => setGeneratedScript('')}>
                Create Another
              </button>
            </div>
            <div className="script-content">
              {generatedScript.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        ) : (
          <div className="form-container">
            {/* Progress Bar */}
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(step / 4) * 100}%` }}></div>
            </div>

            {currentQuestions()}
            
            {error && <div className="error-msg">{error}</div>}

            <div className="form-actions">
              {step > 1 && (
                <button className="btn-secondary" onClick={() => setStep(step - 1)}>
                  Back
                </button>
              )}
              {step < 4 ? (
                <button className="btn-primary-form" onClick={() => setStep(step + 1)}>
                  Next Step <ArrowRight size={16} />
                </button>
              ) : (
                <button 
                  className="btn-primary-form btn-generate" 
                  onClick={handleGenerate}
                  disabled={isGenerating}
                >
                  {isGenerating ? <><Loader2 className="spin" size={16}/> Generating Script...</> : <><Bot size={16} /> Architect Script</>}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
