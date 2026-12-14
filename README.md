# CS Mastery Roadmap

대학 CS 강의 8과목 118강 재학습 프로젝트. 이론, 직접 구현, 복습, 기술 면접을 연결한다.

- [학습 로드맵](ROADMAP.md)
- [진척도](PROGRESS.md)
- [첫 강의](01-computer-science/01-computer-and-data/README.md)

공개 저장소에는 강의 원문이나 사내 기밀을 등록하지 않는다.

## 학습 로드맵

| 순서 | 과목 | 강의 수 | 권장 주차 |
|---|---|---:|---|
| 1 | 컴퓨터과학개론 | 15 | 1–2 |
| 2 | 컴퓨터구조 | 15 | 3–4 |
| 3 | 알고리즘 | 15 | 5–8 |
| 4 | 소프트웨어공학 | 15 | 9–10 |
| 5 | 클라우드컴퓨팅 | 15 | 11–12 |
| 6 | 시뮬레이션 | 15 | 13–14 |
| 7 | AI 리터러시 | 15 | 15 |
| 8 | AI 네이티브 기초소양 | 13 | 16 |

전체 118강. 일정은 이해도에 따라 조정한다.

## 빠른 시작 (Codex CLI)

사전 준비: Git, 설치 및 인증을 완료한 Codex CLI, JavaScript 실습용 Node.js 20 이상 권장.

```bash
git clone https://github.com/Hecarim-JYP/cs-mastery-roadmap.git
cd cs-mastery-roadmap
codex
```

이미 Clone한 경우 저장소 루트에서 `git pull origin main`으로 최신 자료를 받은 후 실행한다. 로컬 변경 사항이 있다면 먼저 `git status`로 확인한다.

Codex 대화창에 다음 문장을 입력한다.

> 학습 시작하자. AGENTS.md와 LEARNING_STATE.md를 기준으로 현재 학습 상태를 확인하고, 대화형 튜터 방식으로 순서대로 진행해줘.

별도의 학습 앱이나 서버 실행은 필요하지 않다. Codex가 저장소의 지침과 학습 자료를 읽고 질문을 하나씩 제시한다.

### 대화 예시

```text
나: 학습 시작하자.
튜터: 컴퓨터과학개론 1강입니다. 사전 진단 Q1.
      CPU에서 산술 및 논리 연산을 담당하는 장치는?
나: ALU
튜터: 정답입니다. ALU는 산술 및 논리 연산을 담당합니다.
      Q2. 8bit unsigned integer의 표현 범위는?
나: 0~255
튜터: 정답입니다. 2^8개의 상태를 표현할 수 있습니다.
```

위 내용은 예상 대화 예시이며 실제 CLI 실행 로그는 아니다.

## 학습 운영

1. 현재 학습 상태 및 도래한 복습 확인
2. 학습 목표 안내 및 사전 진단 5문항 (한 문제씩)
3. 대학 강의 수강 및 사용자 완료 확인
4. 핵심 개념 설명 및 이해도 확인
5. 실무 연계 보충학습
6. 단계별 직접 구현 및 테스트 (정답 선제 공개 금지)
7. Code Review 및 개선
8. 복습 10문항 (목표 90%)
9. 기술 면접 시뮬레이션 및 모범 답변
10. 학습 기록, 진척도 갱신 및 D+1/3/7/30 복습 일정 등록

### 대화 명령어

| 입력 | 동작 |
|---|---|
| 학습 시작 | 현재 강의 시작 또는 재개 |
| 이어서 학습 | 마지막 단계부터 재개 |
| 진척도 | 전체 및 과목별 진행률 |
| 복습 시작 | 예정 복습 및 오답 중심 학습 |
| 힌트 | 현재 과제의 다음 단서 |
| 코드 리뷰 | 작성 코드 검토 |
| 학습 종료 | 현재 상태 저장 |
| 다음 강의 | 완료 여부 확인 후 이동 |

명령어는 CLI 옵션이 아닌 자연어 프롬프트이다.

## 실습 및 테스트

첫 강의의 진법 변환 실습:

```bash
cd 01-computer-science/01-computer-and-data/exercises
node --test
```

converter.js의 TODO를 직접 구현한다. 구현 전 정상 변환 테스트는 실패하는 것이 예상된 상태이다. 이후 저장소 루트로 돌아와 학습을 계속한다.

## 학습 종료 및 재개

종료 전 Codex에 '학습 종료'를 입력하고 LEARNING_STATE.md가 갱신되었는지 확인한다. 다음 세션에서 저장소 루트의 Codex를 실행하고 '이어서 학습'을 입력한다.

다른 PC에서도 이어서 진행하려면 저장된 변경 사항을 검토하고 직접 Commit 및 Push한다.

```bash
git status
git diff
git add LEARNING_STATE.md PROGRESS.md
git commit -m "Update learning progress"
git push origin main
```

실습 코드와 학습 노트도 필요에 따라 검토 후 별도로 Stage한다. 다른 PC에서는 git pull 후 재개한다. 공개 저장소이므로 민감한 답변이나 개인 기록은 Push하지 않는다.

## 주요 파일

| 파일 | 역할 |
|---|---|
| [ROADMAP.md](ROADMAP.md) | 16주 학습 계획 |
| [CURRICULUM.md](CURRICULUM.md) | 118강 목차와 강의별 중점 |
| [PROGRESS.md](PROGRESS.md) | 강의 완료 체크리스트 |
| [AGENTS.md](AGENTS.md) | 대화형 튜터 운영 지침 |
| [LEARNING_STATE.md](LEARNING_STATE.md) | 세션 간 학습 상태 |
| [templates/](templates/) | 강의별 공통 템플릿 |

## 현재 범위 및 제한

- 8과목 118강 목차 및 기본 가이드 구축 완료. 상세 교재와 실습은 1강 초안을 제외하면 추가 생성이 필요하다.
- 실제 대학 강의록을 검증하지 않은 설명은 자체 보충학습으로 구분한다.
- Codex의 지침 준수와 상태 저장은 실제 CLI에서 확인해야 한다. 자동 실행되는 독립 학습 프로그램은 아니다.
- 사용자 확인 없이 강의를 완료 처리하거나 Commit/Push하지 않는다.
