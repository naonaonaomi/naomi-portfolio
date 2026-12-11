import type { HomeMessages } from "./ja";

const messages: HomeMessages = {
  worksLead: "제작한 작품입니다.",
  work: {
    label: "작품",
    title: "가상 게임 공식 사이트",
    description: "완전 오리지널 IP 게임의 공식 정보 허브.",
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
