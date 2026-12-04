# Badge

상태와 분류를 글자로 알려 주는 작은 표시로, 바탕만 색이 다르고 글자는 항상 `ink`입니다.

| tone | 바탕 | 쓰는 곳 |
| --- | --- | --- |
| `brand` | `brand-tint`(하늘색) | 예정, 받은공문 |
| `success` | `success-tint`(초록) | 진행 중, 발송공문 |
| `warning` | `warning-tint`(금색) | 중요, 회의록, 마감 임박 |
| `danger` | `danger-tint` | 마감, 오류 |
| `neutral` | `surface-400` | 양식 |

- 색만으로 뜻을 전하지 않도록 배지에는 반드시 글자가 있습니다.
- 한 줄에 배지는 두 개까지.
- 글자는 `caption`(14px, 700), 모서리 `radius-sm`.
