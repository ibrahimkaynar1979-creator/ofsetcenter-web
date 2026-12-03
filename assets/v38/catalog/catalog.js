const main = document.querySelector('main');
const title = document.querySelector('h1');
const breadcrumb = document.querySelector('#breadcrumb');
const categoriesNav = document.querySelector('#categories');
const filter = document.querySelector('#filter');
const search = document.querySelector('#search');
const status = document.querySelector('#status');
const content = document.querySelector('#content');
const params = new URLSearchParams(location.search);
const categoryKey = params.get('kategori');
const groupName = params.get('grup');
const productName = params.get('urun');

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function catalogUrl(category, group, product) {
  const query = new URLSearchParams();
  if (category) query.set('kategori', category.key);
  if (group) query.set('grup', group);
  if (product) query.set('urun', product);
  return query.size ? 'ofsetcenter-katalog.html?' + query : 'ofsetcenter-katalog.html';
}

function link(label, url) {
  const node = element('a', label);
  node.href = url;
  return node;
}

function setTitle(label) {
  title.textContent = label;
  document.title = label + ' | Ofsetcenter';
}

function showCategories(categories) {
  const cards = categories.map(category => {
    const count = category.cols.reduce((total, [, products]) => total + products.length, 0);
    const card = link('', catalogUrl(category));
    card.className = 'card';
    card.append(element('h2', category.name), element('p', count + ' ürün ve hizmet'));
    return card;
  });
  content.replaceChildren(...cards);
}

function showProducts(category) {
  filter.hidden = false;
  const normalize = value => value.toLocaleLowerCase('tr-TR').normalize('NFC');
  function render() {
    const query = normalize(search.value.trim());
    const cards = [];
    let count = 0;
    for (const [group, products] of category.cols) {
      const matching = products.filter(item => normalize(group + ' ' + item).includes(query));
      if (!matching.length) continue;
      const card = element('section', '', 'card');
      const list = element('ul', '', 'products');
      for (const item of matching) {
        const row = element('li');
        row.append(link(item, catalogUrl(category, group, item)));
        list.append(row);
      }
      card.append(element('h2', group), list);
      cards.push(card);
      count += matching.length;
    }
    status.hidden = false;
    status.textContent = count ? count + ' ürün ve hizmet' : 'Aramanıza uygun ürün veya hizmet bulunamadı.';
    content.replaceChildren(...cards);
  }
  search.addEventListener('input', render);
  render();
}

function showConfiguration(config) {
  const panel = element('section', '', 'card configuration');
  panel.append(element('h2', 'Baskı seçenekleri'));
  const form = element('div', '', 'configuration-fields');
  const selects = config.options.map(option => {
    const field = element('div');
    const label = element('label', option.label);
    const select = element('select');
    select.id = 'config-' + option.id;
    label.htmlFor = select.id;
    for (const value of option.values) select.append(element('option', value.label));
    field.append(label, select);
    form.append(field);
    return select;
  });
  const price = element('p', '', 'configuration-price');
  price.setAttribute('role', 'status');
  const currency = new Intl.NumberFormat('tr-TR', {style: 'currency', currency: 'TRY'});
  function updatePrice() {
    const total = selects.reduce((sum, select, index) =>
      sum + config.options[index].values[select.selectedIndex].price, 0);
    price.textContent = 'Örnek toplam · ' + currency.format(total / 100);
  }
  form.addEventListener('change', updatePrice);
  updatePrice();
  panel.append(form, price, element('p', 'Test fiyatıdır. Satış fiyatı, üretici tarifesi ve vergi bilgileri onaylandığında belirlenecek.'));
  content.className = 'product-detail';
  content.replaceChildren(panel);
}

async function start() {
  const response = await fetch('assets/v38/catalog/categories.json');
  if (!response.ok) throw new Error('Katalog verisi alınamadı.');
  const { categories } = await response.json();
  const category = categories.find(item => item.key === categoryKey);

  for (const item of categories) {
    const row = element('li');
    const itemLink = link(item.name, catalogUrl(item));
    if (item === category) itemLink.setAttribute('aria-current', productName ? 'true' : 'page');
    row.append(itemLink);
    categoriesNav.append(row);
  }
  const categoryMenu = document.querySelector('#category-menu');
  categoryMenu.hidden = false;
  categoryMenu.open = !matchMedia('(max-width: 48rem)').matches;

  if (!categoryKey && !groupName && !productName) {
    showCategories(categories);
    return;
  }

  breadcrumb.hidden = false;
  breadcrumb.append(link('Ürün kataloğu', catalogUrl()));
  if (!category) {
    setTitle('Kategori bulunamadı');
    showCategories(categories);
    return;
  }
  breadcrumb.append(' / ');
  if (!groupName && !productName) {
    breadcrumb.append(category.name);
    setTitle(category.name);
    showProducts(category);
    return;
  }

  breadcrumb.append(link(category.name, catalogUrl(category)));
  const group = category.cols.find(([name]) => name === groupName);
  if (!group || !group[1].includes(productName)) {
    setTitle('Ürün veya hizmet bulunamadı');
    showProducts(category);
    return;
  }

  setTitle(productName);
  if (category.key === 'Matbaa' && group[0] === 'Kartvizitler' && productName === 'Standart Kartvizit') {
    try {
      const optionsResponse = await fetch('assets/v38/catalog/standard-card.json');
      if (!optionsResponse.ok) throw new Error('Seçenekler yüklenemedi.');
      showConfiguration(await optionsResponse.json());
    } catch {
      status.hidden = false;
      status.textContent = 'Baskı seçenekleri yüklenemedi. Sayfayı yenileyerek tekrar deneyin.';
    }
    return;
  }
  const card = element('section', '', 'card');
  card.append(element('h2', 'Ürün grubu'), element('p', group[0]));
  content.replaceChildren(card);
}

start().catch(() => {
  setTitle('Katalog yüklenemedi');
  status.hidden = false;
  status.textContent = 'Sayfayı yenileyerek tekrar deneyin.';
}).finally(() => main.removeAttribute('aria-busy'));
