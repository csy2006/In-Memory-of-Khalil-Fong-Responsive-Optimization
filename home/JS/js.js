// 首页轮播图
document.addEventListener('DOMContentLoaded', function(){
    //DOM
    const structInner = document.querySelector('.course');//
    const structItems = document.querySelectorAll('.course-image');
    const prev = document.querySelector('.course-control.prev');
    const next = document.querySelector('.course-control.next');
    const indicators = document.querySelectorAll('.course-indicator');
    //定义
    let currentIndex = 0;
    let autoPlayInterval;
    const totalnum = structItems.length;
    //更新显示照片函数
    function updateStruct(){
        //初始化
        structItems.forEach(item => item.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        //当前选中诈骗初始化
        structItems[currentIndex].classList.add('active');
        indicators[currentIndex].classList.add('active');
        //
        structInner.style.transform = `translateX(-${currentIndex * 100}%)`;
    }
    //切换上下照片函数
    function prevalbum(){
        currentIndex = (currentIndex - 1 + totalnum) % totalnum;
        updateStruct();     //循环显示照片
    }
    function nextalbum(){
        currentIndex = (currentIndex + 1) % totalnum;
        updateStruct();
    }
    //自动切换函数
    function startAutoPlay(){
        autoPlayInterval = setInterval(nextalbum, 2500);
    }
    //停止播放函数
    function stopAutoPlay(){
        clearInterval(autoPlayInterval);
    }
    //点击切换
    prev.addEventListener('click', () =>{
        stopAutoPlay();
        prevalbum();
        startAutoPlay();
    });
    next.addEventListener('click', () =>{
        stopAutoPlay();
        nextalbum();
        startAutoPlay();
    });
    //
    indicators.forEach((indicator, index) =>{
        indicator.addEventListener('click', () =>{
            stopAutoPlay();
            currentIndex = index;
            updateStruct();
            startAutoPlay();
        });
    });
    //鼠标悬停时
    const cou = document.querySelector('.cou');
    if(cou){
        cou.addEventListener('mouseenter', stopAutoPlay);
        cou.addEventListener('mouseleave', startAutoPlay);
    }
    //初始化
    updateStruct();
    startAutoPlay();

    // 触摸滑动支持
    let touchStartX = 0;
    let touchEndX = 0;
    const slider = document.querySelector('.cou');
    if(slider){
        slider.addEventListener('touchstart', function(e){
            touchStartX = e.changedTouches[0].screenX;
            stopAutoPlay();
        }, {passive: true});
        slider.addEventListener('touchend', function(e){
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
            startAutoPlay();
        }, {passive: true});
    }
    function handleSwipe(){
        const threshold = 50;
        if(touchEndX < touchStartX - threshold){
            nextalbum();
        } else if(touchEndX > touchStartX + threshold){
            prevalbum();
        }
    }
});

//跳转外部链接提示
document.addEventListener('DOMContentLoaded', function() {
    const externalLinks = document.querySelectorAll('a.external-link, a[target="_blank"]');

    externalLinks.forEach(link => {
        const originalHref = link.href;
        link.addEventListener('click', function(event) {
            const isExternal = this.classList.contains('external-link') || 
                             this.getAttribute('target') === '_blank';
            if (isExternal) {
                event.preventDefault();

                const domain = new URL(originalHref).hostname;
                const confirmationMessage = 
                    '您即将离开本站\n\n' +
                    '您将访问：' + domain + '\n\n' +
                    '请确认以下事项：\n' +
                    '• 注意保护个人信息\n' +
                    '• 谨慎对待未知内容\n\n' +
                    '确定要继续访问吗？';
                if (confirm(confirmationMessage)) {
                    window.open(originalHref, '_blank');
                }
            }
        });
    });
});

// 汉堡菜单
document.addEventListener('DOMContentLoaded', function(){
    const hamburger = document.querySelector('.hamburger');
    const navList = document.querySelector('.nav-list');
    if(hamburger && navList){
        hamburger.addEventListener('click', function(){
            hamburger.classList.toggle('active');
            navList.classList.toggle('active');
        });
        // 点击菜单项后关闭
        navList.querySelectorAll('a').forEach(function(link){
            link.addEventListener('click', function(){
                hamburger.classList.remove('active');
                navList.classList.remove('active');
            });
        });
        // 点击外部关闭
        document.addEventListener('click', function(e){
            if(!hamburger.contains(e.target) && !navList.contains(e.target)){
                hamburger.classList.remove('active');
                navList.classList.remove('active');
            }
        });
    }
});
