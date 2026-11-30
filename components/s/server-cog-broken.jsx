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
		"content": `<style>.cf4aixbeo {
  d: path("M11 17H13.2099");
}

.f72hono6k {
  d: path("M6 17H8");
}

.gdo7kub5u {
  d: path("M6 6H8");
}

.hmigqvb1b {
  d: path("M16.2402 17.9818V18.2401C16.2402 19.0036 16.2402 19.3854 16.4172 19.6998C16.5942 20.0143 16.9165 20.2051 17.5612 20.5869L17.7792 20.7161C18.4239 21.0978 18.7463 21.2887 19.1002 21.2887C19.4541 21.2887 19.7765 21.0978 20.4212 20.7161L20.6392 20.5869C21.2839 20.2051 21.6063 20.0143 21.7832 19.6998C21.9602 19.3854 21.9602 19.0036 21.9602 18.2401V17.9818C21.9602 17.2182 21.9602 16.8365 21.7832 16.5221C21.6063 16.2076 21.2839 16.0167 20.6392 15.6349L20.4212 15.5058C19.7765 15.124 19.4541 14.9331 19.1002 14.9331C18.7463 14.9331 18.4239 15.124 17.7792 15.5058L17.5612 15.6349C16.9165 16.0167 16.5942 16.2076 16.4172 16.5221C16.2402 16.8365 16.2402 17.2182 16.2402 17.9818Z");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.r3ctkgbit {
  d: path("M11 6H18");
}

.xgvhjspym {
  d: path("M11 2H18C19.8856 2 20.8284 2 21.4142 2.5858C22 3.1716 22 4.1144 22 6C22 7.8856 22 8.8284 21.4142 9.4142C20.8284 10 19.8856 10 18 10H6C4.1144 10 3.1716 10 2.5858 9.4142C2 8.8284 2 7.8856 2 6C2 4.1144 2 3.1716 2.5858 2.5858C3.1716 2 4.1144 2 6 2H7");
}

.xqwtc7l7t {
  d: path("M13 21H6C4.1144 21 3.1716 21 2.5858 20.4142C2 19.8284 2 18.8856 2 17C2 15.1144 2 14.1716 2.5858 13.5858C3.1716 13 4.1144 13 6 13H16.0247");
}

.zpbw4ib-w {
  d: path("M20.0532 18.1104C20.0532 18.6369 19.6263 19.0637 19.0998 19.0637C18.5733 19.0637 18.1465 18.6369 18.1465 18.1104C18.1465 17.5839 18.5733 17.157 19.0998 17.157C19.6263 17.157 20.0532 17.5839 20.0532 18.1104Z");
}
</style><g class="hntgybcog"><path class="xqwtc7l7t"/><path class="xgvhjspym"/><path class="r3ctkgbit"/><path class="gdo7kub5u"/><path class="cf4aixbeo"/><path class="f72hono6k"/><path class="hmigqvb1b"/><path class="zpbw4ib-w"/></g>`,
		"fallback": "solar:server-cog-broken",
	});
}

export default Component;
