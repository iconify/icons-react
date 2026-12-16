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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qmtl84g0z {
  stroke-opacity: 0.4;
  d: path("M6 12.3431L6 9C6.0433 9.7788 6.2123 10.7597 6.5579 11.7853M6 9C7.6568 9 9 7.6569 9 6C9 4.3431 7.6568 3 6 3C4.3432 3 3 4.3431 3 6C3 7.6569 4.3432 9 6 9Z");
}

.xxpbxbbyq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M22 18C22 20.2091 20.2091 22 18 22C15.7909 22 14 20.2091 14 18C14 15.7909 15.7909 14 18 14C20.2091 14 22 15.7909 22 18Z");
  stroke: none;
}

.ziux2ybrq {
  d: path("M6 21L6 18M8.6276 15.3724C10.0198 16.8832 12.0663 18 15 18M18 21C19.6569 21 21 19.6569 21 18C21 16.3431 19.6569 15 18 15C16.3431 15 15 16.3431 15 18C15 19.6569 16.3431 21 18 21ZM22 2L2 22");
}
</style><g class="nrj6p8qat"><path class="xxpbxbbyq"/><path class="qmtl84g0z"/><path class="ziux2ybrq"/></g>`,
		"fallback": "keyline-icons:git-branch-off-two-tone",
	});
}

export default Component;
