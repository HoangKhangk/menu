// Cấu trúc dữ liệu thực đơn dựa trên hình ảnh thực tế của "Trà sữa Út Trang"
const MENU_DATA = {
  categories: [
    { id: 'all', name: 'Tất Cả', icon: '✨' },
    { id: 'tra-sua', name: 'Trà Sữa', icon: '🧋' },
    { id: 'hong-tra', name: 'Hồng Trà', icon: '🍵' },
    { id: 'luc-tra', name: 'Lục Trà', icon: '🍃' },
    { id: 'trai-cay', name: 'Trái Cây & Khác', icon: '🍹' },
    { id: 'soda', name: 'Soda & Trà Hương', icon: '🥤' },
    { id: 'an-vat', name: 'Ăn Vặt', icon: '🍿' },
    { id: 'topping', name: 'Topping', icon: '🍮' }
  ],
  items: [
    // --- HỒNG TRÀ ---
    {
      id: 'ht-khong',
      categoryId: 'hong-tra',
      name: 'Hồng Trà Không',
      description: 'Hồng trà nguyên bản thanh mát, đậm vị trà.',
      prices: { S: 5000, M: 10000, L: 15000 }
    },
    {
      id: 'ht-bi-dao',
      categoryId: 'hong-tra',
      name: 'Hồng Trà Bí Đao',
      description: 'Sự kết hợp thơm mát giữa hồng trà và nước cốt bí đao thanh nhiệt.',
      prices: { S: 10000, M: 15000, L: 20000 }
    },
    {
      id: 'ht-tac',
      categoryId: 'hong-tra',
      name: 'Hồng Trà Tắc',
      description: 'Vị chua dịu ngọt của tắc tươi hòa quyện cùng hồng trà truyền thống.',
      prices: { M: 10000, L: 15000 }
    },
    {
      id: 'ht-tac-mat-ong',
      categoryId: 'hong-tra',
      name: 'Hồng Trà Tắc Mật Ong',
      description: 'Nâng cấp ngọt ngào của hồng trà tắc bổ sung thêm mật ong rừng thơm nhẹ.',
      prices: { S: 12000, M: 15000, L: 20000 }
    },

    // --- TRÀ SỮA ---
    {
      id: 'ts-truyen-thong',
      categoryId: 'tra-sua',
      name: 'Trà Sữa Truyền Thống',
      description: 'Trà sữa đậm vị béo thơm, chuẩn công thức nhà làm.',
      prices: { S: 10000, M: 15000, L: 20000 }
    },
    {
      id: 'ts-thai-xanh',
      categoryId: 'tra-sua',
      name: 'Trà Sữa Thái Xanh',
      description: 'Trà sữa Thái xanh mát, dậy mùi thơm của trà xanh Thái thảo mộc.',
      prices: { S: 12000, M: 15000, L: 20000 }
    },
    {
      id: 'ts-thai-do',
      categoryId: 'tra-sua',
      name: 'Trà Sữa Thái Đỏ',
      description: 'Trà sữa Thái đỏ thơm nồng nàn đặc trưng, ngọt béo dịu dàng.',
      prices: { S: 12000, M: 15000, L: 20000 }
    },
    {
      id: 'ts-lai',
      categoryId: 'tra-sua',
      name: 'Trà Sữa Lài',
      description: 'Vị trà lài thanh thoát kết hợp với sữa béo ngậy cực cuốn.',
      prices: { S: 12000, M: 15000, L: 20000 }
    },
    {
      id: 'sua-tuoi-tcdt',
      categoryId: 'tra-sua',
      name: 'Sữa Tươi Trân Châu Đường Đen',
      description: 'Sữa tươi béo ngậy kèm trân châu đường đen dẻo dai (bao gồm trân châu).',
      prices: { M: 20000, L: 30000 }
    },

    // --- LỤC TRÀ ---
    {
      id: 'lt-lai',
      categoryId: 'luc-tra',
      name: 'Lục Trà Lài',
      description: 'Lục trà hương lài thanh khiết, nhẹ nhàng.',
      prices: { S: 5000, M: 10000, L: 15000 }
    },
    {
      id: 'lt-chanh',
      categoryId: 'luc-tra',
      name: 'Lục Trà Chanh',
      description: 'Lục trà thơm nồng kết hợp nước cốt chanh tươi sảng khoái.',
      prices: { M: 10000, L: 15000 }
    },
    {
      id: 'lt-chanh-mat-ong',
      categoryId: 'luc-tra',
      name: 'Lục Trà Chanh Mật Ong',
      description: 'Lục trà chanh hòa quyện mật ong ấm áp, ngọt dịu tốt cho sức khỏe.',
      prices: { S: 12000, M: 15000, L: 20000 }
    },

    // --- TRÀ TRÁI CÂY & ĐÁ XAY ---
    {
      id: 'tra-mang-cau',
      categoryId: 'trai-cay',
      name: 'Trà Mãng Cầu',
      description: 'Trà mãng cầu xiêm tươi dầm chua ngọt, chuẩn vị miền Tây.',
      prices: { M: 25000, L: 30000 }
    },
    {
      id: 'tra-nhiet-doi',
      categoryId: 'trai-cay',
      name: 'Trà Trái Cây Nhiệt Đới',
      description: 'Trà trái cây thơm lừng mix từ các loại quả nhiệt đới tươi mát.',
      prices: { M: 25000, L: 30000 }
    },
    {
      id: 'chanh-day-tuoi',
      categoryId: 'trai-cay',
      name: 'Chanh Dây Tươi',
      description: 'Nước cốt chanh dây tươi nguyên chất thơm ngậy, chua chua ngọt ngọt.',
      prices: { M: 15000, L: 20000 }
    },
    {
      id: 'cam-vat',
      categoryId: 'trai-cay',
      name: 'Cam Vắt',
      description: 'Nước cam vắt nguyên chất dồi dào Vitamin C giải nhiệt cực tốt.',
      prices: { M: 15000, L: 20000 }
    },
    {
      id: 'tra-vai-dao',
      categoryId: 'trai-cay',
      name: 'Trà Vải Trái Vải + Trà Đào',
      description: 'Sự kết hợp hoàn hảo giữa trà vải thơm dịu kèm quả vải và trà đào giòn ngọt.',
      prices: { M: 20000, L: 30000 }
    },
    {
      id: 'milo-dam',
      categoryId: 'trai-cay',
      name: 'Milo Dầm Trân Châu',
      description: 'Bột milo đậm đặc, sữa đặc cùng trân châu đen ngập tràn ngọt ngào.',
      prices: { M: 20000, L: 30000 }
    },
    {
      id: 'matcha-latte',
      categoryId: 'trai-cay',
      name: 'Matcha Latte',
      description: 'Trà xanh Nhật Bản thơm nồng nàn kết hợp sữa tươi béo mịn.',
      prices: { M: 25000, L: 30000 }
    },

    // --- SODA & TRÀ HƯƠNG ---
    {
      id: 'soda-huong',
      categoryId: 'soda',
      name: 'Soda / Hồng Trà / Trà Sữa Hương',
      description: 'Chọn hương vị trái cây yêu thích của bạn để pha chế cùng Soda, Hồng trà hoặc Trà sữa.',
      prices: { S: 12000, M: 15000, L: 20000 },
      hasFlavors: true
    },

    // --- ĂN VẶT ---
    {
      id: 'banh-trang-tron',
      categoryId: 'an-vat',
      name: 'Bánh Tráng Trộn',
      description: 'Bánh tráng trộn muối nhuyễn, hành phi, tắc, trứng cút bùi ngậy.',
      prices: { 'Đều': 15000, 'Đặc biệt': 20000 }
    },
    {
      id: 'banh-trang-cuon',
      categoryId: 'an-vat',
      name: 'Bánh Tráng Cuộn',
      description: 'Bánh tráng cuộn sốt bơ, trứng cút cắt khoanh thơm ngậy.',
      prices: { 'Đều': 15000, 'Đặc biệt': 20000 }
    },
    {
      id: 'banh-trang-cham',
      categoryId: 'an-vat',
      name: 'Bánh Tráng Chấm',
      description: 'Bánh tráng chấm sốt me hoặc sa tế cay xè ngon tuyệt đỉnh.',
      prices: { 'Thường': 15000, 'Đặc biệt': 20000 }
    },
    {
      id: 'xoai-lac',
      categoryId: 'an-vat',
      name: 'Xoài Lắc',
      description: 'Xoài non cắt miếng lắc muối tôm cay ngọt giòn tan.',
      prices: { 'Nhỏ': 15000, 'Vừa': 20000, 'Lớn': 30000 }
    },
    {
      id: 'an-vat-dong-gia',
      categoryId: 'an-vat',
      name: 'Món Ăn Vặt Đồng Giá 10K',
      description: 'Danh sách các món ăn vặt nhỏ xinh đồng giá chỉ 10K.',
      prices: { 'Mỗi món': 10000 },
      hasSnackOptions: true
    }
  ],
  toppings: [
    { name: 'Thạch phô mai tươi', price: 5000 },
    { name: 'Khúc bạch', price: 5000 },
    { name: 'Thạch củ năng', price: 5000 },
    { name: 'Thạch củ dừa', price: 5000 },
    { name: 'Thạch dừa', price: 5000 },
    { name: 'Thạch vải', price: 5000 },
    { name: 'Trân châu đen', price: 5000 },
    { name: 'Trân châu hoàng kim', price: 5000 },
    { name: 'Trân châu trắng', price: 5000 },
    { name: 'Thạch chanh dây', price: 5000 },
    { name: 'Thạch dâu', price: 5000 },
    { name: 'Thạch trái cây', price: 5000 },
    { name: 'Thạch sương sáo', price: 5000 },
    { name: 'Thạch táo', price: 5000 },
    { name: 'Thạch trà xanh', price: 5000 },
    { name: 'Thạch bi táo', price: 5000 },
    { name: 'Thạch nho', price: 5000 },
    { name: 'Thạch dai dòn', price: 5000 },
    { name: 'Thạch cá', price: 5000 },
    { name: 'Pudding trứng', price: 5000 }
  ],
  flavors: [
    'Dâu', 'Nho', 'Vải', 'Kiwi', 'Táo', 'Đào', 'Xoài', 'Việt quất', 
    'Bạc hà', 'Ổi xá lị', 'Dưa lưới', 'Mật ong', 'Nhiệt đới', 
    'Mãng cầu', 'Đào dầm', 'Dưa hấu', 'Me / Chuối', 'Chanh dây', 
    'Sầu riêng', 'Phúc bồn tử'
  ],
  snackOptions: [
    'Sa tế siêu cay', 'Sốt me', 'Dẻo chấm muối nhuyễn', 
    'Xí muội', 'Bánh tráng tỏi', 'Phô mai cay'
  ]
};

