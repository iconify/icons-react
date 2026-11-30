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
		"content": `<style>.ewq-s6b6h {
  d: path("M17.4814 19.9H21.6814");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.je906qewu {
  d: path("M19.582 17.8V22");
}

.m9wc84bxl {
  d: path("M6.5 7C7.8807 7 9 5.8807 9 4.5C9 3.1193 7.8807 2 6.5 2C5.1193 2 4 3.1193 4 4.5C4 5.8807 5.1193 7 6.5 7ZM6.5 7V17M17.6816 10C19.0624 10 20.1816 8.8807 20.1816 7.5C20.1816 6.1193 19.0624 5 17.6816 5C16.3009 5 15.1816 6.1193 15.1816 7.5C15.1816 8.8807 16.3009 10 17.6816 10ZM17.6816 10C17.6816 12.3383 15.4514 13.5914 12.0878 13.5914C8.7242 13.5914 6.5 14.6747 6.5 17M6.5 17C5.1193 17 4 18.1193 4 19.5C4 20.8807 5.1193 22 6.5 22C7.8807 22 9 20.8807 9 19.5C9 18.1193 7.8807 17 6.5 17Z");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="m9wc84bxl"/><path class="ewq-s6b6h"/><path class="je906qewu"/></g>`,
		"fallback": "solar:git-branch-plus-line-duotone",
	});
}

export default Component;
