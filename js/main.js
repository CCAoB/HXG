/* ========================================
   红小舸官网 - 交互脚本
   ======================================== */

document.addEventListener('DOMContentLoaded', function () {

    // ========== 1. 导航栏滚动效果 ==========
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        // 更新导航激活状态
        updateActiveNav();
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    // ========== 2. 移动端菜单 ==========
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', function () {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // 点击导航链接后关闭移动端菜单
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function () {
            navToggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // ========== 3. 导航激活状态 ==========
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        let current = '';
        const scrollPos = window.scrollY + 120;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPos >= top && scrollPos < top + height) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === '#' + current) {
                item.classList.add('active');
            }
        });
    }

    // ========== 4. 滚动渐入动画 ==========
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ========== 5. 数字计数动画 ==========
    const counters = document.querySelectorAll('[data-target]');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;

        const heroStats = document.querySelector('.hero-stats');
        const dataSection = document.querySelector('.data-section');

        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // 缓动函数
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(easeOut * target);
                counter.textContent = current.toLocaleString();

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            }

            requestAnimationFrame(updateCounter);
        });

        countersAnimated = true;
    }

    // 首屏数据立即开始
    setTimeout(animateCounters, 800);

    // 数据区滚动到视口时触发
    const dataSection = document.querySelector("[data-counter-wrap]");
       if (dataSection) {
        const dataObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const dataCounters = entry.target.querySelectorAll('[data-target]');
                    dataCounters.forEach(counter => {
                        if (!counter.dataset.animated) {
                            counter.dataset.animated = 'true';
                            const target = parseInt(counter.getAttribute('data-target'));
                            const duration = 2000;
                            const startTime = performance.now();

                            function updateCounter(currentTime) {
                                const elapsed = currentTime - startTime;
                                const progress = Math.min(elapsed / duration, 1);
                                const easeOut = 1 - Math.pow(1 - progress, 3);
                                const current = Math.floor(easeOut * target);
                                counter.textContent = current.toLocaleString();
                                if (progress < 1) requestAnimationFrame(updateCounter);
                                else counter.textContent = target.toLocaleString();
                            }
                            requestAnimationFrame(updateCounter);
                        }
                    });
                    dataObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        dataObserver.observe(dataSection);
    }

    // ========== 6. 气泡动画 ==========
    const bubbleContainer = document.getElementById('bubbles');

    function createBubble() {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        const size = Math.random() * 20 + 8;
        bubble.style.width = size + 'px';
        bubble.style.height = size + 'px';
        bubble.style.left = Math.random() * 100 + '%';
        bubble.style.animationDuration = (Math.random() * 10 + 10) + 's';
        bubble.style.animationDelay = Math.random() * 2 + 's';
        bubbleContainer.appendChild(bubble);

        // 动画结束后移除
        setTimeout(() => {
            bubble.remove();
        }, 22000);
    }

    // 初始创建一些气泡
    for (let i = 0; i < 8; i++) {
        setTimeout(createBubble, i * 800);
    }

    // 持续创建气泡
    setInterval(createBubble, 3000);

    // ========== 7. 回到顶部 ==========
    backToTop.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ========== 8. 平滑滚动（锚点） ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const offsetTop = targetElement.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== 9. 视频卡片点击提示 ==========
    document.querySelectorAll('.video-card').forEach(card => {
        card.addEventListener('click', function () {
            const title = this.querySelector('h4').textContent;
            // 这里可以替换为实际视频播放逻辑
            console.log('播放视频：' + title);
        });
    });

    // ========== 10. 图片懒加载占位（预留） ==========
    // 如果后续添加真实图片，可使用 loading="lazy" 属性

    // ========== 11. 页面加载完成 ==========
    window.addEventListener('load', function () {
    document.body.classList.add('loaded');

    //页面加载完再获取弹窗DOM
    const modal = document.getElementById("imgModal");
    const modalImg = document.getElementById("modalImg");

    //关闭弹窗函数
    function closeModal() {
        modal.classList.remove("active");
    }

    //点击遮罩背景关闭弹窗
    window.onclick = function(event) {
        if (event.target === modal) {
            closeModal();
        }
    }

    const closeBtn = document.querySelector(".close-btn");
if(closeBtn){
    closeBtn.addEventListener('click', closeModal);
}

    //【新增】JS统一给所有图片卡片绑定点击事件
    const galleryItems = document.querySelectorAll(".gallery-item.reveal");
    galleryItems.forEach(item => {
        const img = item.querySelector("img");
        if(img){
            item.addEventListener('click', ()=>{
                modalImg.src = img.src;
                modal.classList.add("active");
            })
        }
    })

    handleScroll();
});

