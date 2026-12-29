# terndotdev.github.io

[tern](https://github.com/terndotdev/tern) 공식 홈페이지입니다. 빌드 과정이 없는 정적 사이트이며 GitHub Pages가 저장소 루트를 그대로 제공합니다.

- 한국어: <https://terndotdev.github.io/>
- 영어: <https://terndotdev.github.io/en/>

## 구조

| 경로 | 내용 |
| --- | --- |
| `index.html`, `en/index.html` | 한국어, 영어 페이지 |
| `assets/site.css` | 스타일과 테마 색상 |
| `assets/theme.js` | 저장된 테마 적용과 전환 |
| `assets/site.js` | OS 감지와 다운로드 메뉴 |
| `assets/img/` | 로고, 앱 화면, 공유용 이미지 |
| `assets/fonts/` | 글꼴과 라이선스(SIL OFL 1.1) |

## 로컬에서 보기

```bash
python3 -m http.server 4173
```

브라우저에서 <http://localhost:4173>을 여세요.

## 수정할 때

- 두 언어의 구조가 같습니다. 한쪽을 고치면 다른 쪽도 함께 고치세요.
- 기능 설명과 다운로드 링크는 tern 저장소의 `README.md`와 `docs/`를 기준으로 합니다.
- 글꼴 파일에는 페이지에서 쓰는 글자만 들어 있습니다. 문구를 바꿨다면 [Wanted Sans](https://github.com/wanteddev/wanted-sans)의 `WantedSansVariable.ttf`로 다시 만드세요.

	```bash
	pip install fonttools brotli
	python3 scripts/subset-fonts.py <WantedSansVariable.ttf 경로>
	```

- `assets/img/`의 `hero-*`는 tern 저장소의 `.github/readme/`에서 복사했습니다. `threads-*`와 `diff-*`는 같은 이미지의 일부를 잘라 만들었습니다.
