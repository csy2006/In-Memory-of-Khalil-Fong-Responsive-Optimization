// 留言板函数
document.addEventListener('DOMContentLoaded', function(){
    const messageForm = document.getElementById('message-form');//留言表单
    const fanMessages = document.querySelector('.fan-messages');//留言显示区域
    const charCount = document.getElementById('char-count');//字符计数
    const messageInput = document.getElementById('message');//获取输入

    //加载留言
    loadMessages();

    //更新输入的字符数
    messageInput.addEventListener('input', function(){
        charCount.textContent = this.value.length;
    });

    messageForm.addEventListener('submit', function(e){
        e.preventDefault();//阻止页面刷新

        //
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');

        //删除首尾空格
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        //保证有输入才存储
        if(!name){
            showMessage('error');
            nameInput.focus();
            return 0;
        }
        if(!message){
            showMessage('请输入留言', 'error');
            messageInput.focus();
            return 0;
        }

        //
        const newMessage = {
            id: Date.now(),
            name: name,
            email: email,
            message: message,
            date: new Date().toLocaleDateString('zh-CN'),
            timestamp:new Date().toISOString()
        };
        //留言保存
        saveMessage(newMessage);
        //清空左侧填充内容
        messageForm.reset();
        charCount.textContent = '0';
        //保存提示
        showMessage('留言已成功保存！', 'success');
    });
    //留言保存到本地
    function saveMessage(message){
        try{
            //初始化
            let messages = JSON.parse(localStorage.getItem('fanMessages')) || [];
            messages.push(message);
            localStorage.setItem('fanMessages', JSON.stringify(messages));
            loadMessages();
        }
        catch(error){
            console.error('留言保存失败', error);
            showMessage('留言保存失败，请重试', 'error');
        }
    }

    //
    function loadMessages(){
        try{
            //读取本地留言数据
            let messages = JSON.parse(localStorage.getItem('fanMessages')) || [];

            //留言【1】
            if(messages.length === 0){
                messages = [
                    {
                        id: 1,
                        name: 'Young__Yang',
                        email: '',
                        message: '感谢你的出现',
                        date: '2026/2/10',
                        timestamp: new Date(2026-2-10).toISOString()
                    },
                ];
                localStorage.setItem('fanMessages', JSON.stringify(messages));//保存该条留言
            }
            //
            fanMessages.querySelectorAll('.message-item').forEach(item => item.remove());
            //依时间顺序显示留言
            messages.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
            //遍历留言
            messages.forEach(message =>{
                const messageElement = createMessageElement(message);
                fanMessages.appendChild(messageElement);
            });
            //更新留言计数
            updateMessageCount();
        }
        catch(error){
            console.error('加载失败', error);
        }
    }
    //更新留言计数函数
    function updateMessageCount(){
        const messageCount = document.getElementById('message-count');
        if(messageCount){
            const totalMessages = fanMessages.querySelectorAll('.message-item').length;
            messageCount.textContent = totalMessages;
        }
    }
    //留言模板
    function createMessageElement(message){
        const messageDiv = document.createElement('div');//
        messageDiv.className = 'message-item';//css联动
        messageDiv.setAttribute('data-message-id', message.id);
        //留言html
        messageDiv.innerHTML = `
            <div class="message-header">
                <span class="message-author">${escapeHtml(message.name)}</span>
                <span class="message-date">${message.date}</span>
                <button class="delete-btn" onclick="deleteMessage(${message.id})" title="删除留言">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <p>${escapeHtml(message.message).replace(/\n/g, '<br>')}</p>
            ${message.email ? `<div class = "message-email">${escapeHtml(message.email)}</div>` : ' '}
        `;
        return messageDiv;
    }
    //转义文本
    function escapeHtml(text){
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }    
    //提示信息
    function showMessage(text, type){
        //初始化
        const existingAlert = document.querySelector('.message-alert');
        if(existingAlert){
            existingAlert.remove();
        }
        //
        const alertDiv = document.createElement('div');
        alertDiv.className = `message-alert message-${type}`;
        alertDiv.textContent = text;

        document.body.appendChild(alertDiv);

        //定时
        setTimeout(() =>{
            if(alertDiv.parentNode){
                alertDiv.style.animation = 'slideOut 0.3s ease';//动画渐显
                setTimeout(() => alertDiv.remove(), 300);//去除
            }
        }, 4000);
    }
    //
    window.showMessage = showMessage;
});
//删除留言
function deleteMessage(messageId){
    //删除提示框
    if(!confirm('确认删除此条留言吗？')){
        return;//点击取消返回
    }
    try{
        //
        let messages = JSON.parse(localStorage.getItem('fanmessages')) || [];
        //
        messages = messages.filter(msg => msg.id !== messagedId);
        localStorage.setItem('fanMessages', JSON.stringify(messages));
        //
        const messageElement = document.querySelector(`[data-message-id="${messageId}"]`);
        if(messageElement){
            //删除动画
            messageElement.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() =>{
                if(messageElement.parentNode){
                    messageElement.remove();//删除
                    //更新留言计数
                    const messageCount = document.getElementById('message-count');
                    if(messageCount){
                        const totalMessages = document.querySelectorAll('.message-item').length;
                        messageCount.textContent = totalMessages;
                    }
                }
            }, 300);
        }
        //删除成功提示框
        showMessage('删除留言成功！', 'success');
    }
    catch(error){
        console.error('删除留言失败', error);
        showMessage('删除留言失败', 'error');
    }
}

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