// Trạng thái ứng dụng
let currentCategory = 'all';
let searchQuery = '';
let editMode = false;
let currentTargetItemId = '';

// Lấy các phần tử DOM
const categoriesContainer = document.getElementById('categories-container');
const menuItemsGrid = document.getElementById('menu-items-grid');
const searchInput = document.getElementById('search-input');
const editModeToggle = document.getElementById('edit-mode-toggle');
const imageUploader = document.getElementById('image-uploader');

// Hộp thoại Toast thông báo
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.innerText = message;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// Khởi tạo danh mục lọc
function initCategories() {
  categoriesContainer.innerHTML = MENU_DATA.categories.map(cat => `
    <button class="category-tab ${cat.id === currentCategory ? 'active' : ''}" data-id="${cat.id}">
      <span class="category-icon">${cat.icon}</span>
      <span class="category-name">${cat.name}</span>
    </button>
  `).join('');

  // Lắng nghe sự kiện click danh mục
  document.querySelectorAll('.category-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.category-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.id;
      renderMenu();
    });
  });
}

// Định dạng tiền tệ VND
function formatVND(amount) {
  return amount.toLocaleString('vi-VN') + 'đ';
}

// Lấy emoji tương ứng cho danh mục để làm hình minh họa mặc định
function getCategoryEmoji(catId) {
  const cat = MENU_DATA.categories.find(c => c.id === catId);
  return cat ? cat.icon : '🧋';
}

