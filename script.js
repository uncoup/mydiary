// 폰트 크기 조절 기능
class FontSizeController {
    constructor() {
        this.increaseFontBtn = document.getElementById('increaseFontBtn');
        this.decreaseFontBtn = document.getElementById('decreaseFontBtn');
        this.resetFontBtn = document.getElementById('resetFontBtn');
        this.body = document.body;
        this.currentFontSize = 16; // 기본 폰트 크기 (픽셀)
        this.minFontSize = 12;
        this.maxFontSize = 24;
        this.fontStep = 2;
        
        this.init();
    }
    
    init() {
        // 저장된 폰트 크기 불러오기
        this.loadFontSize();
        
        // 버튼 이벤트 리스너 추가
        this.increaseFontBtn.addEventListener('click', () => {
            this.increaseFontSize();
        });
        
        this.decreaseFontBtn.addEventListener('click', () => {
            this.decreaseFontSize();
        });
        
        this.resetFontBtn.addEventListener('click', () => {
            this.resetFontSize();
        });
        
        // 키보드 접근성 지원
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === '+') {
                e.preventDefault();
                this.increaseFontSize();
            } else if (e.ctrlKey && e.key === '-') {
                e.preventDefault();
                this.decreaseFontSize();
            } else if (e.ctrlKey && e.key === '0') {
                e.preventDefault();
                this.resetFontSize();
            }
        });
    }
    
    increaseFontSize() {
        if (this.currentFontSize < this.maxFontSize) {
            this.currentFontSize += this.fontStep;
            this.applyFontSize();
            this.saveFontSize();
            this.showFontSizeMessage(`📈 글자 크기: ${this.currentFontSize}px`);
            this.animateButton(this.increaseFontBtn);
        }
    }
    
    decreaseFontSize() {
        if (this.currentFontSize > this.minFontSize) {
            this.currentFontSize -= this.fontStep;
            this.applyFontSize();
            this.saveFontSize();
            this.showFontSizeMessage(`📉 글자 크기: ${this.currentFontSize}px`);
            this.animateButton(this.decreaseFontBtn);
        }
    }
    
    resetFontSize() {
        this.currentFontSize = 16;
        this.applyFontSize();
        this.saveFontSize();
        this.showFontSizeMessage(`🔄 글자 크기 초기화: ${this.currentFontSize}px`);
        this.animateButton(this.resetFontBtn);
    }
    
    applyFontSize() {
        // 기본 폰트 크기 적용
        this.body.style.fontSize = `${this.currentFontSize}px`;
        
        // 버튼 활성화/비활성화 상태 업데이트
        this.updateButtonStates();
    }
    
    updateButtonStates() {
        // 최대 크기일 때 증가 버튼 비활성화
        if (this.currentFontSize >= this.maxFontSize) {
            this.increaseFontBtn.style.opacity = '0.5';
            this.increaseFontBtn.style.cursor = 'not-allowed';
        } else {
            this.increaseFontBtn.style.opacity = '1';
            this.increaseFontBtn.style.cursor = 'pointer';
        }
        
        // 최소 크기일 때 감소 버튼 비활성화
        if (this.currentFontSize <= this.minFontSize) {
            this.decreaseFontBtn.style.opacity = '0.5';
            this.decreaseFontBtn.style.cursor = 'not-allowed';
        } else {
            this.decreaseFontBtn.style.opacity = '1';
            this.decreaseFontBtn.style.cursor = 'pointer';
        }
    }
    
    animateButton(button) {
        button.style.transform = 'scale(0.9)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
    }
    
    saveFontSize() {
        try {
            localStorage.setItem('fontSize', this.currentFontSize.toString());
        } catch (error) {
            console.warn('폰트 크기 설정을 저장할 수 없습니다:', error);
        }
    }
    
    loadFontSize() {
        try {
            const savedFontSize = localStorage.getItem('fontSize');
            if (savedFontSize !== null) {
                this.currentFontSize = parseInt(savedFontSize, 10);
                if (this.currentFontSize < this.minFontSize || this.currentFontSize > this.maxFontSize) {
                    this.currentFontSize = 16; // 기본값으로 복원
                }
                this.applyFontSize();
            }
        } catch (error) {
            console.warn('저장된 폰트 크기 설정을 불러올 수 없습니다:', error);
        }
    }
    
    showFontSizeMessage(message) {
        const messageEl = document.createElement('div');
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: #3498db;
            color: white;
            padding: 0.75rem 1rem;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1001;
            font-weight: bold;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            font-size: 14px;
        `;
        
        document.body.appendChild(messageEl);
        
        setTimeout(() => {
            messageEl.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            messageEl.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(messageEl)) {
                    document.body.removeChild(messageEl);
                }
            }, 300);
        }, 2000);
    }
}

// 다크모드 토글 기능
class DarkModeToggle {
    constructor() {
        this.darkModeBtn = document.getElementById('darkModeToggle');
        this.body = document.body;
        this.isDarkMode = false;
        
        this.init();
    }
    
    init() {
        // 저장된 테마 설정 불러오기
        this.loadTheme();
        
        // 버튼 클릭 이벤트 리스너 추가
        this.darkModeBtn.addEventListener('click', () => {
            this.toggleDarkMode();
        });
        
        // 키보드 접근성 지원 (Ctrl + D로 다크모드 토글)
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'd') {
                e.preventDefault();
                this.toggleDarkMode();
            }
        });
    }
    
    toggleDarkMode() {
        this.isDarkMode = !this.isDarkMode;
        
        if (this.isDarkMode) {
            this.enableDarkMode();
        } else {
            this.disableDarkMode();
        }
        
        // 설정 저장
        this.saveTheme();
        
        // 버튼 애니메이션
        this.animateButton();
    }
    
    enableDarkMode() {
        this.body.classList.add('dark-mode');
        this.darkModeBtn.setAttribute('aria-label', '라이트모드로 전환');
        
        // 부드러운 전환 효과
        this.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        
        console.log('🌙 다크모드가 활성화되었습니다.');
    }
    
    disableDarkMode() {
        this.body.classList.remove('dark-mode');
        this.darkModeBtn.setAttribute('aria-label', '다크모드로 전환');
        
        // 부드러운 전환 효과
        this.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        
        console.log('☀️ 라이트모드가 활성화되었습니다.');
    }
    
    animateButton() {
        // 버튼 클릭 애니메이션
        this.darkModeBtn.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            this.darkModeBtn.style.transform = 'scale(1)';
        }, 150);
    }
    
    saveTheme() {
        // localStorage에 테마 설정 저장
        try {
            localStorage.setItem('darkMode', this.isDarkMode.toString());
        } catch (error) {
            console.warn('테마 설정을 저장할 수 없습니다:', error);
        }
    }
    
    loadTheme() {
        try {
            // localStorage에서 테마 설정 불러오기
            const savedTheme = localStorage.getItem('darkMode');
            
            if (savedTheme !== null) {
                this.isDarkMode = savedTheme === 'true';
                
                if (this.isDarkMode) {
                    this.enableDarkMode();
                } else {
                    this.disableDarkMode();
                }
            } else {
                // 시스템 다크모드 설정 확인
                if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                    this.isDarkMode = true;
                    this.enableDarkMode();
                }
            }
        } catch (error) {
            console.warn('저장된 테마 설정을 불러올 수 없습니다:', error);
        }
    }
    
    // 시스템 테마 변경 감지
    watchSystemTheme() {
        if (window.matchMedia) {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            
            mediaQuery.addEventListener('change', (e) => {
                // 사용자가 수동으로 설정하지 않은 경우에만 시스템 테마 따라가기
                const hasManualSetting = localStorage.getItem('darkMode') !== null;
                
                if (!hasManualSetting) {
                    this.isDarkMode = e.matches;
                    
                    if (this.isDarkMode) {
                        this.enableDarkMode();
                    } else {
                        this.disableDarkMode();
                    }
                }
            });
        }
    }
}

// 일기 저장 및 관리 클래스
class DiaryManager {
    constructor() {
        this.storageKey = 'codingDiaries';
        this.currentEditId = null;
        this.init();
    }
    
    init() {
        this.form = document.getElementById('diary-form');
        this.dateInput = document.getElementById('date');
        
        // 오늘 날짜를 기본값으로 설정
        this.setTodayDate();
        
        // 이벤트 리스너 등록
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
        
        // 글자 수 카운터 추가
        this.addCharacterCounter();
        
        // 검색 및 필터 이벤트
        this.setupSearchAndFilter();
        
        // 초기 데이터 로드
        this.loadDiaries();
        this.updateStats();
    }
    
    setTodayDate() {
        const today = new Date();
        const formattedDate = today.toISOString().split('T')[0];
        this.dateInput.value = formattedDate;
    }
    
    handleSubmit() {
        const formData = new FormData(this.form);
        const diaryEntry = {
            id: this.currentEditId || Date.now().toString(),
            date: formData.get('date'),
            title: formData.get('title'),
            content: formData.get('content'),
            mood: formData.get('mood'),
            timestamp: new Date().toISOString(),
            lastModified: new Date().toISOString()
        };
        
        if (this.currentEditId) {
            this.updateDiary(diaryEntry);
            this.showSuccessMessage('✅ 일기가 성공적으로 수정되었습니다!');
        } else {
            this.saveDiary(diaryEntry);
            this.showSuccessMessage('✅ 일기가 성공적으로 저장되었습니다!');
        }
        
        // 폼 초기화 및 홈으로 이동
        this.form.reset();
        this.setTodayDate();
        this.currentEditId = null;
        
        // 데이터 새로고침
        this.loadDiaries();
        this.updateStats();
        
        // 홈 페이지로 이동
        showPage('home');
    }
    
    saveDiary(diary) {
        const diaries = this.getDiaries();
        diaries.unshift(diary); // 최신 일기를 맨 앞에 추가
        localStorage.setItem(this.storageKey, JSON.stringify(diaries));
    }
    
    updateDiary(updatedDiary) {
        const diaries = this.getDiaries();
        const index = diaries.findIndex(diary => diary.id === updatedDiary.id);
        if (index !== -1) {
            diaries[index] = updatedDiary;
            localStorage.setItem(this.storageKey, JSON.stringify(diaries));
        }
    }
    
    deleteDiary(id) {
        const diaries = this.getDiaries();
        const filteredDiaries = diaries.filter(diary => diary.id !== id);
        localStorage.setItem(this.storageKey, JSON.stringify(filteredDiaries));
        this.loadDiaries();
        this.updateStats();
    }
    
    getDiaries() {
        try {
            const diaries = localStorage.getItem(this.storageKey);
            return diaries ? JSON.parse(diaries) : [];
        } catch (error) {
            console.warn('일기 데이터를 불러오는데 실패했습니다:', error);
            return [];
        }
    }
    
    loadDiaries(searchTerm = '', moodFilter = '') {
        const diaries = this.getDiaries();
        const diaryList = document.getElementById('diary-list');
        
        // 필터링
        let filteredDiaries = diaries;
        
        if (searchTerm) {
            filteredDiaries = filteredDiaries.filter(diary => 
                diary.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                diary.content.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        
        if (moodFilter) {
            filteredDiaries = filteredDiaries.filter(diary => diary.mood === moodFilter);
        }
        
        // 날짜순 정렬 (최신순)
        filteredDiaries.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        if (filteredDiaries.length === 0) {
            diaryList.innerHTML = `
                <div class="empty-list">
                    <h3>📝 아직 작성된 일기가 없습니다</h3>
                    <p>첫 번째 코딩 일기를 작성해보세요!</p>
                    <button class="btn-primary" onclick="showPage('write')">일기 쓰러 가기</button>
                </div>
            `;
        } else {
            diaryList.innerHTML = filteredDiaries.map(diary => `
                <div class="diary-item" onclick="openDiaryModal('${diary.id}')">
                    <div class="diary-item-title">${diary.title}</div>
                    <div class="diary-item-meta">
                        <span>📅 ${this.formatDate(diary.date)}</span>
                        <span>${this.getMoodEmoji(diary.mood)}</span>
                    </div>
                    <div class="diary-item-preview">${this.truncateText(diary.content, 100)}</div>
                </div>
            `).join('');
        }
    }
    
    setupSearchAndFilter() {
        const searchInput = document.getElementById('search-input');
        const moodFilter = document.getElementById('mood-filter');
        
        searchInput.addEventListener('input', () => {
            this.loadDiaries(searchInput.value, moodFilter.value);
        });
        
        moodFilter.addEventListener('change', () => {
            this.loadDiaries(searchInput.value, moodFilter.value);
        });
    }
    
    updateStats() {
        const diaries = this.getDiaries();
        const totalDiaries = diaries.length;
        const recentMood = diaries.length > 0 ? this.getMoodEmoji(diaries[0].mood) : '😊';
        const streakDays = this.calculateStreak(diaries);
        
        document.getElementById('total-diaries').textContent = totalDiaries;
        document.getElementById('recent-mood').textContent = recentMood;
        document.getElementById('streak-days').textContent = streakDays;
    }
    
    calculateStreak(diaries) {
        if (diaries.length === 0) return 0;
        
        // 날짜순으로 정렬
        const sortedDiaries = [...diaries].sort((a, b) => new Date(b.date) - new Date(a.date));
        
        let streak = 0;
        let currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0);
        
        for (const diary of sortedDiaries) {
            const diaryDate = new Date(diary.date);
            diaryDate.setHours(0, 0, 0, 0);
            
            const diffDays = Math.floor((currentDate - diaryDate) / (1000 * 60 * 60 * 24));
            
            if (diffDays === streak) {
                streak++;
                currentDate = new Date(diaryDate);
                currentDate.setDate(currentDate.getDate() - 1);
            } else if (diffDays === streak + 1 && streak === 0) {
                // 어제 작성한 경우
                streak++;
                currentDate = new Date(diaryDate);
                currentDate.setDate(currentDate.getDate() - 1);
            } else {
                break;
            }
        }
        
        return streak;
    }
    
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'short'
        });
    }
    
    getMoodEmoji(mood) {
        const moodMap = {
            'excellent': '😄',
            'good': '😊',
            'normal': '😐',
            'bad': '😔',
            'terrible': '😫'
        };
        return moodMap[mood] || '😊';
    }
    
    getMoodText(mood) {
        const moodMap = {
            'excellent': '😄 최고!',
            'good': '😊 좋음',
            'normal': '😐 보통',
            'bad': '😔 아쉬움',
            'terrible': '😫 힘듦'
        };
        return moodMap[mood] || '😊 좋음';
    }
    
    truncateText(text, maxLength) {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    }
    
    editDiary(id) {
        const diaries = this.getDiaries();
        const diary = diaries.find(d => d.id === id);
        
        if (diary) {
            // 폼에 데이터 채우기
            document.getElementById('date').value = diary.date;
            document.getElementById('title').value = diary.title;
            document.getElementById('content').value = diary.content;
            document.getElementById('mood').value = diary.mood;
            
            // 편집 모드 설정
            this.currentEditId = id;
            
            // 일기 쓰기 페이지로 이동
            showPage('write');
            
            // 모달 닫기
            closeDiaryModal();
        }
    }
    
    showSuccessMessage(message) {
        const messageEl = document.createElement('div');
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #27ae60;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1001;
            font-weight: bold;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(messageEl);
        
        setTimeout(() => {
            messageEl.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            messageEl.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(messageEl)) {
                    document.body.removeChild(messageEl);
                }
            }, 300);
        }, 3000);
    }
    
    addCharacterCounter() {
        const contentTextarea = document.getElementById('content');
        const counter = document.createElement('div');
        counter.className = 'character-counter';
        counter.style.cssText = `
            text-align: right;
            font-size: 0.9rem;
            color: #666;
            margin-top: 0.5rem;
        `;
        
        contentTextarea.parentNode.appendChild(counter);
        
        const updateCounter = () => {
            const length = contentTextarea.value.length;
            counter.textContent = `${length}자`;
            
            if (document.body.classList.contains('dark-mode')) {
                counter.style.color = '#b0b0b0';
            } else {
                counter.style.color = '#666';
            }
        };
        
        contentTextarea.addEventListener('input', updateCounter);
        updateCounter();
    }
}

// 페이지 네비게이션 함수
function showPage(pageId) {
    // 모든 페이지 숨기기
    document.querySelectorAll('.page-content').forEach(page => {
        page.classList.remove('active');
    });
    
    // 선택된 페이지 보이기
    document.getElementById(pageId + '-page').classList.add('active');
    
    // 내비게이션 메뉴 업데이트
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.querySelector(`[data-page="${pageId}"]`).classList.add('active');
}

// 일기 상세보기 모달 함수
function openDiaryModal(diaryId) {
    const diaries = diaryManager.getDiaries();
    const diary = diaries.find(d => d.id === diaryId);
    
    if (diary) {
        document.getElementById('modal-title').textContent = diary.title;
        document.getElementById('modal-date').textContent = diaryManager.formatDate(diary.date);
        document.getElementById('modal-mood').textContent = diaryManager.getMoodText(diary.mood);
        document.getElementById('modal-content').textContent = diary.content;
        
        // 수정/삭제 버튼 이벤트 설정
        document.getElementById('edit-diary-btn').onclick = () => diaryManager.editDiary(diaryId);
        document.getElementById('delete-diary-btn').onclick = () => {
            if (confirm('정말로 이 일기를 삭제하시겠습니까?')) {
                diaryManager.deleteDiary(diaryId);
                closeDiaryModal();
            }
        };
        
        document.getElementById('diary-modal').style.display = 'block';
    }
}

function closeDiaryModal() {
    document.getElementById('diary-modal').style.display = 'none';
}

// 모달 외부 클릭시 닫기
window.onclick = function(event) {
    const modal = document.getElementById('diary-modal');
    if (event.target === modal) {
        closeDiaryModal();
    }
}

// 전역 변수
let diaryManager;
let fontSizeController;

// 페이지 로드 완료 후 초기화
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 민호의 코딩 일기가 시작되었습니다!');
    
    // 폰트 크기 조절 기능 초기화
    fontSizeController = new FontSizeController();
    
    // 다크모드 토글 기능 초기화
    const darkModeToggle = new DarkModeToggle();
    darkModeToggle.watchSystemTheme();
    
    // 일기 관리자 초기화
    diaryManager = new DiaryManager();
    
    // 내비게이션 메뉴 이벤트 리스너
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = btn.getAttribute('data-page');
            showPage(pageId);
        });
    });
    
    console.log('✨ 모든 기능이 준비되었습니다!');
});
