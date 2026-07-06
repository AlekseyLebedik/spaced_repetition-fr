import { useState } from "react";
import { motion } from "motion/react";

import { Autocomplete } from "@/shared/ui/autocomplete";
import { DatePicker } from "@/shared/ui/data-picker/index";
import { FloatingPanel } from "@/shared/ui/floating-panel";

import type { RepetitionSearchBoxProps, RepetitionTopic } from "../model/types";

type ActiveField = "topic" | "date" | null;

export function RepetitionSearchBox({
  value,
  onChange,
  topicOptions,
  isTopicsLoading = false,
}: RepetitionSearchBoxProps) {
  const [activeField, setActiveField] = useState<ActiveField>(null);

  const topicFlex = getFieldFlex(activeField, "topic");
  const dateFlex = getFieldFlex(activeField, "date");

  const handleTopicQueryChange = (topicQuery: string) => {
    onChange({
      ...value,
      topicQuery,
      selectedTopic: null,
    });
  };

  const handleTopicSelect = (topic: RepetitionTopic) => {
    onChange({
      ...value,
      topicQuery: topic.title,
      selectedTopic: topic,
    });
  };

  const handleDateChange = (date: Date | null) => {
    onChange({
      ...value,
      date,
    });
  };

  return (
    <div>
      <div>HELLO</div>
      <FloatingPanel
        title="Search repetition"
        backgroundClassName="bg-transparent"
        titleClassName="text-amber-600 dark:text-cyan-400"
        contentClassName="p-2"
      >
        <div className="flex w-full items-start gap-2 overflow-visible">
          <motion.div
            layout
            animate={{ flex: topicFlex }}
            transition={{
              type: "spring",
              stiffness: 320,
              damping: 32,
            }}
            onFocusCapture={() => setActiveField("topic")}
            onClick={() => setActiveField("topic")}
            className="min-w-0 overflow-visible sm:flex-1"
          >
            <Autocomplete
              value={value.topicQuery}
              onChange={handleTopicQueryChange}
              options={topicOptions}
              isLoading={isTopicsLoading}
              minLength={1}
              placeholder="Тема"
              emptyText="Темы не найдены"
              getOptionId={(option) => option.id}
              getOptionLabel={(option) => option.title}
              onSelect={handleTopicSelect}
              renderOption={(option) => (
                <div className="flex min-w-0 flex-col">
                  <span className="truncate font-medium">{option.title}</span>

                  {option.description && (
                    <span className="truncate text-xs text-zinc-500">
                      {option.description}
                    </span>
                  )}
                </div>
              )}
            />
          </motion.div>

          <motion.div
            layout
            animate={{ flex: dateFlex }}
            transition={{
              type: "spring",
              stiffness: 320,
              damping: 32,
            }}
            onFocusCapture={() => setActiveField("date")}
            onClick={() => setActiveField("date")}
            className="min-w-0 overflow-visible sm:flex-1"
          >
            <DatePicker
              value={value.date}
              onChange={handleDateChange}
              placeholder="Дата"
            />
          </motion.div>
        </div>
      </FloatingPanel>
    </div>
  );
}

function getFieldFlex(
  activeField: ActiveField,
  field: Exclude<ActiveField, null>,
) {
  if (!activeField) {
    return 1;
  }

  return activeField === field ? 7 : 3;
}