// Hàm render chính hiển thị danh sách món
function renderMenu() {
  menuItemsGrid.innerHTML = '';
  
  // 1. Trường hợp chọn riêng Topping
  if (currentCategory === 'topping') {
    renderToppingSection();
    return;
  }

  // 2. Lọc danh sách món ăn/uống thông thường
  let filteredItems = MENU_DATA.items;
  let isGlobalSearch = false;

  if (currentCategory !== 'all') {
    filteredItems = filteredItems.filter(item => item.categoryId === currentCategory);
  }

  // Lọc theo tìm kiếm
  if (searchQuery.trim() !== '') {
    const query = searchQuery.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    
    // Thử tìm trong danh mục hiện tại trước
    let tempFiltered = filteredItems.filter(item => {
      const nameNorm = item.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const descNorm = item.description.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return nameNorm.includes(query) || descNorm.includes(query);
    });

    // Nếu không tìm thấy món ở danh mục đang chọn và danh mục đang chọn khác 'all',
    // ta mở rộng tìm kiếm ra toàn bộ thực đơn
    if (tempFiltered.length === 0 && currentCategory !== 'all') {
      tempFiltered = MENU_DATA.items.filter(item => {
        const nameNorm = item.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const descNorm = item.description.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        return nameNorm.includes(query) || descNorm.includes(query);
      });
      if (tempFiltered.length > 0) {
        isGlobalSearch = true;
      }
    }
    filteredItems = tempFiltered;
  }

  // 3. Kiểm tra xem có khớp với Topping nào không (chỉ tìm kiếm khi có từ khóa)
  let matchingToppings = [];
  if (searchQuery.trim() !== '') {
    const query = searchQuery.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    matchingToppings = MENU_DATA.toppings.filter(t => {
      const nameNorm = t.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return nameNorm.includes(query);
    });
  }

  if (filteredItems.length === 0 && matchingToppings.length === 0) {
    menuItemsGrid.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <p>Không tìm thấy món uống hoặc topping nào phù hợp!</p>
      </div>
    `;
    return;
  }

  // Hiển thị thông báo nếu đang tìm kiếm toàn cục thay vì danh mục hiện tại
  if (isGlobalSearch) {
    const searchNotice = document.createElement('div');
    searchNotice.className = 'search-global-notice';
    searchNotice.innerHTML = `💡 Không có kết quả ở danh mục <strong>${getCategoryName(currentCategory)}</strong>. Dưới đây là kết quả từ mục khác:`;
    menuItemsGrid.appendChild(searchNotice);
  }

  // Hiển thị danh sách món ăn/uống
  if (filteredItems.length > 0) {
    const itemsContainer = document.createElement('div');
    itemsContainer.className = 'menu-items-list-container';
    itemsContainer.innerHTML = filteredItems.map(item => {
      const pricesHTML = Object.entries(item.prices).map(([size, price]) => `
        <div class="size-price-pill">
          <span class="size-label">${size}</span>
          <span class="price-val">${formatVND(price)}</span>
        </div>
      `).join('');

      let extraHTML = '';
      if (item.hasFlavors) {
        extraHTML = `
          <div class="extra-menu-details">
            <button class="toggle-flavors-btn" onclick="toggleExtraCollapse(this)">
              Xem danh sách 20 hương vị đồng giá <span>▼</span>
            </button>
            <div class="flavors-badges-grid collapse">
              ${MENU_DATA.flavors.map(f => `<span class="flavor-badge">${f}</span>`).join('')}
            </div>
          </div>
        `;
      }

      if (item.hasSnackOptions) {
        extraHTML = `
          <div class="extra-menu-details">
            <div class="snack-title">Các món ăn vặt đồng giá:</div>
            <div class="flavors-badges-grid">
              ${MENU_DATA.snackOptions.map(opt => `<span class="snack-badge">${opt}</span>`).join('')}
            </div>
          </div>
        `;
      }

      const savedImg = localStorage.getItem(`menu-img-${item.id}`);
      const hasSavedImg = !!savedImg;
      const imgStyle = hasSavedImg ? `background-image: url('${savedImg}'); background-size: cover; background-position: center;` : '';
      const imgClass = hasSavedImg ? '' : `default-gradient-${item.categoryId}`;

      const editOverlayHTML = editMode ? `
        <div class="image-edit-overlay" onclick="triggerImageUpload('${item.id}', event)">
          <div class="edit-camera-icon">📷</div>
          <span>Sửa ảnh</span>
        </div>
      ` : '';

      return `
        <div class="menu-card">
          <div class="menu-card-layout">
            <div class="menu-card-image ${imgClass}" style="${imgStyle}">
              ${!hasSavedImg ? `<span class="default-emoji">${getCategoryEmoji(item.categoryId)}</span>` : ''}
              ${editOverlayHTML}
            </div>
            
            <div class="menu-card-details">
              <div class="menu-card-header">
                <h3 class="menu-card-title">${item.name}</h3>
                <span class="category-tag-inline">${getCategoryName(item.categoryId)}</span>
              </div>
              <p class="menu-card-desc">${item.description}</p>
              <div class="prices-container">
                ${pricesHTML}
              </div>
              ${extraHTML}
            </div>
          </div>
        </div>
      `;
    }).join('');
    menuItemsGrid.appendChild(itemsContainer);
  }

  // 4. Hiển thị Toppings (nếu có topping khớp tìm kiếm, hoặc khi ở tab "Tất Cả" và không tìm kiếm)
  if (matchingToppings.length > 0 || (currentCategory === 'all' && searchQuery.trim() === '')) {
    const toppingsToRender = matchingToppings.length > 0 ? matchingToppings : MENU_DATA.toppings;
    
    const divider = document.createElement('div');
    divider.className = 'section-title-divider';
    divider.innerHTML = `<span>TOPPING NHÀ LÀM ${matchingToppings.length > 0 ? `TÌM THẤY (${matchingToppings.length})` : ''}</span>`;
    menuItemsGrid.appendChild(divider);
    
    const toppingWrapper = document.createElement('div');
    toppingWrapper.className = 'toppings-display-grid';
    toppingWrapper.innerHTML = toppingsToRender.map((t) => {
      const idx = MENU_DATA.toppings.findIndex(top => top.name === t.name);
      const savedImg = localStorage.getItem(`menu-img-topping-${idx}`);
      const hasSavedImg = !!savedImg;
      const imgStyle = hasSavedImg ? `background-image: url('${savedImg}'); background-size: cover; background-position: center;` : '';
      
      const editOverlayHTML = editMode ? `
        <div class="image-edit-overlay mini" onclick="triggerImageUpload('topping-${idx}', event)">
          <div class="edit-camera-icon">📷</div>
        </div>
      ` : '';

      const isPriced = t.name.toLowerCase().includes('phô mai tươi') || t.name.toLowerCase().includes('khúc bạch');

      return `
        <div class="topping-display-card highlight">
          <div class="topping-image-frame" style="${imgStyle}">
            ${!hasSavedImg ? `<span class="top-emoji">🍮</span>` : ''}
            ${editOverlayHTML}
          </div>
          <span class="top-name">${t.name}</span>
          ${isPriced ? `<span class="top-price">+${formatVND(t.price)}</span>` : ''}
        </div>
      `;
    }).join('');
    menuItemsGrid.appendChild(toppingWrapper);
  }
}

// Render riêng phần Topping
function renderToppingSection() {
  let filteredToppings = MENU_DATA.toppings;
  
  if (searchQuery.trim() !== '') {
    const query = searchQuery.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    filteredToppings = filteredToppings.filter(t => {
      const nameNorm = t.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return nameNorm.includes(query);
    });
  }

  if (filteredToppings.length === 0) {
    menuItemsGrid.innerHTML = `
      <div class="topping-header-info">
        <h3>🍮 Danh Sách Toppings Nhà Làm</h3>
        <p>Thêm toppings hấp dẫn vào thức uống (Riêng Phô mai tươi & Khúc bạch +5.000đ/loại).</p>
      </div>
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <p>Không tìm thấy topping nào phù hợp!</p>
      </div>
    `;
    return;
  }

  const toppingsHTML = filteredToppings.map((t) => {
    const idx = MENU_DATA.toppings.findIndex(top => top.name === t.name);
    const savedImg = localStorage.getItem(`menu-img-topping-${idx}`);
    const hasSavedImg = !!savedImg;
    const imgStyle = hasSavedImg ? `background-image: url('${savedImg}'); background-size: cover; background-position: center;` : '';
    
    const editOverlayHTML = editMode ? `
      <div class="image-edit-overlay" onclick="triggerImageUpload('topping-${idx}', event)">
        <div class="edit-camera-icon">📷</div>
        <span>Sửa</span>
      </div>
    ` : '';

    const isPriced = t.name.toLowerCase().includes('phô mai tươi') || t.name.toLowerCase().includes('khúc bạch');

    return `
      <div class="topping-display-card highlight padding-large">
        <div class="topping-image-frame large" style="${imgStyle}">
          ${!hasSavedImg ? `<span class="top-emoji-large">🍮</span>` : ''}
          ${editOverlayHTML}
        </div>
        <div class="topping-info-col">
          <span class="top-name-bold">${t.name}</span>
          ${isPriced ? `<span class="top-price-badge">+${formatVND(t.price)}</span>` : ''}
        </div>
      </div>
    `;
  }).join('');

  menuItemsGrid.innerHTML = `
    <div class="topping-header-info">
      <h3>🍮 Danh Sách Toppings Nhà Làm</h3>
      <p>Thêm toppings hấp dẫn vào thức uống (Riêng Phô mai tươi & Khúc bạch +5.000đ/loại).</p>
    </div>
    <div class="toppings-display-grid">
      ${toppingsHTML}
    </div>
  `;
}

// Helper lấy tên danh mục tiếng Việt
function getCategoryName(catId) {
  const cat = MENU_DATA.categories.find(c => c.id === catId);
  return cat ? cat.name : '';
}

// Trigger tải ảnh lên
window.triggerImageUpload = function(itemId, event) {
  event.stopPropagation();
  currentTargetItemId = itemId;
  imageUploader.click();
};

// Ẩn hiện danh sách hương vị
window.toggleExtraCollapse = function(btn) {
  const grid = btn.nextElementSibling;
  grid.classList.toggle('collapse');
  const span = btn.querySelector('span');
  if (grid.classList.contains('collapse')) {
    span.innerText = '▼';
  } else {
    span.innerText = '▲';
  }
};

// Khởi động trang
document.addEventListener('DOMContentLoaded', () => {
  initCategories();
  renderMenu();

  // Sự kiện nút gạt Chế độ sửa ảnh
  editModeToggle.addEventListener('change', (e) => {
    editMode = e.target.checked;
    renderMenu();
    if (editMode) {
      showToast('Đã bật chế độ sửa ảnh. Hãy nhấn biểu tượng máy ảnh trên món để tải ảnh lên!');
    } else {
      showToast('Đã tắt chế độ sửa ảnh.');
    }
  });

  // Sự kiện khi chọn tệp ảnh để tải lên
  imageUploader.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Vui lòng chọn tệp tin hình ảnh!');
      return;
    }

    // Đọc ảnh và đổi kích thước (để tối ưu localStorage dung lượng 5MB)
    const reader = new FileReader();
    reader.onload = function(evt) {
      const img = new Image();
      img.onload = function() {
        // Vẽ canvas để nén ảnh thành kích thước vuông 250x250px cho gọn nhẹ
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const size = 250;
        canvas.width = size;
        canvas.height = size;
        
        // Vẽ ảnh căn giữa, cắt vuông (crop)
        const scale = Math.max(size / img.width, size / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        const x = (size - w) / 2;
        const y = (size - h) / 2;
        
        ctx.drawImage(img, x, y, w, h);
        
        // Xuất Base64 dạng JPEG nén chất lượng 0.7
        try {
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
          localStorage.setItem(`menu-img-${currentTargetItemId}`, compressedBase64);
          showToast('Tải lên ảnh thành công!');
          renderMenu();
        } catch (error) {
          showToast('Ảnh quá lớn, vui lòng chọn ảnh khác nhẹ hơn!');
        }
      };
      img.src = evt.target.result;
    };
    reader.readAsDataURL(file);
    
    // Reset uploader để chọn lại cùng một ảnh lần sau nếu cần
    imageUploader.value = '';
  });

  // Tìm kiếm sự kiện
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderMenu();
  });

  // Nút xóa tìm kiếm
  const searchContainer = document.querySelector('.search-box-wrapper');
  const clearSearchBtn = document.createElement('span');
  clearSearchBtn.className = 'clear-search-btn';
  clearSearchBtn.innerHTML = '&times;';
  searchContainer.appendChild(clearSearchBtn);

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    renderMenu();
    clearSearchBtn.style.display = 'none';
  });

  searchInput.addEventListener('input', () => {
    if (searchInput.value !== '') {
      clearSearchBtn.style.display = 'block';
    } else {
      clearSearchBtn.style.display = 'none';
    }
  });
});
