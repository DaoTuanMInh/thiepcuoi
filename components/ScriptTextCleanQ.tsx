import React from 'react';

interface ScriptTextCleanQProps {
  text: string;
}

/**
 * Hiển thị tên thư pháp bằng Imperial Script, riêng chữ 'Q' hoa chuyển sang
 * Luxurious Script để có nét chữ Q cổ điển tròn đẹp (không bị giống số 2).
 */
export function ScriptTextCleanQ({ text }: ScriptTextCleanQProps) {
  const parts = text.split(/(Q)/g);
  return (
    <>
      {parts.map((part, idx) =>
        part === 'Q' ? (
          <span
            key={idx}
            style={{
              fontFamily: "'Luxurious Script', cursive",
              fontSize: '1.14em',
              lineHeight: 0.9,
              marginRight: '0.02em',
              display: 'inline-block',
              verticalAlign: 'baseline',
            }}
          >
            Q
          </span>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}
