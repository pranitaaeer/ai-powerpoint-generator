
import { FileText } from 'lucide-react'

interface TopicInputProps {
  topic: string
  onTopicChange: (value: string) => void
}

const TopicInput = ({
  topic,
  onTopicChange,
}: TopicInputProps) => {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-800 mb-3">
        What is your presentation about?
      </label>

      <div className="relative">
        <div className="absolute left-4 top-4 text-violet-500">
          <FileText size={20} />
        </div>

        <textarea
          value={topic}
          onChange={(e) => onTopicChange(e.target.value)}
          maxLength={200}
          rows={4}
          placeholder="Example: The Future of Artificial Intelligence in Healthcare..."
          className="w-full resize-none rounded-2xl border border-gray-200 bg-gray-50 pl-12 pr-5 py-4 text-sm text-gray-800 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100 placeholder:text-gray-400"
        />
      </div>

      <div className="flex justify-between items-center mt-2">
        <p className="text-xs text-gray-400">
          Describe your topic clearly for better results.
        </p>
        <span className="text-xs text-gray-400">
          {topic.length}/200
        </span>
      </div>
    </div>
  )
}

export default TopicInput
