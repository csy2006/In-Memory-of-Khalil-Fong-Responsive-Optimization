const albums = [
    {
        id: 1,
        number: "01",
        title: "梦想家",
        date: "2024-10-18",
        images: [
            "./Khalil_Fong/1.JPEG",
            "./Khalil_Fong/2.JPEG",
            "./Khalil_Fong/3.JPEG",
            "./Khalil_Fong/4.JPEG",
            "./Khalil_Fong/5.JPEG",
            "./Khalil_Fong/6.JPEG"
        ],
        songs: [
            "XZMHXDXH",
            "江湖中人",
            "GF",
            "Tango",
            "才二十三",
            "谁知爱是什么",
            "我不是农人",
            "那沙漠里的水",
            "回留",
            "没啥好说"
        ],
        previewImage: "./Khalil_Fong/1.JPEG"
    },
    {
        id: 2,
        number: "02",
        title: "JTW 西游记",
        date: "2016-09-28",
        images: [
            "./Khalil_Fong/7.JPEG",
            "./Khalil_Fong/8.JPEG",
            "./Khalil_Fong/9.JPEG",
            "./Khalil_Fong/10.JPEG"
        ],
        songs: [
            { section: "BLACK", tracks: [
                "悟空", "Flow", "听", "味道", "RingFinger", "NMW", "笑开", "梦蝴蝶", 
                "Love You so Much", "醉", "悟空2003demo(bonus track)"
            ]},
            { section: "GOLD", tracks: [
                "All Night", "Right Girl", "Run From Your Love", "烦", "Once", "无所谓", 
                "黑夜", "很不低调", "放不过自己", "As I Do"
            ]}
        ],
        previewImage: "./Khalil_Fong/7.JPEG"
    },
    {
        id: 3,
        number: "03",
        title: "危险世界",
        date: "2014-04-11",
        images: [
            "./Khalil_Fong/11.JPEG"
        ],
        songs: [
            { section: "", tracks: [
                "Welcome", "危险世界", "Peace (Feat. Tia Ray 袁娅维)", "小方", "黑白灰", 
                "桃花运", "特别的人", "Weather Report",  
            ]},
            { section: "", tracks: [
                "天气先生", "枫叶做的风铃", "Boarding", "巴黎", "爱不来 (feat. Miss Ko葛仲珊)", "僵尸", "Lights Up"
            ]}
        ],
        previewImage: "./Khalil_Fong/11.JPEG"
    },
    {
        id: 4,
        number: "04",
        title: "回到未来",
        date: "2012-12-12",
        images: [
            "./Khalil_Fong/12.JPEG"
        ],
        songs: [
            { section: "", tracks: [
                "Can You Feel The Music", "I Want You Back", "你就是", "千纸鹤", "关于爱的定义", 
                "麦恩莉", 
            ]},
            { section: "", tracks: [
                "孤独孩儿", "Romeo", "妈妈说", "爱立刻", "BB88"
            ]}
        ],
        previewImage: "./Khalil_Fong/12.JPEG"
    },
    {
        id: 5,
        number: "05",
        title: "15",
        date: "2011-04-21",
        images: [
            "./Khalil_Fong/13.JPEG"
        ],
        songs: [
            { section: "", tracks: [
                "Gotta Make A Change", "昙花", "张永成 - [feat. Ghost Style]", "因为你", "情胜策略", 
                "无菇朋友", 
            ]},
            { section: "", tracks: [
                "自以为（feat. 徐佳莹）", "二人游", "Over", "Take Me", "好不容易", "Over Reprise"
            ]}
        ],
        previewImage: "./Khalil_Fong/13.JPEG"
    },
    {
        id: 6,
        number: "06",
        title: "TIMELESS 可啦思刻",
        date: "2009-08-11",
        images: [
            "./Khalil_Fong/14.JPEG"
        ],
        songs: [
            { section: "", tracks: [
                "You are the sunshine of my life", "Nothing's gonna change my love for you", 
                "Bad", "狂潮", "La Bamba", "红豆", "Georgia on my mind", "记得", 
                "Wonderful tonight", "Moon river", "月亮代表我的心"
            ]}
        ],
        previewImage: "./Khalil_Fong/14.JPEG"
    },
    {
        id: 7,
        number: "07",
        title: "橙月",
        date: "2008-12-19",
        images: [
            "./Khalil_Fong/15.JPEG"
        ],
        songs: [
            { section: "", tracks: [
                "Singalongsong", "小小虫", "1234567", "黑白", "如果爱", "黑洞里", 
                "三人游", 
            ]},
            { section: "", tracks: [
                "每个人都会", "一百种表情", "爱我吧", "为你写的歌", "Orange Moon - Hidden Track"
            ]}
        ],
        previewImage: "./Khalil_Fong/15.JPEG"
    },
    {
        id: 8,
        number: "08",
        title: "未来",
        date: "2007-12-28",
        images: [
            "./Khalil_Fong/16.JPEG"
        ],
        songs: [
            { section: "", tracks: [
                "Love Song", "够不够", "暖", "爱在", "公园", "简单最浪漫", 
            ]},
            { section: "", tracks: [
                "十九八七", "未来", "忘了美丽", "sorry", "爱爱爱（Acoustic Version）"

            ]}
        ],
        previewImage: "./Khalil_Fong/16.JPEG"
    },
    {
        id: 9,
        number: "09",
        title: "爱爱爱",
        date: "2006-12-29",
        images: [
            "./Khalil_Fong/17.JPEG"
        ],
        songs: [
            { section: "", tracks: [
                "爱爱爱", "苏丽珍", "歌手与模特儿", "唉！", "四人游", "手拖手", 
                "偷笑", 
            ]},
            { section: "", tracks: [
                "Goodbye Melody Rose", "诗人的情人", "拖男带女", "Love Outrolude - Instrumental", "If You Leave Me Now", "春风吹之吹吹风 mix"
            ]}
        ],
        previewImage: "./Khalil_Fong/17.JPEG"
    },
    {
        id: 10,
        number: "10",
        title: "SOLBOY",
        date: "2005-11-16",
        images: [
            "./Khalil_Fong/18.JPEG"
        ],
        songs: [
            { section: "", tracks: [
                "Prologue", "妹妹", "春风吹", "每天每天", "女人", "叫我怎么说", 
                "哪怕", 
            ]},
            { section: "", tracks: [
                "南音", "我们能不能", "跳", "总结", "赶场", "等着你回来", "认识你"
            ]}
        ],
        previewImage: "./Khalil_Fong/18.JPEG"
    }
];

