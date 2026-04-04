## Component Guides:

## Mục Lục

1. [Hiểu Cách Hoạt Động](#1-hiểu-cách-hoạt-động)
2. [Setup Bắt Buộc](#2-setup-bắt-buộc)
3. [Hai Cách Sử Dụng Component](#3-hai-cách-sử-dụng-component)
4. [Danh Sách Props "Lạ" — Giải Thích](#4-danh-sách-props-lạ--giải-thích)
5. [Chi Tiết Từng Component](#5-chi-tiết-từng-component)
   - [Navbar](#navbar)
   - [Logo](#logo)
   - [NavLink](#navlink)
   - [Footer](#footer)
   - [WorkCardComponent](#workcardcomponent)
   - [WorkItemProjectsPage](#workitemprojectspage)
   - [ServiceHomeComponent](#servicehomecomponent)
   - [ArchiveItemComponent](#archiveitemcomponent)
   - [SmoothScrollComponent](#smoothscrollcomponent)
   - [Tab](#tab)
   - [UnderlineLink](#underlinelink)
   - [ClockComponent](#clockcomponent)
   - [AssistanceMessage](#assistancemessage)
6. [Ví Dụ Trang Hoàn Chỉnh](#6-ví-dụ-trang-hoàn-chỉnh)
7. [Lưu Ý Quan Trọng](#7-lưu-ý-quan-trọng)

---

## 1. Hiểu Cách Hoạt Động

- **Props có tên lạ** như `L6R7y2TaL`, `S2S3oVbI8`, `quCsUw_5F` — đây là internal prop ID từ Framer. Nhưng mỗi component đều có **alias thân thiện** như `title`, `link`, `subtitle` được map vào các ID đó.
- **Import từ `./framer/`** thay vì `@/components/` như React thông thường.
- **`.Responsive`** là variant tự động đổi layout theo breakpoint.

---

## 2. Setup Bắt Buộc

### Import CSS

Dòng này **phải** có ở đầu `App.tsx` (hoặc file entry point của bạn), trước tất cả component:

```tsx
import "./framer/styles.css";
```

File `styles.css` này chứa toàn bộ CSS variables, font declarations, và reset styles cần thiết. **Thiếu nó, toàn bộ component sẽ render sai hoặc không hiển thị.**

### Background Color

Các component dùng màu nền tối (`rgb(15, 15, 15)`). Thêm class vào wrapper ngoài cùng:

```tsx
<div className='min-h-screen bg-[rgb(15,15,15)]'>{/* components */}</div>
```

---

## 3. Hai Cách Sử Dụng Component

### Cách 1: Component Thường (Fixed variant)

Bạn tự chỉ định variant muốn dùng, không tự động đổi theo màn hình:

```tsx
import NavbarFramerComponent from "./framer/navbar";

<NavbarFramerComponent variant='Desktop With Background' />;
```

### Cách 2: `.Responsive` (Tự động responsive — **khuyên dùng**)

Component tự động chọn variant phù hợp dựa theo breakpoint màn hình:

```tsx
import NavbarFramerComponent from "./framer/navbar";

<NavbarFramerComponent.Responsive />;
```

Breakpoints của Unframer:

| Tên    | Min width |
| ------ | --------- |
| `base` | 0px       |
| `sm`   | 320px     |
| `md`   | 768px     |
| `lg`   | 960px     |
| `xl`   | 1200px    |
| `2xl`  | 1536px    |

Bạn có thể override variant cho từng breakpoint thông qua prop `variants`:

```tsx
<NavbarFramerComponent.Responsive
  variants={{
    base: "Tablet / Mobile Closed",
    xl: "Desktop Transparent",
  }}
/>
```

---

## 4. Danh Sách Props "Lạ" — Giải Thích

| Ví dụ Alias prop | Ví dụ Internal ID                                   | Dùng cái nào?     |
| ---------------- | --------------------------------------------------- | ----------------- |
| `title`          | `mXpY5N3RA`                                         | Dùng `title`      |
| `link`           | `gFmsDu1G9`                                         | Dùng `link`       |
| `subtitle`       | `S2S3oVbI8` hoặc dùng internal ID trong App.tsx mẫu | Dùng `subtitle`   |
| `variant`        | `"hOf6lSSOE"`                                       | Dùng `"Inactive"` |

---

## 5. Chi Tiết Từng Component

## Navbar

Site navigation bar with four layout/state variants. Includes the Logo, nav links, and a ClockComponent. On mobile, supports open/closed toggle states. The `Responsive` variant auto-switches between `Tablet / Mobile Closed` (base) and `Desktop With Background` (xl).

**Requirements:** `unframer` package, keep the `chunks/` folder in the same directory as the component file.

### Props

| Prop               | Type                                                                                                       | Default                     | Description                                                    |
| ------------------ | ---------------------------------------------------------------------------------------------------------- | --------------------------- | -------------------------------------------------------------- |
| `variant`          | `'Desktop With Background' \| 'Desktop Transparent' \| 'Tablet / Mobile Open' \| 'Tablet / Mobile Closed'` | `'Desktop With Background'` | Layout and state variant                                       |
| `paddingContainer` | `string`                                                                                                   | `"20px"`                    | Padding around the inner nav container (CSS padding shorthand) |
| `style`            | `React.CSSProperties`                                                                                      | —                           | Inline style for the container                                 |
| `className`        | `string`                                                                                                   | —                           | Additional CSS class                                           |
| `layoutId`         | `string`                                                                                                   | auto                        | Framer Motion shared layout ID                                 |
| `locale`           | `string`                                                                                                   | `""`                        | Locale code for i18n                                           |

> **Note:** Nav links are hardcoded. The open/closed mobile toggle is managed internally via variant state. To control it externally, switch between `Tablet / Mobile Open` and `Tablet / Mobile Closed` variants.

### Usage

```jsx
import Navbar from './navbar'

// Desktop with solid background
<Navbar variant="Desktop With Background" />

// Desktop transparent (e.g. over hero)
<Navbar variant="Desktop Transparent" />

// Mobile — closed state
<Navbar variant="Tablet / Mobile Closed" />

// Custom padding
<Navbar variant="Desktop With Background" paddingContainer="20px 40px" />

// Responsive (auto-switches at breakpoints)
<Navbar.Responsive />
```

---

## Logo

Displays the site logo with two layout variants. The `Responsive` variant automatically switches from `Default` on `xl` breakpoints down to `Tablet / Mobile` on smaller screens.

**Requirements:** `unframer` package, keep the `chunks/` folder in the same directory as the component file.

### Props

| Prop        | Type                             | Default     | Description                                                                      |
| ----------- | -------------------------------- | ----------- | -------------------------------------------------------------------------------- |
| `variant`   | `'Default' \| 'Tablet / Mobile'` | `'Default'` | Layout variant. `Responsive` uses `Default` at `xl`, `Tablet / Mobile` at `base` |
| `style`     | `React.CSSProperties`            | —           | Inline style for the container                                                   |
| `className` | `string`                         | —           | Additional CSS class                                                             |
| `layoutId`  | `string`                         | auto        | Framer Motion shared layout ID                                                   |
| `locale`    | `string`                         | `""`        | Locale code for i18n                                                             |

> **Note:** Logo content is hardcoded in the source. To change the logo image or text, edit the source file directly.

### Usage

```jsx
import Logo from './logo'

// Default
<Logo variant="Default" />

// Tablet / Mobile layout
<Logo variant="Tablet / Mobile" />

// Responsive (auto-switches at breakpoints)
<Logo.Responsive />
```

---

## NavLink

A single navigation link with desktop and mobile layout variants. Supports custom label, URL, click callback, and open-in-new-tab. The `Responsive` variant uses `Mobile` at `base` and `Default` at `xl`.

**Requirements:** `unframer` package, keep the `chunks/` folder in the same directory as the component file.

### Props

| Prop        | Type                    | Default     | Description                       |
| ----------- | ----------------------- | ----------- | --------------------------------- |
| `variant`   | `'Default' \| 'Mobile'` | `'Default'` | Layout variant                    |
| `linkText`  | `string`                | —           | Label text displayed for the link |
| `link`      | `string`                | —           | URL the link navigates to         |
| `newTab`    | `boolean`               | —           | Open link in a new tab            |
| `click`     | `Function`              | —           | Callback fired on click           |
| `style`     | `React.CSSProperties`   | —           | Inline style for the container    |
| `className` | `string`                | —           | Additional CSS class              |
| `layoutId`  | `string`                | auto        | Framer Motion shared layout ID    |
| `locale`    | `string`                | `""`        | Locale code for i18n              |

### Usage

```jsx
import NavLink from './nav-link'

// Basic link
<NavLink linkText="Work" link="/work" />

// Open in new tab
<NavLink linkText="Resume" link="/resume.pdf" newTab={true} />

// With click callback
<NavLink linkText="Contact" link="/contact" click={() => console.log('clicked')} />

// Mobile variant
<NavLink variant="Mobile" linkText="About" link="/about" />

// Responsive (auto-switches at breakpoints)
<NavLink.Responsive linkText="Work" link="/work" />
```

---

## Footer

Site footer with navigation links, a contact link toggle, and an auto-generated copyright year. Supports three responsive layout variants.

**Requirements:** `unframer` package, keep the `chunks/` folder in the same directory as the component file.

### Props

| Prop                 | Type                               | Default     | Description                                                          |
| -------------------- | ---------------------------------- | ----------- | -------------------------------------------------------------------- |
| `variant`            | `'Desktop' \| 'Tablet' \| 'Phone'` | `'Desktop'` | Layout variant. Desktop = 1200px wide, Phone = stacked column layout |
| `contactLinkVisible` | `boolean`                          | `true`      | Show or hide the contact link in the nav                             |
| `style`              | `React.CSSProperties`              | —           | Inline style for the container                                       |
| `className`          | `string`                           | —           | Additional CSS class                                                 |
| `layoutId`           | `string`                           | auto        | Framer Motion shared layout ID                                       |
| `locale`             | `string`                           | `""`        | Locale code for i18n                                                 |

> **Note:** Navigation links and copyright text are hardcoded. The copyright year is auto-generated via `new Date().getFullYear()`. To change link labels or URLs, edit the source file directly.

### Usage

```jsx
import Footer from './footer'

// Desktop (default)
<Footer variant="Desktop" contactLinkVisible={true} />

// Hide contact link
<Footer variant="Desktop" contactLinkVisible={false} />

// Mobile layout
<Footer variant="Phone" />

// Responsive variant (auto-switches layout by breakpoint)
<Footer.Responsive contactLinkVisible={true} />
```

---

## WorkCardComponent

A portfolio work card with a thumbnail image, optional video, title, subtitle, and a link. Supports toggling between video and image display, and showing/hiding the subtitle. Default size is 374×531px.

**Requirements:** `unframer` package, keep the `chunks/` folder in the same directory as the component file.

### Props

| Prop              | Type                                             | Default                                         | Description                                         |
| ----------------- | ------------------------------------------------ | ----------------------------------------------- | --------------------------------------------------- |
| `variant`         | `'Default' \| 'Tablet / Mobile'`                 | `'Default'`                                     | Layout variant                                      |
| `title`           | `string`                                         | `"Casa Nomad"`                                  | Project title                                       |
| `subtitle`        | `string`                                         | `"Weaving Artisan Stories into a Global Brand"` | Project subtitle                                    |
| `subtitleVisible` | `boolean`                                        | `true`                                          | Show or hide the subtitle                           |
| `thumbnailImage`  | `{ src: string, srcSet?: string, alt?: string }` | —                                               | Static thumbnail image                              |
| `videoFile`       | `string`                                         | —                                               | URL of the `.mp4` video file                        |
| `videoPoster`     | `{ src: string, srcSet?: string, alt?: string }` | —                                               | Poster image shown before the video loads           |
| `videoVisible`    | `boolean`                                        | `false`                                         | `true` → show video, `false` → show thumbnail image |
| `link`            | `string`                                         | —                                               | URL the card navigates to on click                  |
| `style`           | `React.CSSProperties`                            | —                                               | Inline style for the container                      |
| `className`       | `string`                                         | —                                               | Additional CSS class                                |
| `layoutId`        | `string`                                         | auto                                            | Framer Motion shared layout ID                      |
| `locale`          | `string`                                         | `""`                                            | Locale code for i18n                                |

### Usage

```jsx
import WorkCardComponent from './work-card-component'

// Image only
<WorkCardComponent
  title="Casa Nomad"
  subtitle="Weaving Artisan Stories into a Global Brand"
  thumbnailImage={{ src: "/images/casa-nomad.jpg", alt: "Casa Nomad" }}
  link="/work/casa-nomad"
/>

// With video
<WorkCardComponent
  title="Motion Reel"
  videoFile="/videos/reel.mp4"
  videoPoster={{ src: "/images/reel-poster.jpg", alt: "Reel" }}
  videoVisible={true}
  link="/work/reel"
/>

// Hide subtitle
<WorkCardComponent
  title="Branding"
  subtitleVisible={false}
  thumbnailImage={{ src: "/images/brand.jpg", alt: "Branding" }}
  link="/work/branding"
/>

// Responsive variant
<WorkCardComponent.Responsive
  title="Casa Nomad"
  thumbnailImage={{ src: "/images/casa-nomad.jpg", alt: "Casa Nomad" }}
  link="/work/casa-nomad"
/>
```

---

## WorkItemProjectsPage

A work item card for the Projects page. Similar to `WorkCardComponent` but includes a `services2` collection reference and an explicit `Hover` variant state. Default size is 463×579px.

**Requirements:** `unframer` package, keep the `chunks/` folder in the same directory as the component file.

### Props

| Prop           | Type                                             | Default        | Description                                                    |
| -------------- | ------------------------------------------------ | -------------- | -------------------------------------------------------------- |
| `variant`      | `'Default' \| 'Hover' \| 'Tablet / Mobile'`      | `'Default'`    | Display state. `Hover` triggers the hover animation explicitly |
| `title`        | `string`                                         | `"Casa Nomad"` | Project title                                                  |
| `image`        | `{ src: string, srcSet?: string, alt?: string }` | —              | Static thumbnail image                                         |
| `videoFile`    | `string`                                         | —              | URL of the `.mp4` video file                                   |
| `videoPoster`  | `{ src: string, srcSet?: string, alt?: string }` | —              | Poster image shown before video loads                          |
| `videoVisible` | `boolean`                                        | `false`        | `true` → show video, `false` → show image                      |
| `services2`    | `any[]`                                          | `[]`           | Collection reference array for service tags (Framer CMS data)  |
| `link`         | `string`                                         | —              | URL the card navigates to on click                             |
| `style`        | `React.CSSProperties`                            | —              | Inline style for the container                                 |
| `className`    | `string`                                         | —              | Additional CSS class                                           |
| `layoutId`     | `string`                                         | auto           | Framer Motion shared layout ID                                 |
| `locale`       | `string`                                         | `""`           | Locale code for i18n                                           |

> **Note:** `services2` uses Framer's `MultiCollectionReference` type and is designed for Framer CMS. Outside Framer, pass a plain array or leave empty.

### Usage

```jsx
import WorkItemProjectsPage from './work-item-projects-page'

// Image only
<WorkItemProjectsPage
  title="Casa Nomad"
  image={{ src: "/images/casa-nomad.jpg", alt: "Casa Nomad" }}
  link="/work/casa-nomad"
/>

// With video
<WorkItemProjectsPage
  title="Motion Reel"
  videoFile="/videos/reel.mp4"
  videoPoster={{ src: "/images/poster.jpg", alt: "Reel" }}
  videoVisible={true}
  link="/work/reel"
/>

// Explicit hover state
<WorkItemProjectsPage variant="Hover" title="Casa Nomad" image={{ src: "/images/casa-nomad.jpg" }} />

// Responsive variant
<WorkItemProjectsPage.Responsive title="Casa Nomad" image={{ src: "/images/casa-nomad.jpg" }} link="/work/casa-nomad" />
```

---

## ServiceHomeComponent

Displays a service card with an image, title, and description. Has active/inactive hover states and mobile open/closed variants. The `Responsive` variant uses `Tablet / Mobile Closed` at `base` and `Inactive` at `xl`. Renders client-side only (`isClient` guard).

**Requirements:** `unframer` package, keep the `chunks/` folder in the same directory as the component file.

### Props

| Prop          | Type                                                                           | Default             | Description                                                    |
| ------------- | ------------------------------------------------------------------------------ | ------------------- | -------------------------------------------------------------- |
| `variant`     | `'Active' \| 'Inactive' \| 'Tablet / Mobile Open' \| 'Tablet / Mobile Closed'` | `'Active'`          | Display state. `Active` = hover/expanded, `Inactive` = default |
| `title`       | `string`                                                                       | `"Art Direction"`   | Service title                                                  |
| `description` | `string`                                                                       | (long default text) | Service description, supports multiline                        |
| `image`       | `{ src: string, srcSet?: string, alt?: string }`                               | —                   | Service image                                                  |
| `style`       | `React.CSSProperties`                                                          | —                   | Inline style for the container                                 |
| `className`   | `string`                                                                       | —                   | Additional CSS class                                           |
| `layoutId`    | `string`                                                                       | auto                | Framer Motion shared layout ID                                 |
| `locale`      | `string`                                                                       | `""`                | Locale code for i18n                                           |

### Usage

```jsx
import ServiceHomeComponent from './service-home-component'

// Basic
<ServiceHomeComponent
  title="Branding"
  description="We craft distinctive brand identities."
  image={{ src: "/images/branding.jpg", alt: "Branding" }}
/>

// Inactive (default resting state)
<ServiceHomeComponent
  variant="Inactive"
  title="Motion"
  description="Bringing ideas to life through animation."
  image={{ src: "/images/motion.jpg", alt: "Motion" }}
/>

// Responsive (auto-switches at breakpoints, client-side only)
<ServiceHomeComponent.Responsive
  title="Photography"
  description="Visual storytelling through the lens."
  image={{ src: "/images/photo.jpg", alt: "Photography" }}
/>
```

---

## ArchiveItemComponent

Displays an archive item with a video or static image and a title. Supports hover animation (brightness) and click callbacks.

**Requirements:** `unframer` package, keep the `chunks/` folder in the same directory as the component file.

### Props

| Prop           | Type                                             | Default    | Description                                       |
| -------------- | ------------------------------------------------ | ---------- | ------------------------------------------------- |
| `title`        | `string`                                         | `"009"`    | Title displayed below the media                   |
| `video`        | `string`                                         | Framer URL | URL of the `.mp4` file — auto plays, loops, muted |
| `image`        | `{ src: string, srcSet?: string, alt?: string }` | —          | Static image, shown when `videoVisible=false`     |
| `videoVisible` | `boolean`                                        | `true`     | `true` → video, `false` → image                   |
| `videoOverlay` | `Function`                                       | —          | Callback on video click. Return `false` to cancel |
| `imageOverlay` | `Function`                                       | —          | Callback on image click. Return `false` to cancel |
| `style`        | `React.CSSProperties`                            | —          | Inline style for the container                    |
| `className`    | `string`                                         | —          | Additional CSS class                              |
| `layoutId`     | `string`                                         | auto       | Framer Motion shared layout ID                    |
| `locale`       | `string`                                         | `""`       | Locale code for i18n                              |

### Usage

```jsx
// Show video
<ArchiveItem title="Project 001" video="/video.mp4" videoVisible={true} />

// Show image
<ArchiveItem title="Project 002" image={{ src: "/cover.jpg", alt: "cover" }} videoVisible={false} />

// With click handler
<ArchiveItem title="Project 003" video="/video.mp4" videoOverlay={() => router.push('/003')} />

// Responsive variant
<ArchiveItem.Responsive title="Project 004" video="/video.mp4" />
```

---

## SmoothScrollComponent

A wrapper component powered by [Lenis](https://github.com/darkroomengineering/lenis) (v1.3.17) that adds smooth scrolling to its children. Smooth intensity is ignored on mobile devices.

**Requirements:** `unframer` package, keep the `chunks/` folder in the same directory as the component file.

### Props

| Prop        | Type                  | Default | Description                       |
| ----------- | --------------------- | ------- | --------------------------------- |
| `children`  | `React.ReactNode`     | —       | Content to apply smooth scroll to |
| `style`     | `React.CSSProperties` | —       | Inline style for the container    |
| `className` | `string`              | —       | Additional CSS class              |
| `layoutId`  | `string`              | auto    | Framer Motion shared layout ID    |
| `locale`    | `string`              | `""`    | Locale code for i18n              |

> **Note:** The inner Lenis instance is preconfigured with `smooth=true`, `intensity=12`, `infinite=false`, `orientation="vertical"`. These values are hardcoded in the wrapper. To customize them, edit the source file directly.

### Usage

```jsx
import SmoothScrollComponent from './smooth-scroll-component'

// Wrap your page content
<SmoothScrollComponent>
  <main>
    <HeroSection />
    <AboutSection />
    <Footer />
  </main>
</SmoothScrollComponent>

// With custom style
<SmoothScrollComponent style={{ width: '100%' }}>
  <PageContent />
</SmoothScrollComponent>
```

---

## Tab

A single filter/category tab with active and inactive states. Shows a bottom border when active, turns white on hover. Supports a click callback. The `Responsive` variant defaults to `Active` at all breakpoints.

**Requirements:** `unframer` package, keep the `chunks/` folder in the same directory as the component file.

### Props

| Prop        | Type                     | Default      | Description                                                   |
| ----------- | ------------------------ | ------------ | ------------------------------------------------------------- |
| `variant`   | `'Inactive' \| 'Active'` | `'Inactive'` | Display state. `Active` shows a white bottom border underline |
| `title`     | `string`                 | `"Category"` | Label text of the tab                                         |
| `click`     | `Function`               | —            | Callback fired on tap/click                                   |
| `style`     | `React.CSSProperties`    | —            | Inline style for the container                                |
| `className` | `string`                 | —            | Additional CSS class                                          |
| `layoutId`  | `string`                 | auto         | Framer Motion shared layout ID                                |
| `locale`    | `string`                 | `""`         | Locale code for i18n                                          |

### Usage

```jsx
import Tab from './tab'

// Inactive (default)
<Tab title="All" />

// Active
<Tab variant="Active" title="Branding" />

// With click handler (e.g. controlled tab group)
<Tab
  title="Motion"
  variant={selected === 'motion' ? 'Active' : 'Inactive'}
  click={() => setSelected('motion')}
/>

// Responsive variant
<Tab.Responsive title="Photography" />
```

---

## UnderlineLink

A text link with two states: `Default` (gray, no underline) and `Active` (white, with bottom border underline). Hover animates text color. The `Responsive` variant defaults to `Active` at all breakpoints.

**Requirements:** `unframer` package, keep the `chunks/` folder in the same directory as the component file.

### Props

| Prop        | Type                    | Default         | Description                                                                   |
| ----------- | ----------------------- | --------------- | ----------------------------------------------------------------------------- |
| `variant`   | `'Default' \| 'Active'` | `'Default'`     | `Default` = gray text, no underline. `Active` = white text with bottom border |
| `text`      | `string`                | `"See project"` | Link label text                                                               |
| `link`      | `string`                | —               | URL the link navigates to                                                     |
| `style`     | `React.CSSProperties`   | —               | Inline style for the container                                                |
| `className` | `string`                | —               | Additional CSS class                                                          |
| `layoutId`  | `string`                | auto            | Framer Motion shared layout ID                                                |
| `locale`    | `string`                | `""`            | Locale code for i18n                                                          |

### Usage

```jsx
import UnderlineLink from './underline-link'

// Default state
<UnderlineLink text="See project" link="/projects/001" />

// Active state (white + underline)
<UnderlineLink variant="Active" text="View case study" link="/case-study" />

// Responsive variant
<UnderlineLink.Responsive text="See project" link="/projects/001" />
```

---

## ClockComponent

Displays a live clock or date for a given timezone. Supports 12/24-hour format, date-only or datetime display, leading zeros, seconds, and custom prefix/suffix text.

**Requirements:** `unframer` package, keep the `chunks/` folder in the same directory as the component file.

### Props

| Prop          | Type                                | Default  | Description                                                 |
| ------------- | ----------------------------------- | -------- | ----------------------------------------------------------- |
| `timezone`    | `string` (enum)                     | —        | Timezone to display. See supported values below             |
| `customTZ`    | `boolean`                           | —        | Enable custom timezone input                                |
| `format`      | `'Time' \| 'Date' \| 'Date + Time'` | `'Time'` | Display format                                              |
| `_12Hour`     | `boolean`                           | —        | Use 12-hour clock (AM/PM) instead of 24-hour                |
| `leadingZero` | `boolean`                           | —        | Pad hours with a leading zero (e.g. `09:05`)                |
| `seconds`     | `boolean`                           | —        | Show seconds                                                |
| `prefix`      | `string`                            | —        | Text prepended before the time/date                         |
| `suffix`      | `string`                            | —        | Text appended after the time/date                           |
| `locale`      | `string`                            | —        | Locale code for date formatting (e.g. `"en-US"`, `"ja-JP"`) |
| `style`       | `React.CSSProperties`               | —        | Inline style for the container                              |
| `className`   | `string`                            | —        | Additional CSS class                                        |
| `layoutId`    | `string`                            | auto     | Framer Motion shared layout ID                              |

**Supported `timezone` values:**
`New York (ET)` · `Chicago (CT)` · `Denver (MT)` · `Los Angeles (PT)` · `Anchorage (AKT)` · `Honolulu (HT)` · `Toronto (ET)` · `Vancouver (PT)` · `Mexico City (CST)` · `São Paulo (BRT)` · `Buenos Aires (ART)` · `London (GMT/BST)` · `Paris (CET)` · `Berlin (CET)` · `Amsterdam (CET)` · `Madrid (CET)` · `Rome (CET)` · `Stockholm (CET)` · `Moscow (MSK)` · `Istanbul (TRT)` · `Cairo (EET)` · `Johannesburg (SAST)` · `Lagos (WAT)` · `Dubai (GST)` · `Kolkata (IST)` · `Bangkok (ICT)` · `Singapore (SGT)` · `Shanghai (CST)` · `Tokyo (JST)` · `Seoul (KST)` · `Hong Kong (HKT)` · `Sydney (AEST)` · `Melbourne (AEST)` · `Auckland (NZST)` · `UTC`

### Usage

```jsx
import ClockComponent from './clock-component'

// Basic clock — New York time
<ClockComponent timezone="New York (ET)" format="Time" />

// 12-hour with seconds and leading zero
<ClockComponent timezone="Tokyo (JST)" format="Time" _12Hour={true} seconds={true} leadingZero={true} />

// Date + Time with prefix
<ClockComponent timezone="London (GMT/BST)" format="Date + Time" prefix="Local time: " />

// Responsive variant
<ClockComponent.Responsive timezone="UTC" format="Date" />
```

---

## AssistanceMessage

A static display component that renders a hardcoded assistance message with an email contact. No configurable content props — text is baked into the component.

**Requirements:** `unframer` package, keep the `chunks/` folder in the same directory as the component file.

### Props

| Prop        | Type                  | Default | Description                    |
| ----------- | --------------------- | ------- | ------------------------------ |
| `style`     | `React.CSSProperties` | —       | Inline style for the container |
| `className` | `string`              | —       | Additional CSS class           |
| `id`        | `string`              | —       | HTML id attribute              |
| `layoutId`  | `string`              | auto    | Framer Motion shared layout ID |
| `locale`    | `string`              | `""`    | Locale code for i18n           |

> **Note:** This component has no content props. The message text (`"Need assistance with this template?"` / `"Email me: ludovic@minimum.supply"`) is hardcoded. To customize it, edit the source file directly.

### Usage

```jsx
import AssistanceMessage from './assistance-message'

// Basic
<AssistanceMessage />

// With custom style
<AssistanceMessage style={{ backgroundColor: '#f5f5f5' }} />

// Responsive variant
<AssistanceMessage.Responsive />
```

---

## 6. Ví Dụ Trang Hoàn Chỉnh

### Trang Chủ (`App.tsx`)

```tsx
import "./framer/styles.css";

import NavbarFramerComponent from "./framer/navbar";
import SmoothScrollComponentFramerComponent from "./framer/smooth-scroll-component";
import WorkCardComponentFramerComponent from "./framer/work-card-component";
import ServiceHomeComponentFramerComponent from "./framer/service-home-component";
import UnderlineLinkFramerComponent from "./framer/underline-link";
import FooterFramerComponent from "./framer/footer";

export default function HomePage() {
  return (
    <div className='flex flex-col items-center bg-[rgb(15,15,15)] min-h-screen'>
      {/* Navigation */}
      <NavbarFramerComponent.Responsive />

      {/* Smooth scroll effect */}
      <SmoothScrollComponentFramerComponent.Responsive />

      {/* Work cards */}
      <WorkCardComponentFramerComponent.Responsive
        title='Nopal — Brand Identity'
        subtitle='Designing the future of sustainable agriculture'
        subtitleVisible={true}
        link='/works/nopal'
        thumbnailImage={{
          src: "/images/nopal.jpg",
          alt: "Nopal project",
        }}
        videoVisible={false}
      />

      <WorkCardComponentFramerComponent.Responsive
        title='Motion Reel 2024'
        subtitleVisible={false}
        link='/works/reel'
        videoFile='https://example.com/reel.mp4'
        videoPoster={{ src: "/images/reel-poster.jpg", alt: "" }}
        videoVisible={true}
      />

      {/* Services section */}
      <ServiceHomeComponentFramerComponent.Responsive
        title='Art Direction'
        description="I provide creative leadership to ensure your brand's visuals align beautifully with your identity."
      />
      <ServiceHomeComponentFramerComponent.Responsive
        title='Brand Identity'
        description='From logo to full brand guidelines, I craft cohesive visual systems that stand the test of time.'
      />
      <ServiceHomeComponentFramerComponent.Responsive
        title='Web Design'
        description='Custom website designs built with attention to detail and optimised for conversion.'
      />

      {/* CTA */}
      <UnderlineLinkFramerComponent.Responsive
        text='See all works'
        link='/works'
      />

      {/* Footer */}
      <FooterFramerComponent.Responsive contactLinkVisible={true} />
    </div>
  );
}
```

### Trang Projects (`WorksPage.tsx`)

```tsx
import "./framer/styles.css";
import { useState } from "react";

import NavbarFramerComponent from "./framer/navbar";
import TabFramerComponent from "./framer/tab";
import WorkItemProjectsPageFramerComponent from "./framer/work-item-projects-page";
import FooterFramerComponent from "./framer/footer";

const projects = [
  {
    id: "nopal",
    title: "Nopal — Brand Identity",
    category: "branding",
    link: "/works/nopal",
    image: { src: "/images/nopal.jpg", alt: "Nopal" },
  },
  {
    id: "motion-reel",
    title: "Motion Reel 2024",
    category: "motion",
    link: "/works/motion-reel",
    image: { src: "/images/reel.jpg", alt: "Reel" },
    videoFile: "https://example.com/reel-preview.mp4",
    videoPoster: { src: "/images/reel-poster.jpg", alt: "" },
  },
];

const tabs = ["All", "Branding", "Motion", "Photography"];

export default function WorksPage() {
  const [activeTab, setActiveTab] = useState("All");

  const filtered = projects.filter(
    (p) => activeTab === "All" || p.category === activeTab.toLowerCase(),
  );

  return (
    <div className='flex flex-col items-center bg-[rgb(15,15,15)] min-h-screen'>
      <NavbarFramerComponent.Responsive />

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: "16px", padding: "24px 0" }}>
        {tabs.map((tab) => (
          <TabFramerComponent
            key={tab}
            title={tab}
            variant={activeTab === tab ? "Active" : "Inactive"}
            click={() => setActiveTab(tab)}
          />
        ))}
      </div>

      {/* Project list */}
      {filtered.map((project) => (
        <WorkItemProjectsPageFramerComponent.Responsive
          key={project.id}
          title={project.title}
          link={project.link}
          image={project.image}
          videoFile={project.videoFile}
          videoPoster={project.videoPoster}
          videoVisible={!!project.videoFile}
        />
      ))}

      <FooterFramerComponent.Responsive />
    </div>
  );
}
```

---

## 7. Lưu Ý Quan Trọng

### Không chỉnh sửa file trong `src/framer/`

Tất cả file trong thư mục `src/framer/` (kể cả file trong `chunks/`) đều do Unframer tự generate. Nếu bạn chỉnh sửa tay, khi chạy `npm run framer` để sync từ Framer thì mọi thay đổi sẽ bị **ghi đè**.

Muốn thay đổi nội dung → sửa trực tiếp trong Framer → chạy `npm run framer` để sync lại.

### Về props `onChange`

Một số props có dạng `onXxxChange` (ví dụ `onS2S3oVbI8Change`, `ono4DUUEfPBCHange`) — đây là **change event handlers** từ Framer. Trong hầu hết trường hợp bạn **không cần dùng** chúng. Chúng chỉ cần thiết nếu bạn muốn react lại khi giá trị prop thay đổi nội bộ bởi Framer animations.

### Responsive vs Fixed

Luôn ưu tiên dùng `.Responsive` cho các component có nhiều breakpoint. Chỉ dùng component thẳng (không `.Responsive`) khi bạn muốn **lock cứng một variant** bất kể màn hình.

### Image Props

Các prop nhận object `{ src, srcSet?, alt? }` (không phải string URL). Ví dụ:

```tsx
// ✅ Đúng
thumbnailImage={{ src: "/images/photo.jpg", alt: "Photo" }}

// ❌ Sai
thumbnailImage="/images/photo.jpg"
```

### Sync từ Framer

Khi bạn thay đổi nội dung, màu sắc, font trong Framer:

```bash
npm run framer
```

Lệnh này sẽ pull các thay đổi mới nhất và update lại các file trong `src/framer/`.
