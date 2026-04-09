*{
margin:0;
padding:0;
box-sizing:border-box;
font-family: 'Segoe UI', Tahoma, sans-serif;
}

body{
background:#f6f7fb;
}

/* HEADER */
header{
background:linear-gradient(135deg,#0f172a,#1e293b);
color:white;
padding:20px 30px;
box-shadow:0 4px 20px rgba(0,0,0,0.2);
}

header h1{
margin-bottom:15px;
}

/* SEARCH */
#search{
width:100%;
max-width:600px;
padding:14px;
border-radius:30px;
border:none;
outline:none;
font-size:16px;
}

/* CATEGORY BUTTONS */
.categories{
margin-top:15px;
}

.categories button{
padding:8px 18px;
border:none;
border-radius:20px;
margin:5px;
cursor:pointer;
background:white;
font-weight:600;
transition:0.3s;
}

.categories button:hover{
background:#3b82f6;
color:white;
}

/* SECTION */
section{
margin:25px;
}

section h2{
margin-bottom:15px;
color:#111827;
}

/* PRODUCT GRID */
.products{
display:grid;
grid-template-columns:repeat(auto-fill,minmax(230px,1fr));
gap:20px;
}

/* CARD */
.card{
background:white;
border-radius:14px;
padding:12px;
box-shadow:0 4px 20px rgba(0,0,0,0.08);
transition:0.3s;
position:relative;
}

.card:hover{
transform:translateY(-5px);
box-shadow:0 8px 25px rgba(0,0,0,0.15);
}

/* IMAGE */
.card img{
width:100%;
height:180px;
object-fit:cover;
border-radius:10px;
}

/* TITLE */
.card h4{
margin:10px 0;
font-size:15px;
color:#111827;
}

/* PRICE */
.price{
color:#059669;
font-weight:bold;
font-size:18px;
}

/* BUTTON */
.buy{
width:100%;
padding:10px;
border:none;
border-radius:8px;
background:linear-gradient(90deg,#2563eb,#3b82f6);
color:white;
font-weight:600;
cursor:pointer;
margin-top:8px;
}

/* BADGE */
.badge{
position:absolute;
top:10px;
left:10px;
background:#ef4444;
color:white;
padding:4px 8px;
border-radius:6px;
font-size:12px;
}

/* RATING */
.rating{
color:#f59e0b;
font-size:14px;
}

/* RECOMMEND TEXT */
#reason{
color:#6b7280;
margin-bottom:10px;
}
