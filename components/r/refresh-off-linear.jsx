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

.e27ccsbrk {
  d: path("M20.3139 11V12.6667C20.3139 13.8938 20.0455 15.059 19.5636 16.108");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.ifry4xx6t {
  d: path("M22.0001 12.6667L20.3139 11L18.6277 12.6667");
}

.r7yu33byc {
  d: path("M7.6853 4.2297C8.9635 3.4498 10.4683 3 12.0789 3C15.1178 3 17.7799 4.6014 19.2545 7");
}

.rc8ghnpeu {
  d: path("M18.1932 18.1932C16.6486 19.9149 14.3939 21 11.8827 21C8.8321 21 6.16 19.3986 4.6797 17");
}

.u2diuzmpy {
  d: path("M3.67979 13V11.3333C3.67979 9.20929 4.48069 7.27089 5.79919 5.79919");
}

.yqxot9bze {
  d: path("M2 11.3333L3.6798 13L5.3596 11.3333");
}
</style><g class="hntgybcog"><path class="u2diuzmpy"/><path class="r7yu33byc"/><path class="yqxot9bze"/><path class="e27ccsbrk"/><path class="rc8ghnpeu"/><path class="ifry4xx6t"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:refresh-off-linear",
	});
}

export default Component;
