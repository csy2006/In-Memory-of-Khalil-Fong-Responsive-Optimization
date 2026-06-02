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
