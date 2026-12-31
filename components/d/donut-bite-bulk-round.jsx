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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.johh9tb2i {
  d: path("M11.595 5.549a1 1 0 0 1-.814 1.827l-1.279-.569a1.001 1.001 0 0 1 .814-1.827ZM5.441 8.868a1 1 0 1 1 1.989-.209l.167 1.592a1 1 0 0 1-1.989.209Zm2.874 1.575a4.001 4.001 0 0 1 7.37 3.114a4.001 4.001 0 0 1-7.37-3.114m1.842 2.335a2 2 0 1 0 3.686-1.556a2 2 0 0 0-3.686 1.556m7.858 1.48a.999.999 0 1 1-1.285-1.532l1.072-.9a1 1 0 0 1 1.286 1.532Zm-12.176-.576a1 1 0 1 1 1.922.551l-.385 1.346a1 1 0 1 1-1.923-.552Zm10.163 4.397a1 1 0 1 1-1.867-.716l.573-1.494a1 1 0 0 1 1.867.717Zm-6.942.082a.999.999 0 1 1 1.03-1.714l1.543.927a1 1 0 0 1-1.03 1.714Z");
}

.jtr47pbrz {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M15.373 4.617a1.6 1.6 0 0 0 1.542 1.505a1 1 0 0 1 .963.963a1.58 1.58 0 0 0 .773 1.312a1.58 1.58 0 0 0 1.521.071a1 1 0 0 1 1.391.608a9.86 9.86 0 0 1 .279 4.732a10 10 0 0 1-5.098 6.995a9.99 9.99 0 0 1-8.637.411a10.03 10.03 0 0 1-5.321-5.321A10.002 10.002 0 0 1 14.924 2.437a1.002 1.002 0 0 1 .608 1.391a1.6 1.6 0 0 0-.159.789M9 12a3 3 0 1 0 6 0a3 3 0 0 0-6 0");
}
</style><g class="cuyn6tgcc"><path class="jtr47pbrz"/><path class="johh9tb2i"/></g>`,
		"fallback": "coolicons:donut-bite-bulk-round",
	});
}

export default Component;
