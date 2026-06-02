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

// 社交按钮面板
document.addEventListener('DOMContentLoaded', function() {
  const socialPanel = document.getElementById('social-panel');
  const panelTitle = document.getElementById('panel-title');
  const panelBody = document.getElementById('panel-body');
  const closeBtn = document.querySelector('.close-btn');
  
  // 个人信息
  const socialContent = {
    wechat: {
      title: '微信联系',
      content: `
        <img src="./image/wxscan.png" alt="微信二维码">
        <p>扫描二维码添加我的微信</p>
      `
    },
    QQ: {
      title: '我的QQ',
      content: `
        <p>欢迎关注我的QQ</p>
        <img src="./image/qqscan.jpg" alt="QQ二维码">
        <p>添加请注明来意</p>
        <p>QQID: 小民同学</p>
      `
    },
    email: {
      title: '邮箱联系',
      content: `
        <p>欢迎通过邮件与我交流</p>
        <p>邮箱地址: 205215139@qq.com</p>
        <p>我通常会在24小时内回复邮件</p>
        <p>期待与您交流前端技术或方大同音乐!</p>
      `
    },
    phone: {
      title: '电话联系',
      content: `
        <p>如需紧急联系，可拨打我的电话</p>
        <p>电话: 13417049798</p>
        <p>工作时间: 周一至周五 9:00-18:00</p>
        <p>非工作时间请优先使用邮件或微信联系</p>
      `
    }
  };
  
  // 点击反馈
  document.querySelectorAll('.social-links a').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();

      const title = this.getAttribute('title').toLowerCase();
      let contentKey;
      
      if (title.includes('微信') || title.includes('wechat')) {
        contentKey = 'wechat';
      } else if (title.includes('QQ') || title.includes('qq')) {
        contentKey = 'QQ';
      } else if (title.includes('邮箱') || title.includes('email')) {
        contentKey = 'email';
      } else if (title.includes('phone')) {
        contentKey = 'phone';
      } else {
        contentKey = 'wechat'; // 默认值
      }
      
      // 更新内容
      panelTitle.textContent = socialContent[contentKey].title;
      panelBody.innerHTML = socialContent[contentKey].content;
      
      // 显示
      socialPanel.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });
  
  // 关闭
  closeBtn.addEventListener('click', function() {
    socialPanel.classList.remove('active');
    document.body.style.overflow = '';
  });
  
  // 扩大点击关闭范围
  socialPanel.addEventListener('click', function(e) {
    if (e.target === socialPanel) {
      socialPanel.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && socialPanel.classList.contains('active')) {
      socialPanel.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
});