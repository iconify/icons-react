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
		"content": `<style>.ftwe29fsz {
  d: path("M12 7.71351C12.5 5.91351 13.6 4.71351 14.8 4.31351");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.s62wedbly {
  d: path("M12.0002 7.71351C11.5002 5.91351 10.4002 4.71351 9.2002 4.31351");
}

.w-7e_0q8t {
  d: path("M12 7.7135V18.7135");
}

.xqylc2u5w {
  d: path("M11.9998 9.5135C9.99976 6.7135 5.99976 5.3135 3.59976 7.3135C1.79976 8.8135 2.49976 12.3135 5.59976 13.7135C3.39976 14.9135 3.39976 18.1135 5.59976 19.3135C7.79976 20.5135 10.5998 18.7135 11.9998 16.1135C13.3998 18.7135 16.2 20.5135 18.4 19.3135C20.6 18.1135 20.6 14.9135 18.4 13.7135C21.5 12.3135 22.2 8.8135 20.4 7.3135C18 5.3135 13.9998 6.7135 11.9998 9.5135Z");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="w-7e_0q8t"/><path class="s62wedbly"/><path class="ftwe29fsz"/><path class="xqylc2u5w"/></g>`,
		"fallback": "solar:butterfly-line-duotone",
	});
}

export default Component;
