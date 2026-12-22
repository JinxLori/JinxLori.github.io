const input=document.querySelector('input[type="search"]')
if(input)input.oninput=()=>{
 const rows=[...document.querySelectorAll('details')],q=input.value.trim().toLowerCase()
 for(const row of rows)row.hidden=!row.textContent.toLowerCase().includes(q)
 document.querySelector('#empty').hidden=rows.some(row=>!row.hidden)
}
const btn=document.querySelector('#copy')
if(btn)btn.onclick=async()=>{
 const english=document.documentElement.lang==='en',label=document.querySelector('#copied')
 try{await navigator.clipboard.writeText(document.querySelector('.address').textContent);label.textContent=english?'Copied':'已复制'}
 catch{label.textContent=english?'Select the email to copy it.':'请选中上方邮箱地址复制。'}
}
