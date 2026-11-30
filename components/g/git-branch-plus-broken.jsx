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
		"content": `<style>.df5goqb3b {
  d: path("M6.5 17V7");
}

.ewq-s6b6h {
  d: path("M17.4814 19.9H21.6814");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.ix0k6tbga {
  d: path("M9 4.5C9 5.8807 7.8807 7 6.5 7C5.1193 7 4 5.8807 4 4.5C4 3.1193 5.1193 2 6.5 2C7.8807 2 9 3.1193 9 4.5Z");
}

.je906qewu {
  d: path("M19.582 17.8V22");
}

.pyj9s3knt {
  d: path("M9.9936 13.7593C7.8321 14.1447 6.5 15.2004 6.5 17");
}

.v5zcrjbhr {
  d: path("M9 19.5C9 20.8807 7.8807 22 6.5 22C5.1193 22 4 20.8807 4 19.5C4 18.1193 5.1193 17 6.5 17C7.8807 17 9 18.1193 9 19.5Z");
}

.w77j1_bab {
  d: path("M17.6824 10C17.6824 11.8644 16.2642 13.0389 13.9844 13.4384");
}

.wvb5ucchl {
  d: path("M20.1816 7.5C20.1816 8.8807 19.0624 10 17.6816 10C16.3009 10 15.1816 8.8807 15.1816 7.5C15.1816 6.1193 16.3009 5 17.6816 5C19.0624 5 20.1816 6.1193 20.1816 7.5Z");
}
</style><g class="hntgybcog"><path class="ix0k6tbga"/><path class="wvb5ucchl"/><path class="v5zcrjbhr"/><path class="df5goqb3b"/><path class="w77j1_bab"/><path class="pyj9s3knt"/><path class="ewq-s6b6h"/><path class="je906qewu"/></g>`,
		"fallback": "solar:git-branch-plus-broken",
	});
}

export default Component;
