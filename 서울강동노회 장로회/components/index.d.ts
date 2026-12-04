import type { ReactNode, MouseEventHandler } from 'react';

/** 알약 모양 버튼. 높이 48px 이상(큰 버튼 56px). */
export interface ButtonProps {
  /** 보여 줄 글자. 짧은 동사로: "투표하기", "내려받기". */
  children: ReactNode;
  /** primary: 화면당 하나(brand 바탕) · secondary: surface-300 바탕 · outline: line-strong 테두리 · danger: 삭제. 기본 primary. */
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  /** md: 48px · lg: 56px, 가로 여백 space-10. 기본 md. */
  size?: 'md' | 'lg';
  /** 글자 앞 아이콘(24px). 아이콘만 있는 버튼은 만들지 않습니다. */
  icon?: ReactNode;
  /** 줄 전체 너비로 늘립니다(모바일 하단 버튼). */
  fullWidth?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: MouseEventHandler<HTMLButtonElement>;
  className?: string;
}
export declare function Button(props: ButtonProps): JSX.Element;

/** 상태·분류 배지. 글자는 항상 ink, 바탕만 tone의 -tint. */
export interface BadgeProps {
  /** 배지 글자: "중요", "진행 중", "받은공문". */
  children: ReactNode;
  /** brand(하늘색): 예정·받은공문 · success(초록): 진행 중·발송공문 · warning(금색): 중요·회의록 · danger: 마감 · neutral: 양식. 기본 neutral. */
  tone?: 'brand' | 'success' | 'warning' | 'danger' | 'neutral';
  className?: string;
}
export declare function Badge(props: BadgeProps): JSX.Element;

/** 앨범·공지·일정 카드. href나 onClick이 있으면 카드 전체가 눌립니다. */
export interface CardProps {
  /** 카드 제목(body-strong). */
  title: ReactNode;
  /** 제목 아래 보조 줄: "2026.10.15 · 사진 48장". */
  meta?: ReactNode;
  /** 위쪽 정사각형 사진 주소. */
  image?: string;
  /** 사진 대체 글. 장식용이면 비워 둡니다. */
  imageAlt?: string;
  /** 사진이 없을 때 회색 자리 표시에 쓸 글자. */
  mediaLabel?: ReactNode;
  /** 제목 위 배지(Badge). */
  badge?: ReactNode;
  /** 제목 아래 본문. 카드가 눌리는 경우 버튼·링크를 넣지 않습니다. */
  children?: ReactNode;
  /** 링크 카드로 만듭니다. */
  href?: string;
  /** 버튼 카드로 만듭니다. */
  onClick?: MouseEventHandler<HTMLElement>;
  className?: string;
}
export declare function Card(props: CardProps): JSX.Element;

export interface VoteOption {
  id: string;
  /** 선택지 글자. */
  label: string;
  /** 지금까지 받은 표 수(결과 표시용). */
  votes?: number;
  /** 이 선택지를 고른 분 이름(가나다순). */
  voters?: string[];
}

/** 투표 하나. 고르기 → 이름 적기 → 한 번 더 확인 → 제출 → 결과 막대(선택지를 눌러 이름 보기). */
export interface VoteCardProps {
  /** 투표 제목. */
  title: ReactNode;
  /** open: 진행 중 · upcoming: 예정 · closed: 마감(결과만 표시). 기본 open. */
  status?: 'open' | 'upcoming' | 'closed';
  /** 마감(예정이면 시작) 일시: "2026.12.10(목) 오후 6시". */
  deadline?: string;
  /** 제목 아래 설명 한두 문장. */
  description?: ReactNode;
  options: VoteOption[];
  /** 이미 투표한 회원이면 그 선택지 id. 주면 결과가 바로 보입니다. */
  myChoice?: string;
  /** 제출했을 때 고른 선택지 id로 불립니다. 저장은 소비하는 쪽이 합니다. */
  onVote?: (optionId: string, name: string) => void;
  /** 투표할 때 이름 입력칸을 보여 줍니다. 기본 true. */
  askName?: boolean;
  /** 이름 입력칸의 처음 값. */
  myName?: string;
  /** 결과에서 선택지를 눌러 투표자 이름을 보여 줍니다. 기본 true. */
  showVoters?: boolean;
  /** 처음부터 펼쳐 둘 선택지 id. 주지 않으면 진행 중인 투표는 투표한 뒤 내가 고른 선택지를, 마감된 투표는 가장 많이 받은 선택지를 펼칩니다. null이면 모두 접습니다. */
  openVoters?: string | null;
  /** 회원 화면: 고르는 단추 없이 선택지만 보여 주고, 마감되면 결과를 보여 줍니다. */
  readOnly?: boolean;
  /** readOnly일 때 아래 안내 글. 기본 "투표 화면에서 이름을 적고 투표합니다." */
  readOnlyNote?: string;
  /** readOnly이고 진행 중일 때 임원이 올린 중간 집계를 보여 줍니다. */
  showTally?: boolean;
  className?: string;
}
export declare function VoteCard(props: VoteCardProps): JSX.Element;

/** 공유하기 버튼. 누르면 보내기 창(데스크톱 가운데 대화상자, 600px 이하 하단 시트)이 열립니다. */
export interface ShareButtonProps {
  /** 보낼 글 제목. 창 위 미리보기와 받는 쪽 제목에 씁니다. */
  title: string;
  /** 보낼 주소. 없으면 지금 주소. */
  url?: string;
  /** 다른 앱으로 보낼 때 함께 넣을 한 줄. 없으면 title. */
  text?: string;
  /** 창 안에 띄울 안내 한 줄(애경사 안내 등). */
  note?: string;
  /** 버튼 모양. 기본 secondary — 화면의 brand 버튼 자리를 빼앗지 않습니다. */
  variant?: 'secondary' | 'outline';
  /** 버튼 글자. 기본 "공유하기". */
  label?: string;
  fullWidth?: boolean;
  /** 처음부터 창을 연 채로 그립니다(미리보기용). */
  defaultOpen?: boolean;
  /** 고른 방법을 알려 줍니다. 실제 사이트는 여기서 카카오 SDK(Kakao.Share)와 sms: 링크를 엽니다. */
  onShare?: (method: 'kakao' | 'sms' | 'copy' | 'native', item: { title: string; url: string }) => void;
  className?: string;
}
export declare function ShareButton(props: ShareButtonProps): JSX.Element;

/** 임원 모드 띠. 임원에게 보이는 화면의 본문 맨 위에 붙입니다(누가 임원인지는 프로그램이 정합니다). */
export interface AdminBarProps {
  /** 임원 이름. */
  name?: string;
  /** 직책: "서기", "총무". */
  role?: string;
  hint?: string;
  onExit?: () => void;
  className?: string;
}
export declare function AdminBar(props: AdminBarProps): JSX.Element;
