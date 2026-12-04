const main = document.querySelector('main');
const title = document.querySelector('h1');
const breadcrumb = document.querySelector('#breadcrumb');
const categoriesNav = document.querySelector('#categories');
const filter = document.querySelector('#filter');
const search = document.querySelector('#search');
const status = document.querySelector('#status');
const content = document.querySelector('#content');
const params = new URLSearchParams(location.search);
const standardCardPage = main.dataset.product === 'standard-card';
const categoryKey = standardCardPage ? 'Matbaa' : params.get('kategori');
const groupName = standardCardPage ? 'Kartvizitler' : params.get('grup');
const productName = standardCardPage ? 'Standart Kartvizit' : params.get('urun');

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function catalogUrl(category, group, product) {
  if (category?.key === 'Matbaa' && group === 'Kartvizitler' && product === 'Standart Kartvizit') {
    return 'standart-kartvizit.html';
  }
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

function showSearchResults(categories, query) {
  const normalize = value => value.normalize('NFC').toLocaleLowerCase('tr-TR');
  const term = normalize(query);
  setTitle('Ürün arama sonuçları');
  const results = [];
  for (const category of categories) {
    for (const [group, products] of category.cols) {
      for (const product of products) {
        if (!normalize(category.name + ' ' + group + ' ' + product).includes(term)) continue;
        const card = link('', catalogUrl(category, group, product));
        card.className = 'card';
        card.append(element('h2', product), element('p', category.name));
        results.push(card);
      }
    }
  }
  status.hidden = false;
  status.textContent = results.length ? query + ' · ' + results.length + ' sonuç' : query + ' için sonuç bulunamadı.';
  content.replaceChildren(...results);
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
  main.classList.add('product-page');
  const menu = document.querySelector('#category-menu');
  if (menu) menu.open = false;
  breadcrumb.append(' / ' + productName);

  const preview = element('div', '', 'card-preview');
  const sample = element('div', '', 'sample-card');
  sample.append(element('strong', 'Ofsetcenter'), element('span', 'Baskı ve tasarım'));
  preview.append(sample);
  const figure = element('figure', '', 'product-figure');
  const photo = element('img', '', 'product-photo');
  photo.width = 800;
  photo.height = 800;
  const caption = element('figcaption');
  const views = element('div', '', 'gallery-views');
  const gallery = [
    ['Ürün görseli', 'standart-kartvizit.webp', 'Ofsetcenter tasarımlı kartvizit destesi'],
    ['Ön ve arka yüz', 'kartvizit-yuzler.webp', 'Kartvizitin ön ve arka yüzü'],
    ['Kâğıt kenarı', 'kartvizit-kenar.webp', 'Kartvizit kâğıdının yakın çekim kenarı'],
    ['Elde görünüm', 'kartvizit-elde.webp', 'Elde tutulan kartvizit'],
    ['Canlı önizleme', null, 'Ölçü, tasarım yönü ve baskı yüzü önizlemesi']
  ];
  const buttons = gallery.map(([label, file], index) => {
    const button = element('button');
    if (file) {
      const thumbnail = element('img');
      thumbnail.src = 'assets/v38/catalog/' + file;
      thumbnail.alt = '';
      thumbnail.width = thumbnail.height = 64;
      button.append(thumbnail);
    } else {
      const icon = element('span', '', 'preview-tile');
      icon.setAttribute('aria-hidden', 'true');
      button.append(icon);
    }
    button.append(element('span', label, file ? '' : 'gallery-preview-label'));
    button.type = 'button';
    button.addEventListener('click', () => showView(index));
    views.append(button);
    return button;
  });
  function showView(index) {
    const [, file, description] = gallery[index];
    photo.hidden = !file;
    preview.hidden = Boolean(file);
    if (file) {
      photo.alt = description;
      photo.src = 'assets/v38/catalog/' + file;
    }
    buttons.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index)));
    caption.textContent = file ? description + ' · Temsili görsel' : description;
  }
  photo.addEventListener('error', () => showView(gallery.length - 1));
  figure.append(photo, preview, views, caption);
  showView(0);

  const summary = element('div', '', 'calculator-details');
  const price = element('p', '', 'configuration-price');
  price.setAttribute('aria-label', 'Örnek toplam');
  price.setAttribute('role', 'status');
  const selections = element('dl', '', 'selection-summary');
  const share = element('button', 'Fiyatı paylaş', 'share-config');
  share.type = 'button';
  const feedback = element('p');
  feedback.setAttribute('role', 'status');
  const fixedPrice = element('strong');
  const fixedPriceText = element('span');
  const priceContext = element('small', '', 'price-context');
  const priceBreakdown = element('dl', '', 'price-breakdown');
  const priceDetails = element('details', '', 'price-details');
  priceDetails.append(element('summary', 'Baskı ve tasarım seçimleri'), selections);
  summary.append(priceBreakdown, priceDetails, element('p', 'Tutarlar ve KDV örnektir. Kargo bedeli ve teslim süresi bu önizlemede hesaplanmaz.'));

  const form = element('form', '', 'card configuration');
  form.append(element('h2', 'Fiyat hesapla'));
  const quantityPrices = [];
  const selects = [];
  const mainOptions = [];
  const extraOptions = element('details', '', 'extra-options');
  extraOptions.append(element('summary', 'Ek seçenekler'));
  const fields = config.options.map(option => {
    const field = element('fieldset');
    field.dataset.option = option.id;
    const legend = element('legend', option.label);
    legend.id = 'print-label-' + option.id;
    field.append(legend);
    const choices = element('div', '', 'option-grid');
    const inputs = option.values.map((value, index) => {
      const label = element('label', '', 'option-choice');
      const input = element('input');
      input.type = 'radio';
      input.name = option.id;
      input.value = String(index);
      input.checked = index === 0;
      label.append(input, element('span', value.label));
      if (option.id === 'quantity') {
        const amount = element('strong');
        quantityPrices.push(amount);
        label.append(amount);
      }
      choices.append(label);
      return input;
    });
    if (option.id === 'quantity') {
      field.className = 'quantity-comparison';
      legend.textContent = 'Adet ve örnek fiyat';
      field.append(choices);
    } else {
      const select = element('select', '', 'print-select');
      select.setAttribute('aria-labelledby', legend.id);
      for (const [index, value] of option.values.entries()) {
        const item = element('option', value.label);
        item.value = String(index);
        select.append(item);
      }
      select.addEventListener('change', () => {
        inputs.forEach((input, index) => { input.checked = index === Number(select.value); });
      });
      selects.push({select, inputs});
      field.append(select);
    }
    if (option.id === 'check') field.append(element('p', 'Ölçü, taşma payı ve çözünürlük için teknik dosya kontrolü.', 'field-note'));
    if (['orientation', 'finish', 'check'].includes(option.id)) extraOptions.append(field);
    else mainOptions.push(field);
    return inputs;
  });
  const mainOrder = ['method', 'size', 'paper', 'print', 'quantity'];
  for (const id of mainOrder) form.append(mainOptions.find(field => field.dataset.option === id));
  form.append(extraOptions);
  const delivery = element('section', '', 'card design-delivery');
  delivery.id = 'tasarim-yontemi';
  delivery.append(element('h2', 'Nasıl sipariş vermek istersiniz?'));
  const methods = element('fieldset');
  methods.append(element('legend', 'Tasarım teslim yöntemi', 'visually-hidden'));
  const deliveryChoices = element('div', '', 'option-grid');
  const deliveryOptions = [
    ['Dosyamı yükle', 'Baskıya hazır dosyanızı cihazınızdan seçin.'],
    ['Dosyamı sonra yükle', 'Baskı ayarlarınızı şimdi hazırlayın.'],
    ['Tasarım desteği al', 'Tasarım hizmetini fiyat hesabına ekleyin.']
  ];
  const deliveryCards = [];
  const deliveryInputs = deliveryOptions.map(([name, description], index) => {
    const input = element('input');
    input.type = 'radio';
    input.name = 'design-delivery';
    input.checked = index === 1;
    const label = element('label', '', 'option-choice');
    const copy = element('span', '', 'delivery-copy');
    copy.append(element('strong', name), element('span', description));
    const icon = element('span', ['⇧', '◷', '+'][index], 'delivery-icon');
    icon.setAttribute('aria-hidden', 'true');
    label.dataset.delivery = String(index);
    label.append(input, icon, copy);
    deliveryCards.push(label);
    return input;
  });
  function previewDesignAction(name, description, icon) {
    const button = element('button', '', 'delivery-preview');
    button.type = 'button';
    button.dataset.previewMessage = name + ' özelliği önizlemede hazırlık aşamasında.';
    const symbol = element('span', icon, 'delivery-icon');
    symbol.setAttribute('aria-hidden', 'true');
    const copy = element('span', '', 'delivery-copy');
    copy.append(element('strong', name), element('span', description));
    button.append(symbol, copy);
    return button;
  }

  deliveryChoices.append(
    previewDesignAction('Tasarım Seç', 'Hazır şablonlardan bir tasarımla başlayın.', '▧'),
    deliveryCards[0],
    deliveryCards[2],
    previewDesignAction('Online Tasarla', 'Kartvizitinizi tasarım stüdyosunda düzenleyin.', '▣'),
    deliveryCards[1]
  );
  methods.append(deliveryChoices);
  const fileField = element('div');
  const file = element('input');
  file.id = 'design-file';
  file.type = 'file';
  file.accept = '.pdf,.ai,.psd,.jpg,.jpeg,.png';
  const fileLabel = element('label', 'Baskı dosyasını seç');
  fileLabel.htmlFor = file.id;
  fileField.append(fileLabel, file);
  const deliveryNote = element('p', '', 'field-note');
  delivery.append(methods, fileField, deliveryNote);

  config.options.forEach((option, index) => {
    const saved = params.get('secim-' + option.id);
    const match = fields[index].find(input => input.value === saved);
    if (match) fields[index].forEach(input => { input.checked = input === match; });
  });
  const currency = new Intl.NumberFormat('tr-TR', {style: 'currency', currency: 'TRY'});
  const includeTax = element('input');
  includeTax.id = 'preview-vat';
  includeTax.type = 'checkbox';
  includeTax.checked = params.get('kdv') === 'dahil';
  const taxLabel = element('label', 'Örnek KDV dahil', 'preview-tax');
  taxLabel.htmlFor = includeTax.id;
  taxLabel.prepend(includeTax);
  const unitCurrency = new Intl.NumberFormat('tr-TR', {style: 'currency', currency: 'TRY', maximumFractionDigits: 3});
  const vat = amount => Math.round(amount * config.previewVatPercent / 100);
  function update() {
    let total = 0;
    let quantityBase = 0;
    let selectedQuantity = '';
    let services = 0;
    const offset = fields[0][1].checked;
    config.options.forEach((option, index) => {
      const inputs = fields[index];
      inputs.forEach((input, choice) => {
        input.disabled = offset && Boolean(option.values[choice].digitalOnly);
      });
      const unavailable = inputs.find(input => input.checked && input.disabled);
      if (unavailable) {
        unavailable.checked = false;
        inputs.find(input => !input.disabled).checked = true;
      }
    });
    for (const {select, inputs} of selects) {
      inputs.forEach((input, index) => { select.options[index].disabled = input.disabled; });
      select.value = inputs.find(input => input.checked).value;
    }
    const rows = config.options.map((option, index) => {
      const selected = fields[index].findIndex(input => input.checked);
      const choice = option.values[selected];
      total += choice.price;
      if (option.id === 'quantity') {
        quantityBase = choice.price;
        selectedQuantity = choice.label;
      }
      if (option.id === 'check') services = choice.price;
      if (option.id === 'orientation') preview.dataset.vertical = String(selected === 1);
      if (option.id === 'print') preview.dataset.double = String(selected === 1);
      if (option.id === 'size') {
        sample.style.setProperty('--card-ratio', selected === 1 ? '90 / 50' : '85 / 55');
        sample.style.setProperty('--vertical-ratio', selected === 1 ? '50 / 90' : '55 / 85');
      }
      const row = element('div');
      row.append(element('dt', option.label), element('dd', choice.label));
      return row;
    });
    const wantsDesign = deliveryInputs[2].checked;
    if (wantsDesign) services += config.designServicePrice;
    if (wantsDesign) total += config.designServicePrice;
    const quantity = config.options.find(option => option.id === 'quantity');
    const showAmount = amount => includeTax.checked ? amount + vat(amount) : amount;
    quantityPrices.forEach((node, index) => {
      const option = quantity.values[index];
      const optionTotal = showAmount(total - quantityBase + option.price);
      const units = Number(option.label.replaceAll('.', ''));
      node.replaceChildren(element('span', currency.format(optionTotal / 100)),
        element('small', unitCurrency.format(optionTotal / 100 / units) + ' / adet'));
    });
    const breakdown = [
      ['Baskı bedeli', currency.format((total - services) / 100)],
      ['Ek hizmetler', currency.format(services / 100)],
      ['KDV hariç ara toplam', currency.format(total / 100)],
      ['Örnek KDV (%' + config.previewVatPercent + ')', currency.format(vat(total) / 100)],
      ['Kargo', 'Hesaplanmadı'],
      ['KDV dahil, kargo hariç toplam', currency.format((total + vat(total)) / 100)]
    ].map(([name, amount]) => {
      const row = element('div');
      row.append(element('dt', name), element('dd', amount));
      return row;
    });
    price.textContent = currency.format(showAmount(total) / 100);
    fixedPrice.textContent = price.textContent;
    priceContext.textContent = selectedQuantity + ' adet · ' + (includeTax.checked ? 'KDV dahil' : 'KDV hariç');
    fixedPriceText.textContent = 'Örnek fiyat · ' + priceContext.textContent;
    priceBreakdown.replaceChildren(...breakdown);
    selections.replaceChildren(...rows);
    fileField.hidden = !deliveryInputs[0].checked;
    if (fileField.hidden) file.value = '';
    deliveryNote.textContent = wantsDesign ? 'Tasarım desteği örnek toplama eklendi.'
      : deliveryInputs[0].checked ? 'Dosya bu önizlemede yalnızca cihazınızda seçilir.'
      : 'Dosyanızı siparişten sonra iletme seçeneği.';
    feedback.textContent = '';
  }
  form.addEventListener('change', update);
  delivery.addEventListener('change', update);
  const method = params.get('tasarim');
  if (['0', '1', '2'].includes(method)) deliveryInputs[Number(method)].checked = true;
  share.addEventListener('click', async () => {
    const url = new URL(location.href);
    config.options.forEach((option, index) => {
      url.searchParams.set('secim-' + option.id, fields[index].find(input => input.checked).value);
    });
    if (includeTax.checked) url.searchParams.set('kdv', 'dahil');
    else url.searchParams.delete('kdv');
    url.searchParams.set('tasarim', String(deliveryInputs.findIndex(input => input.checked)));
    try {
      await navigator.clipboard.writeText(url.href);
      feedback.textContent = 'Seçim bağlantısı kopyalandı.';
    } catch {
      feedback.replaceChildren(link('Seçim bağlantısını aç', url.href));
    }
  });
  update();
  content.className = 'product-detail';
  const optionsPanel = element('div', '', 'product-calculator');
  const formHeading = form.querySelector('h2');
  const formBar = element('div', '', 'calculator-bar');
  formHeading.before(formBar);
  formBar.append(formHeading);
  summary.append(share, feedback);
  const totalPanel = element('div', '', 'calculator-total');
  const totalLabel = element('div', '', 'calculator-total-label');
  totalLabel.append(element('span', 'Örnek toplam'), priceContext);
  totalPanel.append(totalLabel, price);
  formBar.after(totalPanel, taxLabel);
  form.append(summary);
  const intro = document.querySelector('#product-intro');
  form.id = 'kartvizit-fiyat-hesapla';
  const mobilePriceLink = link('Fiyatı hesapla', '#kartvizit-fiyat-hesapla');
  mobilePriceLink.className = 'mobile-price-link';
  intro.append(mobilePriceLink);
  optionsPanel.append(intro, form);
  const fixedBar = link('', '#kartvizit-fiyat-hesapla');
  fixedBar.className = 'mobile-fixed-price';
  fixedBar.append(fixedPriceText, fixedPrice, element('span', '⌃'));
  document.body.append(fixedBar);
  document.body.classList.add('has-mobile-price');
  content.replaceChildren(figure, optionsPanel, delivery);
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
    categoriesNav?.append(row);
  }
  const categoryMenu = document.querySelector('#category-menu');
  if (categoryMenu) {
    categoryMenu.hidden = false;
    categoryMenu.open = !matchMedia('(max-width: 48rem)').matches;
  }

  if (!categoryKey && !groupName && !productName) {
    const query = params.get('q')?.trim();
    if (query) {
      showSearchResults(categories, query);
      return;
    }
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

  if (!standardCardPage) setTitle(productName);
  if (category.key === 'Matbaa' && group[0] === 'Kartvizitler' && productName === 'Standart Kartvizit') {
    if (!standardCardPage) {
      const destination = new URL(catalogUrl(category, group[0], productName), location.href);
      for (const [key, value] of params) {
        if (key.startsWith('secim-') || key === 'tasarim' || key === 'kdv') destination.searchParams.set(key, value);
      }
      destination.hash = location.hash;
      location.replace(destination.href);
      return;
    }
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

document.addEventListener('click', event => {
  const button = event.target.closest('[data-preview-message]');
  const dialog = document.querySelector('#store-dialog');
  if (!button || !dialog) return;
  document.querySelector('#store-dialog-message').textContent = button.dataset.previewMessage;
  dialog.showModal();
});

function initializeProductGuide() {
  const navigation = document.querySelector('.guide-nav');
  if (!navigation) return;
  const tabs = Array.from(navigation.querySelectorAll('a[href^="#"]'));
  const sections = tabs.map(tab => document.getElementById(tab.hash.slice(1)));
  if (!sections.length || sections.some(section => !section)) return;

  const stacked = matchMedia('(max-width: 760px)');
  function selectSection(hash) {
    const active = tabs.findIndex((tab, index) => tab.hash === hash || (hash === '#fiyat' && sections[index].id === 'ozellikler'));
    const selected = active < 0 ? 0 : active;
    tabs.forEach((tab, index) => {
      sections[index].hidden = !stacked.matches && index !== selected;
      if (index === selected) tab.setAttribute('aria-current', 'location');
      else tab.removeAttribute('aria-current');
    });
  }
  selectSection(location.hash);
  stacked.addEventListener('change', () => selectSection(location.hash));
  window.addEventListener('hashchange', () => selectSection(location.hash));
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link || (link.hash !== '#fiyat' && !tabs.some(tab => tab.hash === link.hash))) return;
    selectSection(link.hash);
    if (navigation.contains(link) && !stacked.matches) {
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    }
  });
}

