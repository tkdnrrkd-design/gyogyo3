document.addEventListener('DOMContentLoaded', () => {
    const resultsArea = document.getElementById('results-area');
    const resultsContent = document.querySelector('.sheet-content');

    // XML Data with 'editorial.xsd' compliant structure
    // Includes the 'Classic' entries + 'Kim Science' + 'History' entry
    const xmlData = `<?xml version="1.0" encoding="UTF-8"?>
<editorials xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:noNamespaceSchemaLocation="editorial.xsd">
    <editorial id="edi001">
        <title>이제 다시 독서다</title>
        <author>이병기</author>
        <date>2024-01-15</date>
        <structure>
            <background>인공지능이 널리 이용되고 있다</background>
            <evidence>중학생도 쓴다. 초등학생도 쓴다.</evidence>
            <argument>일은 인공지능이하고, 사람은 책을 읽으며 즐긴다.</argument>
            <fact>책을 안 읽는다</fact>
        </structure>
    </editorial>
    <editorial id="edi002">
        <title>북극곰의 위기</title>
        <author>김철수</author>
        <date>2024-02-10</date>
        <structure>
            <background>지구 온난화가 가속화되고 있다</background>
            <evidence>해수면이 상승했다.</evidence>
            <argument>탄소 배출을 줄이기 위한 즉각적인 실천이 필요하다.</argument>
            <fact>빙하 면적이 역대 최저다</fact>
        </structure>
    </editorial>
    <editorial id="edi003">
        <title>금리와 내 집 마련</title>
        <author>박영희</author>
        <date>2024-03-05</date>
        <structure>
            <background>기준 금리가 연속 동결되었다</background>
            <evidence>대출 이자 부담이 크다.</evidence>
            <argument>시장 상황을 관망하며 신중하게 접근해야 한다.</argument>
            <fact>부동산 거래량이 감소했다</fact>
        </structure>
    </editorial>
    <editorial id="edi004">
        <title>걷기 운동의 기적</title>
        <author>최민수</author>
        <date>2024-03-20</date>
        <structure>
            <background>현대인들의 운동 부족이 심각하다</background>
            <evidence>하루 30분 걷기는 심혈관에 좋다.</evidence>
            <argument>가까운 거리는 걸어 다니는 습관을 기르자.</argument>
            <fact>스트레스 해소에 도움이 된다</fact>
        </structure>
    </editorial>
    <editorial id="edi005">
        <title>자율주행의 미래</title>
        <author>정주리</author>
        <date>2024-04-12</date>
        <structure>
            <background>자동차 산업이 소프트웨어 중심으로 변하고 있다</background>
            <evidence>테슬라가 새로운 FSD를 공개했다.</evidence>
            <argument>안전 법규 마련이 기술 발전 속도를 따라가야 한다.</argument>
            <fact>국내 고속도로 자율주행 시험이 확대된다</fact>
        </structure>
    </editorial>
    <editorial id="edi006">
        <title>코딩 교육 필수 시대</title>
        <author>한상우</author>
        <date>2024-05-01</date>
        <structure>
            <background>디지털 리터러시가 중요해지고 있다</background>
            <evidence>초등학교 코딩 수업이 늘었다.</evidence>
            <argument>단순 암기가 아닌 문제 해결 중심의 교육이 되어야 한다.</argument>
            <fact>논리적 사고력을 키워준다</fact>
        </structure>
    </editorial>
    <editorial id="edi007">
        <title>K-콘텐츠의 힘</title>
        <author>이지혜</author>
        <date>2024-05-15</date>
        <structure>
            <background>한국 드라마와 영화가 세계를 휩쓸고 있다</background>
            <evidence>OTT 플랫폼 내 시청률 1위를 기록했다.</evidence>
            <argument>지속적인 창작 생태계 지원이 필요하다.</argument>
            <fact>외국인들의 한국어 학습 수요가 늘었다</fact>
        </structure>
    </editorial>
    <editorial id="edi008">
        <title>플라스틱 없는 일상</title>
        <author>강태풍</author>
        <date>2024-06-05</date>
        <structure>
            <background>미세 플라스틱 오염이 인간을 위협한다</background>
            <evidence>일회용 컵 사용량이 급증했다.</evidence>
            <argument>기업의 친환경 포장재 도입이 필수적이다.</argument>
            <fact>재활용률은 여전히 낮다</fact>
        </structure>
    </editorial>
    <editorial id="edi009">
        <title>다시 달로, 아르테미스</title>
        <author>조경수</author>
        <date>2024-07-20</date>
        <structure>
            <background>유인 달 탐사 프로젝트가 진행 중이다</background>
            <evidence>새로운 우주복이 개발되었다.</evidence>
            <argument>우주는 인류의 다음 거주지가 될 것이다.</argument>
            <fact>민간 우주 기업들이 참여하고 있다</fact>
        </structure>
    </editorial>
    <editorial id="edi010">
        <title>펫팸족 1500만 시대</title>
        <author>윤나래</author>
        <date>2024-08-10</date>
        <structure>
            <background>반려동물을 가족으로 여기는 사람이 많다</background>
            <evidence>관련 산업 규모가 매년 성장한다.</evidence>
            <argument>입양 전 책임감에 대한 교육이 선행되어야 한다.</argument>
            <fact>유기 동물 보호소는 포화 상태다</fact>
        </structure>
    </editorial>
    <editorial id="edi011">
        <title>인공지능과 인류의 미래</title>
        <author>김과학</author>
        <date>2024-09-01</date>
        <structure>
            <background>AI 기술이 특이점에 다가가고 있다</background>
            <evidence>딥러닝 모델의 파라미터가 조 단위로 늘었다.</evidence>
            <argument>기술의 발전과 함께 윤리적 가이드라인이 필요하다.</argument>
            <fact>생성형 AI가 산업 전반을 바꾸고 있다</fact>
        </structure>
    </editorial>
    <editorial id="edi012">
        <title>올바른 역사 교육</title>
        <author>최역사</author>
        <date>2024-10-03</date>
        <structure>
            <background>청소년들의 한국사 인식 부재가 논란이다</background>
            <evidence>기초적인 역사 사실을 모르는 경우가 많다.</evidence>
            <argument>올바른 한국사 교육을 통해 민족 정체성을 확립해야 한다.</argument>
            <fact>한국사는 수능 필수 과목이다</fact>
        </structure>
    </editorial>
</editorials>`;

    let xmlDoc = null;
    try {
        const parser = new DOMParser();
        xmlDoc = parser.parseFromString(xmlData, "text/xml");
        console.log("Archive Database Loaded");
    } catch (err) {
        console.error("Error parsing XML:", err);
    }

    // Navigation
    const navItems = document.querySelectorAll('.nav-item');
    const searchPanels = document.querySelectorAll('.archive-panel');

    // Auto-update Date
    const dateStamp = document.getElementById('current-date');
    if (dateStamp) {
        const now = new Date();
        dateStamp.innerText = now.toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' });
    }

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(n => n.classList.remove('active'));
            searchPanels.forEach(p => p.classList.remove('active'));

            item.classList.add('active');
            const targetId = item.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Search Interaction
    const buttons = document.querySelectorAll('.btn-search');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const panel = e.target.closest('.archive-panel');
            const input = panel.querySelector('input');
            const type = panel.id.replace('-search', '');
            const query = input.value.trim();

            if (query) {
                performArchiveSearch(type, query);
            } else {
                input.style.backgroundColor = 'rgba(139, 0, 0, 0.05)';
                setTimeout(() => input.style.backgroundColor = 'transparent', 500);
            }
        });
    });

    document.querySelectorAll('input').forEach(inp => {
        inp.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                inp.parentElement.querySelector('.btn-search').click();
            }
        });
    });

    function performArchiveSearch(type, query) {
        resultsArea.classList.remove('hidden');
        resultsContent.innerHTML = `
            <p><strong>SEARCHING ARCHIVES...</strong></p>
            <div class="loading-bar" style="width: 100%; height: 2px; background: #ddd; margin: 10px 0;">
                <div style="width: 30%; height: 100%; background: #8b0000; animation: loading 1s infinite;"></div>
            </div>
            <style>@keyframes loading { 0% { transform: translateX(-100%); } 100% { transform: translateX(300%); } }</style>
        `;

        setTimeout(() => {
            const results = searchXML(type, query);
            displayResults(results, searchPanelsName(type));
            resultsArea.scrollIntoView({ behavior: 'smooth' });
        }, 500);
    }

    // Helper to get friendly name for results
    function searchPanelsName(type) {
        const names = {
            'all': '전체 검색',
            'author': '작성자 검색',
            'title': '제목 검색',
            'background': '배경 검색',
            'fact': '사실 검색'
        };
        return names[type] || '검색';
    }

    function searchXML(type, query) {
        if (!xmlDoc) return [];
        const items = xmlDoc.getElementsByTagName("editorial");
        const matches = [];
        const lowerQuery = query.toLowerCase();

        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            let isMatch = false;

            // Extract Fields (XSD compliant structure)
            const author = getTagValue(item, "author");         // correlates to user's 'newsauthor'
            const title = getTagValue(item, "title");           // correlates to user's 'newstitle'

            const structure = item.getElementsByTagName("structure")[0];
            const background = getTagValue(structure, "background");
            const evidence = getTagValue(structure, "evidence");
            const argument = getTagValue(structure, "argument");
            const fact = getTagValue(structure, "fact");
            const date = getTagValue(item, "date");

            // --- STRICT MATCHING LOGIC ---
            if (type === 'all') {
                // Check ALL fields
                const fullText = `${author} ${title} ${date} ${background} ${evidence} ${argument} ${fact}`;
                if (fullText.toLowerCase().includes(lowerQuery)) isMatch = true;
            }
            else if (type === 'author') {
                // Check ONLY author
                if (author.toLowerCase().includes(lowerQuery)) isMatch = true;
            }
            else if (type === 'title') {
                // Check ONLY title
                if (title.toLowerCase().includes(lowerQuery)) isMatch = true;
            }
            else if (type === 'background') {
                // Check ONLY background
                if (background.toLowerCase().includes(lowerQuery)) isMatch = true;
            }
            else if (type === 'fact') {
                // Check ONLY fact
                if (fact.toLowerCase().includes(lowerQuery)) isMatch = true;
            }

            if (isMatch) {
                matches.push({
                    author, title, date, background, evidence, argument, fact
                });
            }
        }
        return matches;
    }

    function getTagValue(parent, tagName) {
        if (!parent) return "";
        const node = parent.getElementsByTagName(tagName)[0];
        return node ? node.textContent : "";
    }

    function displayResults(results, categoryName) {
        if (results.length === 0) {
            resultsContent.innerHTML = `
                <h4>[ 검색 결과 없음 - ${categoryName} ]</h4>
                <p>조건에 맞는 문서를 찾을 수 없습니다.</p>
            `;
            return;
        }

        let html = `<h4>[ ${categoryName} 결과: ${results.length}건 ]</h4>`;

        results.forEach((r, index) => {
            html += `
                <div class="result-item">
                    <div class="result-header">
                         <h3 class="result-title">#${index + 1}. ${r.title}</h3>
                         <span class="result-date">${r.date}</span>
                    </div>
                    <div class="result-meta">
                        <span><strong>작성자:</strong> ${r.author}</span>
                    </div>
                    <div class="result-body">
                        <p class="section-row"><span class="label-badge">배경</span> ${r.background}</p>
                        
                        <div class="facts-list">
                            <span class="label-badge">주요 내용</span>
                            <ul>
                                ${r.fact ? `<li><strong>(Fact)</strong> ${r.fact}</li>` : ''}
                                ${r.evidence ? `<li><strong>(Evidence)</strong> ${r.evidence}</li>` : ''}
                            </ul>
                        </div>
                        
                        <p class="opinion-box">
                            <span class="label-badge red">주장</span> ${r.argument}
                        </p>
                    </div>
                </div>
                <hr class="result-divider">
            `;
        });

        resultsContent.innerHTML = html;
    }
});
