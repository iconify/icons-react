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

.qtpz57_8k {
  fill: currentColor;
  d: path("M15.5 4.5C15.5 6.433 13.933 8 12 8C10.067 8 8.5 6.433 8.5 4.5C8.5 2.567 10.067 1 12 1C13.933 1 15.5 2.567 15.5 4.5Z");
  stroke: none;
}

.ttbzd4mcz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 14C8 15.933 6.433 17.5 4.5 17.5C2.567 17.5 1 15.933 1 14C1 12.067 2.567 10.5 4.5 10.5C6.433 10.5 8 12.067 8 14ZM23 14C23 15.933 21.433 17.5 19.5 17.5C17.567 17.5 16 15.933 16 14C16 12.067 17.567 10.5 19.5 10.5C21.433 10.5 23 12.067 23 14ZM15.5 19.5C15.5 21.433 13.933 23 12 23C10.067 23 8.5 21.433 8.5 19.5C8.5 17.567 10.067 16 12 16C13.933 16 15.5 17.567 15.5 19.5Z");
  stroke: none;
}

.xs0cxt2wm {
  d: path("M10.4509 6.4622L6.0491 12.0378M13.5491 6.4622L17.9509 12.0378M12 7L12 17");
}
</style><g class="nrj6p8qat"><path class="ttbzd4mcz"/><path class="qtpz57_8k"/><path class="xs0cxt2wm"/></g>`,
		"fallback": "keyline-icons:binary-tree-duotone",
	});
}

export default Component;
