import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.aswa0ebuc {
  fill: var(--svg-color--000004, #000004);
}

.c0xyygbvy {
  stop-color: var(--svg-color--231f20, #231f20);
}

.fff_t0bxv {
  d: path("M14.39 10.78h1.6l-.39 1.96h1.42a2.8 2.8 0 0 1 1.85.47a1.6 1.6 0 0 1 .31 1.51l-.67 3.44h-1.62l.63-3.26a1 1 0 0 0-.08-.76a1 1 0 0 0-.8-.2h-1.27l-.82 4.23h-1.6Z");
}

.glgjng-xz {
  cx: 16px;
  cy: 16px;
  rx: 14px;
  ry: 7.37px;
}

.irf8jsb_m {
  stop-color: var(--svg-color--4c6b96, #4c6b96);
}

.pq061ka1x {
  d: path("M10.18 13.91a1.7 1.7 0 0 1 1.22.34a1.3 1.3 0 0 1 .14 1.16a2 2 0 0 1-.64 1.22a2.4 2.4 0 0 1-1.45.37h-.98l.6-3.09Zm-3.92 6.21h1.61l.38-1.96h1.4a5 5 0 0 0 1.48-.19a3 3 0 0 0 1.07-.64a3.2 3.2 0 0 0 1-1.8a2.3 2.3 0 0 0-.38-2.05a2.6 2.6 0 0 0-2.03-.74H7.7Z");
}

.sln81gb_v {
  cx: 16px;
  cy: 16px;
  fill: var(--svg-color--6280b6, #6280b6);
  rx: 13.45px;
  ry: 6.82px;
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}

.x_1mcfbzk {
  fill: var(--svg-color--fff, #fff);
  stroke: var(--svg-color--fff, #fff);
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--0-45px, 0.45px);
}

.zpmhv-b4u {
  fill: var(--svg-color--7a9edd, #7a9edd);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.zpri73opd {
  fill: var(--svg-color--7a9edd, #7a9edd);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="zpmhv-b4u"/><path class="zpri73opd"/><g transform="translate(8.571 13.304)scale(.71429)"><defs><radialGradient id="SVGg0IYsWuh" cx="10.41" cy="11.22" r="18.38" gradientUnits="userSpaceOnUse"><stop class="vc--wpv5i"/><stop offset=".5" class="irf8jsb_m"/><stop offset="1" class="c0xyygbvy"/></radialGradient></defs><ellipse fill="url(#SVGg0IYsWuh)" class="glgjng-xz"/><ellipse class="sln81gb_v"/><defs><g id="SVGQMddac5H"><path id="SVG6isrEclI" class="pq061ka1x"/><path class="fff_t0bxv"/><use x="12.55" href="#SVG6isrEclI"/></g></defs><use href="#SVGQMddac5H" class="x_1mcfbzk"/><use href="#SVGQMddac5H" class="aswa0ebuc"/></g>`,
		"fallback": "vscode-icons:folder-type-php-opened",
	});
}

export default Component;
