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
		"content": `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.bx_8adbzk {
  d: path("M11.5918 8.1361L12.0001 8L21.0001 11");
}

.cj8zc4xeo {
  d: path("M12 12V21.5");
}

.d5rx9qz3d {
  d: path("M12 2V8.5444");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.odv1-_b1r {
  d: path("M4.4079 4.40796C3.8649 4.65256 3.5297 4.86556 3.3775 5.08246C3 5.62036 3 7.21916 3 10.4168C3 10.8997 3 11.4235 3 11.9915C3 17.6295 7.239 20.3656 9.8986 21.5274C10.62 21.8425 10.9807 22.0001 12 22.0001C13.0193 22.0001 13.38 21.8425 14.1014 21.5274C15.4145 20.9538 17.1126 19.9964 18.4954 18.4955");
}

.rl95bkb2z {
  d: path("M3 11L9 9");
}

.x9z13twdw {
  d: path("M19.9313 16.4757C20.5842 15.2384 21 13.7572 21 11.9914C21 11.4234 21 10.8996 21 10.4167C21 7.2191 21 5.6203 20.6225 5.0824C20.245 4.5445 18.7417 4.03 15.7351 3.0008L15.1623 2.8047C13.595 2.2682 12.8114 2 12 2C11.1886 2 10.405 2.2682 8.83775 2.8047L8.26495 3.0008C7.77725 3.1677 7.32915 3.3211 6.91895 3.4633");
}
</style><g class="hntgybcog"><path class="x9z13twdw"/><path class="odv1-_b1r"/><path class="rl95bkb2z"/><path class="bx_8adbzk"/><path class="d5rx9qz3d"/><path class="cj8zc4xeo"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:shield-off-linear",
	});
}

export default Component;
