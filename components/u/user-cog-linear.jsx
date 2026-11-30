import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.ky_etpbbw {
  d: path("M14.2402 18.9818V19.2401C14.2402 20.0036 14.2402 20.3854 14.4172 20.6998C14.5942 21.0143 14.9165 21.2051 15.5612 21.5869L15.7792 21.7161C16.4239 22.0978 16.7463 22.2887 17.1002 22.2887C17.4541 22.2887 17.7765 22.0978 18.4212 21.7161L18.6392 21.5869C19.2839 21.2051 19.6063 21.0143 19.7832 20.6998C19.9602 20.3854 19.9602 20.0036 19.9602 19.2401V18.9818C19.9602 18.2182 19.9602 17.8365 19.7832 17.5221C19.6063 17.2076 19.2839 17.0167 18.6392 16.6349L18.4212 16.5058C17.7765 16.124 17.4541 15.9331 17.1002 15.9331C16.7463 15.9331 16.4239 16.124 15.7792 16.5058L15.5612 16.6349C14.9165 17.0167 14.5942 17.2076 14.4172 17.5221C14.2402 17.8365 14.2402 18.2182 14.2402 18.9818Z");
}

.no8hvvbti {
  d: path("M18.0532 19.1105C18.0532 19.637 17.6263 20.0638 17.0998 20.0638C16.5733 20.0638 16.1465 19.637 16.1465 19.1105C16.1465 18.584 16.5733 18.1571 17.0998 18.1571C17.6263 18.1571 18.0532 18.584 18.0532 19.1105Z");
}

.qyy7fsj8b {
  d: path("M11.6551 21.9987C4 21.9411 4 19.9491 4 17.5C4 15.0147 7.5817 13 12 13C13.1196 13 14.1855 13.1294 15.1531 13.363");
}

.s3apk7byz {
  d: path("M16 6C16 8.2091 14.2091 10 12 10C9.7909 10 8 8.2091 8 6C8 3.7909 9.7909 2 12 2C14.2091 2 16 3.7909 16 6Z");
}
</style><g class="hntgybcog"><path class="s3apk7byz"/><path class="qyy7fsj8b"/><path class="ky_etpbbw"/><path class="no8hvvbti"/></g>`,
		"fallback": "solar:user-cog-linear",
	});
}

export default Component;
