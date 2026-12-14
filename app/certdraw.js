// رسم الشهادة على قالبها، مشترك بين التطبيق وصفحة التحقق
function drawCert(cv,{name,course,serial,date},done){
  const img=new Image();
  img.onload=()=>{
    const g=cv.getContext('2d');g.drawImage(img,0,0,2000,1414);
    g.fillStyle='#000';g.textAlign='center';g.direction='ltr';
    const line=(text,x,y,size,weight='')=>{g.font=`${weight} ${size}px Georgia, serif`;g.fillText(text,x,y)};
    let size=84;do{g.font=`bold ${size}px Georgia, serif`}while(g.measureText(name).width>1400&&(size-=4)>30);
    g.fillText(name,1000,575);
    line(course.en,1002,732,38,'bold');line(course.sub,1002,778,32);
    g.font='31px Georgia, serif';
    const rows=[''];
    for(const w of course.desc.split(' ')){const tryRow=(rows.at(-1)+' '+w).trim();if(g.measureText(tryRow).width>1600)rows.push(w);else rows[rows.length-1]=tryRow}
    rows.forEach((r,n)=>g.fillText(r,975,832+n*44));
    line('This is an awareness certificate and not an accredited qualification.',1000,1036,24,'italic');
    g.textAlign='left';
    line(serial,522,1197,30);line('Date: '+date,312,1262,30);
    done?.();
  };
  img.src='cert.jpg';
}