let currentProjectIndex = 0;
let projects = [];
let isAnimating = false;

//DOM
const galleryContainer = document.querySelector('.gallery-container');
const projectNamesContainer = document.querySelector('.project-names');
const songListContainer = document.querySelector('.song-list-container');
const previewImage = document.getElementById('preview-image');
const progressBar = document.querySelector('.progress-bar');
const indicator = document.querySelector('.indicator');
const mobileMask = document.querySelector('.mobile-mask');

function initPage() {
    // 专辑容器
    generateProjects();
    // 专辑名称列表
    generateProjectNames();
    // 歌曲列表
    generateSongLists();
    //
    setTimeout(() => {
        // 初始化
        initEventListeners();
        initScrollListener();
        initNumberAnimation();
        updateActiveProject(0);
    }, 100);
}
//
function initNumberAnimation() {
    projects.forEach((project, index) => {
        const digits = project.querySelectorAll('.digit-wrapper span');
        digits.forEach(digits => {
            digits.style.opacity = '0';
            digits.style.transform = 'translate(20px)';

            //初始显示第一个
            if(index == 0){
                setTimeout(() => {
                    digits.style.opacity = '1';
                    digits.style.transform = 'translateY(0)';
                    digits.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                }, 300);
            }
        });
    });
}
//
function generateProjects() {
    albums.forEach((album, index) => {
        const project = document.createElement('div');
        project.className = 'project';
        project.dataset.index = index;

        //
        const imageCount = album.images.length;
        const projectHeight = Math.max(200, imageCount * 300);
        project.style.height = `${projectHeight}px`;

        //
        project.innerHTML = `
            <div class="index">
                <div class="mask">
                    <h1>
                        <div class="digit-wrapper">
                            <span class="first">${album.number.charAt(0)}</span>
                            <span class="second">${album.number.charAt(1)}</span>
                        </div>
                    </h1>
                </div>
            </div>
            <div class="images">
                ${album.images.map(img => `
                    <div class="img">
                        <img src="${img}" alt="${album.title} 图片" loading="lazy">
                    </div>
                `).join('')}
            </div>
        `;

        galleryContainer.appendChild(project);
        projects.push(project);
    });
}
// 平滑滚动
function smoothScrollToProject(index){
    if(index < 0 || index >= projects.length)    return;

    //
    const project = projects[index];
    const projectTop = project.offsetTop;
    const windowHeight = window.innerHeight;
    const projectHeight = project.offsetHeight;

    //计算滚动位置
    const scrollTo = projectTop + projectHeight / 2 - windowHeight / 2;

    window.scrollTo({
        top:scrollTo,
        behavior: 'smooth'
    });
    updateActiveProject(index);
}
// 专辑名称列表函数
function generateProjectNames() {
    albums.forEach((album, index) => {
        const nameElement = document.createElement('div');
        nameElement.className = 'name';
        nameElement.dataset.index = index;
        nameElement.innerHTML = `<p><span>${album.date}</span>${album.title}</p>`;

        if(index === 0){
            nameElement.classList.add('active');
        }

        projectNamesContainer.appendChild(nameElement);
    });
}
// 歌曲列表函数
function generateSongLists() {
    albums.forEach((album, index) => {
        const songList = document.createElement('div');
        songList.className = 'song-list';
        songList.dataset.project = index;

        if(index == 0){
            songList.classList.add('active');
        }
        if(Array.isArray(album.songs[0]) || (album.songs[0] && album.songs[0].section !== undefined)){
            //分段
            let songsHTML = '';
            album.songs.forEach(songGroup => {
                songsHTML += `
                    <div class="song-section">
                        ${songGroup.section ? `<h3>${songGroup.section}</h3>` : ''}
                        <ul>
                            ${songGroup.tracks.map(track => `<li>${track}</li>`).join('')}
                        </ul>
                    </div>
                `;
            });
            songList.innerHTML = songsHTML;
        }
        else{
            //单曲
            songList.innerHTML = `
                <div class="song-section">
                    <ul>
                        ${album.songs.map(song => `<li>${song}</li>`).join('')}
                    </ul>
                </div>
            `;
        }
        songListContainer.appendChild(songList);
    });
}
// 更新数字，图片，专辑，歌名
function updateActiveProject(index){
    if(isAnimating || index === currentProjectIndex)    return;

    isAnimating = true;
    const previousIndex = currentProjectIndex;
    currentProjectIndex = index;
    //高亮显示当前专辑
    document.querySelectorAll('.project-names .name').forEach((nameEl, i) => {
        if(i === index){
            nameEl.classList.add('active');
        }
        else{
            nameEl.classList.remove('active');
        }
    });
    //更新对应专辑的歌曲
    document.querySelectorAll('.song-list').forEach((songList, i) => {
        if(i === index){
            songList.classList.add('active');
        }
        else{
            songList.classList.remove('active');
        }
    });
    //更新右下角图片当前专辑的图片
    setTimeout(() => {
        previewImage.src = albums[index].previewImage;
        previewImage.alt = `${albums[index].title}预览`;
        previewImage.style.opacity = '1';
    }, 300);
    //更新指示器位置
    const activeName = document.querySelector(`.project-names .name[data-index="${index}"]`);
    if(activeName){
        const nameTop = activeName.offsetTop;
        indicator.style.top = `${nameTop}px`;
        //动效
        indicator.style.transition = 'top 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
    }
    //更新数字
    updateProjectNumbers(previousIndex, index);
    //重初始化
    setTimeout(() => {
        isAnimating = false;
        indicator.style.transition = 'transform 0.3s ease';
    }, 600);
}
// 更新数字
function updateProjectNumbers(previousIndex, newIndex) {
    const prevProject = projects[previousIndex];
    const newProject = projects[newIndex];
    //当前数字
    if(prevProject){
        const prevDigits = prevProject.querySelectorAll('.digit-wrapper span');
        prevDigits.forEach(digit => {
            //数字向上移动效果变化
            digit.style.transform = 'translateY(-100%)';
            digit.style.opacity = '0.3';
            digit.style.transition = 'transform 0.5s ease, opacity 0.5s ease';
        });
    }
    //下一个数字
    if(newProject){
        const newDigits = newProject.querySelectorAll('.digit-wrapper span');
        newDigits.forEach(digit =>{
            //数字上移效果变化
            digit.style.transform = 'translateY(0)';
            digit.style.opacity = '1';
            digit.style.transition = 'transform 0.5s ease, opacity 0.5s ease 0.1s';
        });
    }
}
// 初始化事件监听
function initEventListeners() {
    //点击对应专辑
    document.querySelectorAll('.project-names .name').forEach(nameEl => {
        nameEl.addEventListener('click', function(){
            const index = parseInt(this.dataset.index);
            smoothScrollToProject(index);
        });
    });
    //点击歌曲列表
    mobileMask.addEventListener('click', function(){
        this.style.display = 'none';
    });
    //
    window.addEventListener('resize', updateLayout);
}
// 点击滚动到指定专辑
function scrollToProject(index){
    if(index < 0 || index >= projects.length)    return;

    const project = projects[index];
    const projectTop = project.offsetTop;
    const headerHeight = 0;

    window.scrollTo({
        top: projectTop - headerHeight,
        behavior: 'smooth'
    });
    updateActiveProject(index);
}
//初始化滚动
function initScrollListener() {
    let scrollTimeout;

    const throttledHandleScroll = throttle(function(){
        handleScroll();
        updateProgressBar();
    }, 100);

    window.addEventListener('scroll', throttledHandleScroll, {passive: true});
}
function throttle(func, limit){
    let inThrottle;
    return function(){
        const args = arguments;
        const context = this;
        if(!inThrottle){
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}
//图片的滚动
function initImageScrollListener(){
    projects.forEach((project, index) => {
        const imagesSection = project.querySelector('.images');
        if(imagesSection){
            imagesSection.addEventListener('scroll', function(){
                handleImageScroll(index, this);
            }, {passive: true});
        }
    });
}
//
function handleImageScroll(projectIndex, imagesSection){
    if(projectIndex !== currentProjectIndex)    return;

    const scrollTop = imagesSection.scrollTop;
    const scrollHeight = imagesSection.scrollHeight;
    const clientHeight = imagesSection.clientHeight;

    //计算滚动位置
    const scrollPercent = scrollTop / (scrollHeight - clientHeight);
}
//处理滚动
function handleScroll(){
    const scrollPosition = window.scrollY;
    const windowHeight = window.innerHeight;
    const viewportCenter = scrollPosition + windowHeight;

    let currentIndex = -1;
    let minDistance = Infinity;

    projects.forEach((project, index) => {
        const projectRect = project.getBoundingClientRect();
        const projectTop = projectRect.top + scrollPosition;
        const projectHeight = projectRect.height;
        const projectCenter = projectTop + projectHeight / 2;

        //判断是否在可视区域
        const distance = Math.abs(projectCenter - viewportCenter);
        //
        if(projectRect.top < windowHeight && projectRect.bottom > 0){
            if(distance < minDistance){
                minDistance = distance;
                currentIndex = index;
            }
        }
    });
    if(currentIndex !== -1 && minDistance < windowHeight * 0.8 && currentIndex !== currentProjectIndex){
        updateActiveProject(currentIndex);
    }
}
//更新进度条
function updateProgressBar(){
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = scrollTop / docHeight;

    progressBar.style.transform = `scaleY(${scrollPercent})`;
}
//更新布局
function updateLayout(){
    //更新项目高度
    const activeName = document.querySelector('.project-names .name.active');
    if(activeName){
        const nameTop = activeName.offsetTop;
        indicator.style.top = `${nameTop}px`;
    }
    //
    if(window.innerWidth <= 768){
        mobileMask.style.display = 'block';
    }
    else{
        mobileMask.style.display = 'none';
    }
}
//域名提示
function checkDomainTip(){
    const dontShowAgain = localStorage.getItem('dontShowDomainTip');
    if(!dontShowAgain){
        const domainTips = document.querySelector.getElementById('domian-tips-overlay');
        domainTips.classList.remove('hidden');
    }
}
//关闭域名提示
function closeDomainTips(){
    const domainTips = document.getElementById('domain-tips-overlay');
    const dontShowAgain = document.getElementById('dont-show-again').checked;

    if(dontShowAgain){
        localStorage.setItem('dontShowDomainTip', 'true');
    }
    domainTips.classList.add('hidden');
}
//
function copyDomain() {
    const domainUrl = document.querySelector('.domain-url').textContent;
    navigator.clipboard.writeText(domainUrl)
        .then(() => {
            const copyBtn = document.querySelector('.copy-btn');
            const originalText = copyBtn.textContent;
            copyBtn.textContent = '已复制';
            
            setTimeout(() => {
                copyBtn.textContent = originalText;
            }, 2000);
        })
        .catch(err => {
            console.error('复制失败: ', err);
        });
}
document.addEventListener('DOMContentLoaded', initPage);

// 汉堡菜单
document.addEventListener('DOMContentLoaded', function(){
    const hamburger = document.querySelector('.hamburger');
    const navList = document.querySelector('.nav-list');
    if(hamburger && navList){
        hamburger.addEventListener('click', function(){
            hamburger.classList.toggle('active');
            navList.classList.toggle('active');
        });
        navList.querySelectorAll('a').forEach(function(link){
            link.addEventListener('click', function(){
                hamburger.classList.remove('active');
                navList.classList.remove('active');
            });
        });
        document.addEventListener('click', function(e){
            if(!hamburger.contains(e.target) && !navList.contains(e.target)){
                hamburger.classList.remove('active');
                navList.classList.remove('active');
            }
        });
    }
});