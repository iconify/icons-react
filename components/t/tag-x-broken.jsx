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
		"content": `<style>.auad-r8gw {
  d: path("M11.542 18.4998L12.5419 17.4998");
}

.bzjzch97w {
  d: path("M18.2002 18.2L22.0002 22");
}

.fdchvh6ki {
  d: path("M22.0002 18.2L18.2002 22");
}

.fxdntr3qe {
  d: path("M15 15.0413L18.5207 11.5205");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.nkwx1sbep {
  d: path("M8.60742 10.8789C9.71202 10.8789 10.6074 9.98351 10.6074 8.87891C10.6074 7.77431 9.71202 6.87891 8.60742 6.87891C7.50282 6.87891 6.60742 7.77431 6.60742 8.87891");
}

.oeyl4go2z {
  d: path("M20.3261 15.5315C21.4419 14.2794 21.9998 13.3385 21.9998 12.2623C21.9998 10.9198 21.1317 9.788 19.3955 8");
}

.zf-cgt7_v {
  d: path("M16.1369 4.72852C14.5913 3.18292 13.8186 2.41022 12.816 2.12262C11.8134 1.83512 10.7485 2.08082 8.61882 2.57232L7.39062 2.85572C5.59882 3.26922 4.70292 3.47602 4.08942 4.08942C3.47602 4.70292 3.26922 5.59882 2.85572 7.39062L2.57232 8.61882C2.08082 10.7485 1.83512 11.8134 2.12262 12.816C2.41022 13.8186 3.18292 14.5914 4.72852 16.1369L6.55812 17.9665C9.24712 20.6555 10.5916 22 12.2623 22C13.3385 22 14.2794 21.4421 15.5315 20.3263");
}
</style><g class="hntgybcog"><path class="zf-cgt7_v"/><path class="oeyl4go2z"/><path class="nkwx1sbep"/><path class="fxdntr3qe"/><path class="auad-r8gw"/><path class="bzjzch97w"/><path class="fdchvh6ki"/></g>`,
		"fallback": "solar:tag-x-broken",
	});
}

export default Component;
