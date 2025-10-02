# Device Dashboard

Ứng dụng **Device Dashboard** dùng Capacitor + React hiển thị thông tin thiết bị, trạng thái mạng và phiên làm việc.

![Demo](demo.png)

---

## Tính năng

- Hiển thị thông tin thiết bị:
  - Model
  - Hệ điều hành (OS)
  - Phiên bản app
- Kiểm tra trạng thái mạng hiện tại
- Sinh **Session ID** ngẫu nhiên cho mỗi phiên
- Giao diện web + Android (capacitor)

---

## Công nghệ sử dụng

- **React + TypeScript**
- **Capacitor**:
  - `@capacitor/device` – lấy thông tin thiết bị
  - `@capacitor/network` – trạng thái mạng
- **Vite** – bundler
- **TailwindCSS** – UI

---

## Cài đặt

1. Clone project:

```bash
git clone <repository-url>
cd device-dashboard
