import React, { useState } from 'react'

function HomePage() {
  const [formData, setFormData] = useState({
    companyName: '',
    applyAs: '',
    CoverLetterTone: '',
    JobDescription: '',
    CurrentResume: ''
  })

  const [geminiResponse, setGeminiResponse] = useState("")
  const [loading, setLoading] = useState(false)

  async function handlegenerateddata() {
    console.log("FormData:", formData)
    setLoading(true)
    setGeminiResponse("")

    const prompt = `
You are a professional career coach and resume optimization expert. 
Your task is to generate a personalized cover letter, improve the resume content, 
and provide an ATS (Applicant Tracking System) analysis.

Inputs:
Company Name: ${formData.companyName}
Experience Level: ${formData.applyAs} (Fresher / Experienced)
Job Description: ${formData.JobDescription}
Current Resume: ${formData.CurrentResume || "No resume provided, create one."}
Preferred Tone: ${formData.CoverLetterTone}

Output (format clearly in sections):

1. Tailored Cover Letter  
2. Updated Resume Content  
3. Keyword Match Analysis  
4. ATS Score Estimate (0–100)
`

    const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent'
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': 'AIzaSyCELcGUlkAmSGpXjhcfkLxXwxCWExwODa0'
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      })
    }

    try {
      const response = await fetch(url, options)
      const data = await response.json()
      setLoading(false)

      if (!response.ok) {
        console.error("Error:", data)
        alert("Error: " + (data.error?.message || "Something went wrong"))
        return
      }

      console.log("Formatted Data:", data)
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response text"
      setGeminiResponse(text)
      setTimeout(() => {
        document.getElementById("response-section").scrollIntoView({ behavior: "smooth" })
      }, 500)
    } catch (error) {
      setLoading(false)
      console.error("Network error:", error)
      alert("Network error! Check your internet or API key.")
    }
  }

  // Function to Format Response into Sections
  function formatResponse(text) {
    const sections = text.split(/\d+\.\s+/).filter(Boolean)
    const titles = ["Tailored Cover Letter", "Updated Resume Content", "Keyword Match Analysis", "ATS Score Estimate"]

    return (
      <div className="mt-4">
        {sections.map((section, i) => (
          <div key={i} className="card shadow-sm mb-3 border-0 rounded-3">
            <div className="card-body">
              <h5 className="card-title text-primary mb-3">{titles[i] || `Section ${i + 1}`}</h5>
              <pre className="card-text" style={{ whiteSpace: 'pre-wrap', fontSize: '15px', lineHeight: '1.6' }}>
                {section.trim()}
              </pre>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="container py-5">
      <div className="p-4 bg-light rounded shadow-sm">
        <h2 className="text-center mb-4 fw-bold text-primary">AI Cover Letter Generator</h2>

        <form>
          <div className="mb-3">
            <label htmlFor="companyName" className="form-label fw-semibold">Company Name</label>
            <input
              type="text"
              className="form-control"
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, [e.target.name]: e.target.value })}
            />
            <div className="form-text">Company you're applying to</div>
          </div>

          <div className="mb-3">
            <label htmlFor="applyAs" className="form-label fw-semibold">Applying as</label>
            <select
              className="form-select"
              id="applyAs"
              value={formData.applyAs}
              onChange={(e) => setFormData({ ...formData, applyAs: e.target.value })}
            >
              <option value="">-- Select --</option>
              <option value="Fresher">Fresher</option>
              <option value="Experienced">Experienced</option>
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="CoverLetterTone" className="form-label fw-semibold">Cover Letter Tone</label>
            <select
              className="form-select"
              id="CoverLetterTone"
              value={formData.CoverLetterTone}
              onChange={(e) => setFormData({ ...formData, CoverLetterTone: e.target.value })}
            >
              <option value="">-- Select Tone --</option>
              <option value="Formal">Formal</option>
              <option value="Informal">Informal</option>
              <option value="Casual">Casual</option>
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="JobDescription" className="form-label fw-semibold">Job Description</label>
            <textarea
              className="form-control"
              id="JobDescription"
              rows="3"
              value={formData.JobDescription}
              onChange={(e) => setFormData({ ...formData, JobDescription: e.target.value })}
            ></textarea>
          </div>

          <div className="mb-3">
            <label htmlFor="CurrentResume" className="form-label fw-semibold">Current Resume Description</label>
            <textarea
              className="form-control"
              id="CurrentResume"
              rows="3"
              value={formData.CurrentResume}
              onChange={(e) => setFormData({ ...formData, CurrentResume: e.target.value })}
            ></textarea>
          </div>

          <button
            type="button"
            className="btn btn-primary w-100 fw-semibold"
            onClick={handlegenerateddata}
            disabled={loading}
          >
            {loading ? "⏳ Generating..." : " Generate Cover Letter"}
          </button>
        </form>
      </div>

      {/* ---------------- RESPONSE SECTION ---------------- */}
      {geminiResponse && (
        <div id="response-section" className="mt-5">
          <h3 className="text-center text-success mb-4">Gemini AI Response</h3>
          {formatResponse(geminiResponse)}
        </div>
      )}
    </div>
  )
}

export default HomePage
