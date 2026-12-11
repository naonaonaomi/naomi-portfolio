import type { HomeMessages } from "./ja";

const messages: HomeMessages = {
  tagline: "게임 웹사이트를, 설계부터 구현까지.",
  work: {
    title: "가상 게임 공식 사이트",
    description: "완전 오리지널 IP 게임의 공식 정보 허브.",
    visit: "사이트 보기",
    meta: {
      year: "제작 연도",
      role: "담당",
      roleValue: "설계 · 구현",
      stack: "사용 기술",
    },
    notes: [
      { term: "콘셉트", body: "여기에 해설을 작성합니다." },
      { term: "설계", body: "여기에 해설을 작성합니다." },
      { term: "구현", body: "여기에 해설을 작성합니다." },
    ],
  },
  profile: [
    { heading: "프로필", body: "여기에 자기소개를 작성합니다." },
    { heading: "스킬", body: "여기에 스킬을 작성합니다." },
    { heading: "경력", body: "여기에 경력을 작성합니다." },
  ],
};

export default messages;
