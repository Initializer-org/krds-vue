# /// script
# requires-python = ">=3.11"
# dependencies = ["fonttools[woff]==4.69.1"]
# ///
"""uv run scripts/subset-docs-fonts.py로 문서 전용 글꼴을 갱신한다. 사이트 빌드는 생성물을 그대로 쓴다."""

from pathlib import Path
from subprocess import check_output

from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[1]
source = root / 'public/fonts'
theme = root / 'docs/.vitepress/theme'
target = theme / 'subsets'
target.mkdir(exist_ok=True)

# 동적으로 입력하거나 새로 추가한 글자는 원본 Pretendard GOV로 폴백한다.
text = set(range(32, 127))
text.add(0x2022)  # 비밀번호 마스킹과 CSS 목록 기호(•)
paths = check_output(['git', 'ls-files', '-co', '--exclude-standard', '-z', '--', 'docs', 'src'], cwd=root)
for name in paths.decode().split('\0'):
    path = root / name
    if path.suffix in {'.md', '.vue', '.ts', '.tsx', '.html'} and path.is_file() and not name.endswith(('.test.ts', '.test.tsx', '.spec.ts')):
        text.update(map(ord, path.read_text(encoding='utf-8')))

for weight in ['Regular', 'Medium', 'Bold']:
    font = TTFont(source / f'PretendardGOV-{weight}.subset.woff2', recalcTimestamp=False)
    options = subset.Options()
    options.name_IDs = ['*']
    options.name_languages = ['*']
    options.name_legacy = True
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=sorted(text))
    subsetter.subset(font)
    # 수정본은 별도의 패밀리 이름을 사용하고 저작권과 라이선스 정보를 보존한다.
    for record in font['name'].names:
        if record.nameID in {1, 3, 4, 6, 16}:
            name = record.toUnicode().replace('Pretendard GOV', 'KRDS Docs').replace('PretendardGOV', 'KRDSDocs')
            record.string = name.encode(record.getEncoding())
    font.save(target / f'KRDSDocs-{weight}.woff2')
