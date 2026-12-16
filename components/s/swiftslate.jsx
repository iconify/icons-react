import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cuhflwbqc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m28.826 4.5l1.317 8.18l8.181 1.318l-8.181 1.318l-1.317 8.18l-1.318-8.18l-8.18-1.318l8.18-1.318zM18.434 36.056h5.76m-2.88-2.88v5.761");
}

.m659mbbrb {
  width: 4.204px;
  height: 37.13px;
  x: 9.677px;
  y: 6.37px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2.102px;
  ry: 2.102px;
}
</style><rect class="m659mbbrb"/><path class="cuhflwbqc"/>`,
		"fallback": "arcticons:swiftslate",
	});
}

export default Component;
