import { Fragment } from "react";

function TagList({ tags = [], onTagClick }) {
  if (!tags.length) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-500">
      <span>หมวด</span>
      {tags.map((tag, index) => {
        const isLastTag = index === tags.length - 1;
        const showConjunction = tags.length > 1 && isLastTag;

        return (
          <Fragment key={`${tag}-${index}`}>
            {showConjunction && <span>และ</span>}
            <button
              type="button"
              onClick={() => onTagClick?.(tag)}
              className="underline decoration-slate-400 underline-offset-2 hover:text-sky-600 hover:decoration-sky-500 transition-colors cursor-pointer"
            >
              {tag}
            </button>
          </Fragment>
        );
      })}
    </div>
  );
}

export default TagList;
