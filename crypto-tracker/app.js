const table = document.getElementById("cryptoTable");
const currencySelect = document.getElementById("currency");
const searchInput = document.getElementById("search");
const themeToggle = document.getElementById("themeToggle");
const marketCapEl = document.getElementById("marketCap");
const volumeEl = document.getElementById("volume");
const dominanceEl = document.getElementById("dominance");

let coins = [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const currencySymbols = { usd: "$", inr: "₹", eur: "€" };

function formatMoney(num, cur){
  if(num===undefined || num===null) return "-";
  return currencySymbols[cur] + Number(num).toLocaleString();
}

async function fetchGlobal(){
  try{
    const res = await fetch("https://api.coingecko.com/api/v3/global");
    const data = await res.json();
    const cur = currencySelect.value;

    marketCapEl.textContent = formatMoney(data.data.total_market_cap[cur], cur);
    volumeEl.textContent = formatMoney(data.data.total_volume[cur], cur);
    dominanceEl.textContent = (data.data.market_cap_percentage.btc).toFixed(2) + "%";
  }catch(e){
    marketCapEl.textContent = volumeEl.textContent = dominanceEl.textContent = "API limit reached — retrying...";
  }
}

async function fetchData(){
  try{
    const currency = currencySelect.value;
    const res = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=50&page=1&sparkline=false`);
    coins = await res.json();
    renderTable();
    fetchGlobal();
  }catch(err){
    table.innerHTML = `<tr><td colspan="6">⚠️ Failed to load data. Refresh in few seconds...</td></tr>`;
  }
}

function renderTable(){
  const query = searchInput.value.toLowerCase();
  const cur = currencySelect.value;
  table.innerHTML="";

  coins
    .filter(c=>c.name.toLowerCase().includes(query))
    .forEach((coin,i)=>{
      const isFav = favorites.includes(coin.id);
      const row = `
        <tr>
          <td>${i+1}</td>
          <td><img src="${coin.image}" width="20"> ${coin.name}</td>
          <td>${formatMoney(coin.current_price,cur)}</td>
          <td class="${coin.price_change_percentage_24h>0?'green':'red'}">
            ${coin.price_change_percentage_24h?.toFixed(2) ?? 0}%
          </td>
          <td>${formatMoney(coin.market_cap,cur)}</td>
          <td class="favorite" onclick="toggleFav('${coin.id}')">
            ${isFav?'⭐':'☆'}
          </td>
        </tr>`;
      table.innerHTML+=row;
    });
}

function toggleFav(id){
  if(favorites.includes(id)) favorites=favorites.filter(f=>f!==id);
  else favorites.push(id);
  localStorage.setItem("favorites",JSON.stringify(favorites));
  renderTable();
}

currencySelect.addEventListener("change",fetchData);
searchInput.addEventListener("input",renderTable);

setInterval(fetchData,15000);
fetchData();

const savedTheme = localStorage.getItem("theme");
if(savedTheme) document.body.classList.add(savedTheme);

themeToggle.onclick=()=>{
  document.body.classList.toggle("light");
  localStorage.setItem("theme",document.body.classList.contains("light")?"light":"");
}