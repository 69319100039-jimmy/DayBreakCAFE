document.addEventListener('DOMContentLoaded', () => {
    // 1. เปิด-ปิดเมนูบนมือถือ (Mobile Hamburger Menu)
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-links a');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // ปิดเมนูอัตโนมัติเมื่อคลิกเลือกลิงก์
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // 2. จัดการหน้าต่างสั่งซื้อ (Order Modal)
    const orderModal = document.getElementById('orderModal');
    const closeModalBtn = document.getElementById('closeModal');
    const orderButtons = document.querySelectorAll('.order-btn');
    const selectedProductText = document.getElementById('selectedProductText');
    const orderForm = document.getElementById('orderForm');

    orderButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const productName = btn.getAttribute('data-product');
            selectedProductText.textContent = `รายการที่เลือก: ${productName}`;
            orderModal.classList.add('active');
        });
    });

    // ปิดหน้าต่างเมื่อกดปุ่ม X หรือคลิกพื้นที่ด้านนอกกล่อง
    closeModalBtn.addEventListener('click', () => {
        orderModal.classList.remove('active');
    });

    orderModal.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            orderModal.classList.remove('active');
        }
    });

    // 3. แจ้งเตือนเมื่อส่งฟอร์มสั่งซื้อสำเร็จ
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const customerName = document.getElementById('customerName').value;
        const selectedItem = selectedProductText.textContent.replace('รายการที่เลือก: ', '');

        alert(`ขอบคุณคุณ ${customerName}!\nทางร้าน DAYBREAK ได้รับคำสั่งซื้อ "${selectedItem}" เรียบร้อยแล้ว เจ้าหน้าที่จะติดต่อกลับโดยเร็วที่สุดครับ`);

        orderForm.reset();
        orderModal.classList.remove('active');
    });
});