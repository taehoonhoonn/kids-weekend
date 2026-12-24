/* 방문 통계(Google 애널리틱스). 실제 사이트에서만, 자동화 브라우저(우리 점검)는 제외. 광고용 기능은 끔 */
(function(){
 if(location.hostname!=='weekendkids.kr'||navigator.webdriver)return;
 var ID='G-L6XJK6XM4T',s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
 window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
 gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
 gtag('js',new Date());gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
})();