const petDom = document.querySelector('.ip-pet');
const petImg = document.querySelector('.pet-img');
const bubble = document.querySelector('.pet-bubble');
const bubbleText = document.querySelector('.bubble-text');
const bubbleClose = document.querySelector('.bubble-close');
const petAudio = document.getElementById('petAudio');

//待机图片 + 点击切换表情图片列表，对应你准备的图片文件名
const imgList = [
  "./assets/images/ip-pet/idle.png",
  "./assets/images/ip-pet/face1.png",
  "./assets/images/ip-pet/face2.png",
  "./assets/images/ip-pet/face3.png",
];

//=====在这里新增音频数组，顺序跟上面图片、下面文案严格一一对应=====
const audioList = [
  "./assets/images/IP-click-audio/audio01.mp3",
  "./assets/images/IP-click-audio/audio02.mp3",
  "./assets/images/IP-click-audio/audio03.mp3",
  "./assets/images/IP-click-audio/audio04.mp3",
];

//寄语 / 抗洪知识库，可以自己随便增删内容
const messageList = [
  "传承抗洪精神，铭记荆江分洪历史",
  "行走长江，讲好红色故事",
  "荆江分洪，是一代人奋斗的记忆",
  "江河安澜，是无数先辈共同的记忆"
];

let petTimer = null;

let idleImg = imgList[0];

petDom.addEventListener('click',function(){
    if(petTimer){
        clearTimeout(petTimer);
    }
    const ranIndex = Math.floor(Math.random() * imgList.length);
    petImg.src = imgList[ranIndex];
    bubbleText.innerText = messageList[ranIndex];

    petAudio.src = audioList[ranIndex];
    petAudio.currentTime = 0;

    bubble.classList.add('show');
    petAudio.play().catch(err=>console.log("播放失败",err));

    petTimer = setTimeout(()=>{
        bubble.classList.remove('show');
        petImg.src = idleImg;
    }, 10000);
});

//气泡关闭按钮
bubbleClose.addEventListener('click',function(e){
    e.stopPropagation();
    if(petTimer){
        clearTimeout(petTimer);
    }
    bubble.classList.remove('show');
    petImg.src = idleImg;
});


//====【重要适配坑点】当图片放大弹窗打开时，降低IP层级，防止IP盖弹窗====
//你之前图片弹窗的class名字，如果你的弹窗类名不是modal，就把下面.modal改成你实际弹窗class名称
const modalEl = document.querySelector('.modal');
if(modalEl){
  const observer = new MutationObserver((mutations)=>{
    for(let item of mutations){
      if(item.target.classList.contains('active')){
        petDom.style.zIndex = "880";
      }else{
        petDom.style.zIndex = "998";
      }
    }
  });
  observer.observe(modalEl, {attributes:true, attributeFilter:["class"]});
}

const bgmAudio = document.getElementById('bgmAudio');
let bgmStarted = false;

document.addEventListener('click',function(){
  if(!bgmStarted){
    bgmStarted = true;
    bgmAudio.volume = 0.7; //音量0‑1，调小一点，避免太吵
    bgmAudio.play().catch(e=>console.log(e));
  }
},{once:true}); //once:true 只执行一次

const bgAudio = document.querySelector('#bgmAudio');
const videoCards = document.querySelectorAll('.video-card');

videoCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    // BGM正在播放才暂停，原本暂停就不动
    if (!bgAudio.paused) {
      bgAudio.dataset.wasPlay = "1";
      bgAudio.pause();
    }
  });

  card.addEventListener('mouseleave', () => {
    if (bgAudio.dataset.wasPlay === "1") {
      bgAudio.play();
      bgAudio.dataset.wasPlay = "0";
    }
  });
});


    // 初始化
    handleScroll();
});
