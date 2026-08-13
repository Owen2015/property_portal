'use client'

import { useState } from 'react'

export default function BatchPredictPage() {
  const [jsonInput, setJsonInput] = useState('')
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isValidJson, setIsValidJson] = useState(true)
  const [apiResponse, setApiResponse] = useState<string>('')
  const [rawResponse, setRawResponse] = useState<string>('')
  const [responseStatus, setResponseStatus] = useState<number | null>(null)

  const validateAndParseJSON = (input: string) => {
    try {
      const parsed = JSON.parse(input)
      
      if (!parsed.features || !Array.isArray(parsed.features)) {
        throw new Error('Missing "features" array in JSON')
      }

      if (parsed.features.length === 0) {
        throw new Error('Features array is empty')
      }

      // Validate each feature array
      parsed.features.forEach((feature: any, index: number) => {
        if (!Array.isArray(feature)) {
          throw new Error(`Feature at index ${index} is not an array`)
        }
        
        // Clean up trailing commas
        const cleanFeature = feature.filter((val: any) => val !== undefined && val !== null)
        
        if (cleanFeature.length !== 7) {
          throw new Error(`Feature at index ${index} must have exactly 7 values (got ${cleanFeature.length})`)
        }
        
        // Check if all values are numbers
        cleanFeature.forEach((val: any, idx: number) => {
          if (isNaN(Number(val))) {
            throw new Error(`Invalid number at index ${index}, position ${idx}: ${val}`)
          }
        })
      })

      setIsValidJson(true)
      setError(null)
      return parsed
    } catch (err) {
      setIsValidJson(false)
      setError(err instanceof Error ? err.message : 'Invalid JSON format')
      return null
    }
  }

  const handleSubmit = async () => {
    if (!jsonInput.trim()) {
      setError('Please enter JSON data')
      return
    }

    const parsed = validateAndParseJSON(jsonInput)
    if (!parsed) return

    setLoading(true)
    setError(null)
    setResults([])
    setApiResponse('')
    setRawResponse('')
    setResponseStatus(null)

    try {
      const response = await fetch('http://127.0.0.1:8000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'text/plain, application/json, */*',
        },
        body: jsonInput,
      })

      setResponseStatus(response.status)

      // Get the response as text
      const responseText = await response.text()
      setRawResponse(responseText)

      if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}\n\nResponse:\n${responseText}`)
      }

      // Display the plain text response
      setApiResponse(responseText)

      // Try to parse as JSON for structured display
      try {
        const data = JSON.parse(responseText)
        
        // Process the response for structured display
        if (data && data.predictions) {
          const predictions = data.predictions.map((pred: any, index: number) => {
            return {
              index: index,
              features: parsed.features[index] || [],
              predictedPrice: pred.price || pred.predicted_price || 0,
              confidence: pred.confidence || 0.85,
              success: true,
              error: null,
              raw: pred
            }
          })
          setResults(predictions)
        } else if (data && data.results) {
          const predictions = data.results.map((pred: any, index: number) => {
            return {
              index: index,
              features: parsed.features[index] || [],
              predictedPrice: pred.price || pred.predicted_price || 0,
              confidence: pred.confidence || 0.85,
              success: true,
              error: null,
              raw: pred
            }
          })
          setResults(predictions)
        } else if (Array.isArray(data)) {
          const predictions = data.map((pred: any, index: number) => {
            return {
              index: index,
              features: parsed.features[index] || [],
              predictedPrice: pred.price || pred.predicted_price || 0,
              confidence: pred.confidence || 0.85,
              success: true,
              error: null,
              raw: pred
            }
          })
          setResults(predictions)
        } else if (typeof data === 'object' && data !== null) {
          // Single prediction or object response
          setResults([{
            index: 0,
            features: parsed.features[0] || [],
            predictedPrice: data.price || data.predicted_price || 0,
            confidence: data.confidence || 0.85,
            success: true,
            error: null,
            raw: data
          }])
        }
      } catch (parseError) {
        // Not JSON, just show as plain text
        console.log('Response is not JSON, showing as plain text')
      }

    } catch (err) {
      if (err instanceof TypeError && err.message.includes('fetch')) {
        setError('CORS error: Unable to connect to the API. Please ensure the API server has CORS enabled.')
      } else {
        setError(err instanceof Error ? err.message : 'Failed to connect to API')
      }
      console.error('API Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitWithProxy = async () => {
    if (!jsonInput.trim()) {
      setError('Please enter JSON data')
      return
    }

    const parsed = validateAndParseJSON(jsonInput)
    if (!parsed) return

    setLoading(true)
    setError(null)
    setResults([])
    setApiResponse('')
    setRawResponse('')
    setResponseStatus(null)

    try {
      const response = await fetch('/api/proxy/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: jsonInput,
      })

      setResponseStatus(response.status)
      const responseText = await response.text()
      setRawResponse(responseText)

      if (!response.ok) {
        throw new Error(`Proxy error: ${response.status} ${response.statusText}\n\nResponse:\n${responseText}`)
      }

      setApiResponse(responseText)

      // Try to parse as JSON for structured display
      try {
        const data = JSON.parse(responseText)
        
        if (data && data.predictions) {
          const predictions = data.predictions.map((pred: any, index: number) => {
            return {
              index: index,
              features: parsed.features[index] || [],
              predictedPrice: pred.price || pred.predicted_price || 0,
              confidence: pred.confidence || 0.85,
              success: true,
              error: null,
              raw: pred
            }
          })
          setResults(predictions)
        } else if (data && data.results) {
          const predictions = data.results.map((pred: any, index: number) => {
            return {
              index: index,
              features: parsed.features[index] || [],
              predictedPrice: pred.price || pred.predicted_price || 0,
              confidence: pred.confidence || 0.85,
              success: true,
              error: null,
              raw: pred
            }
          })
          setResults(predictions)
        } else if (Array.isArray(data)) {
          const predictions = data.map((pred: any, index: number) => {
            return {
              index: index,
              features: parsed.features[index] || [],
              predictedPrice: pred.price || pred.predicted_price || 0,
              confidence: pred.confidence || 0.85,
              success: true,
              error: null,
              raw: pred
            }
          })
          setResults(predictions)
        } else if (typeof data === 'object' && data !== null) {
          setResults([{
            index: 0,
            features: parsed.features[0] || [],
            predictedPrice: data.price || data.predicted_price || 0,
            confidence: data.confidence || 0.85,
            success: true,
            error: null,
            raw: data
          }])
        }
      } catch (parseError) {
        // Not JSON, just show as plain text
        console.log('Response is not JSON, showing as plain text')
      }

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect to proxy')
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      setJsonInput(content)
      validateAndParseJSON(content)
    }
    reader.readAsText(file)
  }

  const handleExportResults = () => {
    if (!apiResponse && !results.length) return

    const exportData = {
      timestamp: new Date().toISOString(),
      request: jsonInput,
      responseStatus: responseStatus,
      response: apiResponse || rawResponse,
      parsedResults: results,
    }

    const json = JSON.stringify(exportData, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `api-response-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleClear = () => {
    setJsonInput('')
    setResults([])
    setError(null)
    setIsValidJson(true)
    setApiResponse('')
    setRawResponse('')
    setResponseStatus(null)
  }

  const handleExample = () => {
    const example = {
      features: [
        [1250, 2, 1, 1985, 5200, 3.2, 7.1],
        [1850, 3, 2, 1998, 7500, 5.6, 8.2],
        [2100, 4, 2.5, 2005, 9200, 7.3, 8.5]
      ]
    }
    const jsonStr = JSON.stringify(example, null, 2)
    setJsonInput(jsonStr)
    validateAndParseJSON(jsonStr)
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  }

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 0.8) return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    if (confidence >= 0.6) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
    return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Property Value Estimator
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                JSON Input
              </h2>
              <div className="flex space-x-2">
                <button
                  onClick={handleExample}
                  className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 dark:hover:bg-gray-600"
                >
                  Example
                </button>
                <button
                  onClick={() => document.getElementById('fileUpload')?.click()}
                  className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-200 dark:hover:bg-gray-600"
                >
                  Upload
                </button>
                <input
                  id="fileUpload"
                  type="file"
                  accept=".json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            </div>

            <div className="space-y-4">
              <textarea
                value={jsonInput}
                onChange={(e) => {
                  setJsonInput(e.target.value)
                  validateAndParseJSON(e.target.value)
                }}
                className={`w-full h-64 font-mono text-sm p-3 rounded-md border ${
                  isValidJson ? 'border-gray-300 dark:border-gray-600' : 'border-red-500 dark:border-red-500'
                } bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500`}
                placeholder={`{
  "features": [
    [1250, 2, 1, 1985, 5200, 3.2, 7.1],
    [1850, 3, 2, 1998, 7500, 5.6, 8.2]
  ]
}`}
              />

              {isValidJson && jsonInput && (
                <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-md">
                  <p className="text-sm text-green-600 dark:text-green-400">
                    ✓ Valid JSON format
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleSubmit}
                  disabled={loading || !jsonInput || !isValidJson}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting to API...
                    </span>
                  ) : (
                    `Submit to API`
                  )}
                </button>
                <button
                  onClick={handleClear}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  Clear
                </button>
              </div>
              
            </div>
          </div>

          {/* Results Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                API Response
              </h2>
              {apiResponse && (
                <div className="flex space-x-2">
                  <button
                    onClick={handleExportResults}
                    className="px-3 py-1 text-sm bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded hover:bg-blue-200 dark:hover:bg-blue-800"
                  >
                    Export
                  </button>
                </div>
              )}
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <p className="mt-4 text-gray-600 dark:text-gray-400">
                  Submitting to API...
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500">
                  http://127.0.0.1:8000/predict
                </p>
              </div>
            ) : apiResponse ? (
              <div className="space-y-4">
                {/* Status Code */}
                {responseStatus && (
                  <div className={`p-2 rounded-md ${
                    responseStatus >= 200 && responseStatus < 300 
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                      : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                  }`}>
                    <p className="text-sm font-medium">
                      Status: {responseStatus} {responseStatus >= 200 && responseStatus < 300 ? '✓ Success' : '✗ Error'}
                    </p>
                  </div>
                )}

                {/* Plain Text Response */}
                <div className="bg-gray-50 dark:bg-gray-900 rounded-md p-4">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Raw Response (Plain Text):
                  </p>
                  <pre className="whitespace-pre-wrap font-mono text-sm text-gray-800 dark:text-gray-200 overflow-auto max-h-96 p-3 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700">
                    {apiResponse}
                  </pre>
                </div>

                {/* Parsed Results (if JSON) */}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-96 text-gray-400 dark:text-gray-500">
                <p className="text-lg">No response yet</p>
                <p className="text-sm">Submit JSON to the API to see the response</p>
              </div>
            )}
          </div>
        </div>


        {/* API Info */}
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            API Endpoint: http://127.0.0.1:8000/predict
          </p>
          {rawResponse && rawResponse !== apiResponse && (
            <details className="mt-2 text-left">
              <summary className="text-sm text-blue-600 dark:text-blue-400 cursor-pointer">
                View Raw Response
              </summary>
              <pre className="mt-2 p-3 bg-gray-100 dark:bg-gray-800 rounded-md text-xs overflow-auto max-h-60">
                {rawResponse}
              </pre>
            </details>
          )}
        </div>
      </div>
    </div>
  )
}