const mobileMenu = document.querySelector('.store-mobile-menu');
if (mobileMenu) {
  const header = mobileMenu.closest('header');
  mobileMenu.hidden = false;
  header.classList.add('mobile-menu-ready');
  const searchToggle = header.querySelector('.store-mobile-search');
  const searchField = header.querySelector('#store-search');
  searchToggle.hidden = false;
  function setSearch(open) {
    header.classList.toggle('mobile-search-open', open);
    searchToggle.setAttribute('aria-expanded', String(open));
    searchToggle.setAttribute('aria-label', open ? 'Aramayı kapat' : 'Aramayı aç');
    if (open) searchField.focus();
  }
  searchToggle.addEventListener('click', () => {
    const open = searchToggle.getAttribute('aria-expanded') !== 'true';
    setMenu(false);
    setSearch(open);
  });
  function setMenu(open) {
    mobileMenu.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-label', open ? 'Ürün menüsünü kapat' : 'Ürün menüsünü aç');
    header.classList.toggle('mobile-menu-open', open);
  }
  mobileMenu.addEventListener('click', () => {
    setSearch(false);
    setMenu(mobileMenu.getAttribute('aria-expanded') !== 'true');
  });
  header.addEventListener('keydown', event => {
    if (event.key === 'Escape' && searchToggle.getAttribute('aria-expanded') === 'true') {
      setSearch(false);
      searchToggle.focus();
    }
    if (event.key === 'Escape' && mobileMenu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      mobileMenu.focus();
    }
  });
}
initializeProductGuide();
start().catch(() => {
  if (!standardCardPage) setTitle('Katalog yüklenemedi');
  status.hidden = false;
  status.textContent = 'Sayfayı yenileyerek tekrar deneyin.';
}).finally(() => main.removeAttribute('aria-busy'));
