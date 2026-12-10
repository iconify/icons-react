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
		"content": `<style>.me44fj3dk {
  d: path("M18 2V9M21.5 5.5L18 9L14.5 5.5M2 22H22");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zy_kqdbdi {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12.95 16.95C11.684 18.215 9.933 19 8 19C4.134 19 1 15.866 1 12C1 8.134 4.134 5 8 5C8.552 5 9 5.448 9 6C9 6.227 8.923 6.447 8.781 6.625C7.74 7.925 7.844 9.8 9.022 10.978C10.2 12.156 12.075 12.26 13.375 11.219C13.553 11.077 13.773 11 14 11C14.552 11 15 11.448 15 12C15 13.933 14.215 15.684 12.95 16.95Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="zy_kqdbdi"/><path class="me44fj3dk"/></g>`,
		"fallback": "keyline-icons:moonset-fill",
	});
}

export default Component;
