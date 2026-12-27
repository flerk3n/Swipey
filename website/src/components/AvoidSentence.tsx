import { Fragment } from "react";
import { avoidList } from "../lib/learning";
import { useDemo } from "../lib/store";

const LIMIT = 9;

/** The instruction your skips add to the next request, as feedback.py words it. */
export function AvoidSentence() {
  const { skipped } = useDemo();
  const words = avoidList(skipped).slice(-LIMIT);
  const last = skipped.at(-1);
  return (
    <figure className="avoid">
      <blockquote aria-live="polite">
        {words.length === 0 ? (
          "Nothing to avoid yet."
        ) : (
          <>
            Avoid{" "}
            {words.map((word, i) => (
              <Fragment key={word}>
                {i > 0 && (i === words.length - 1 ? " and " : ", ")}
                <mark>{word}</mark>
              </Fragment>
            ))}
            .
          </>
        )}
      </blockquote>
      <figcaption>
        {last ? (
          <>
            Built from your swipes above. Last skipped: “{last.title}”.{" "}
            <a href="#phone">Skip another card</a> and this changes.
          </>
        ) : (
          <a href="#phone">Skip a card</a>
        )}
      </figcaption>
    </figure>
  );
}
