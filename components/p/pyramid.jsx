import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/ah6330b6u.css';
import '../../css/s/sxdyh6b6t.css';
import '../../css/w/wnt7zeb8u.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGHmkBkd5l" clipPathUnits="userSpaceOnUse"><path class="ah6330b6u"/></clipPath></defs><path class="sxdyh6b6t"/><g clip-path="url(#SVGHmkBkd5l)"><path class="wnt7zeb8u"/></g></g>`,
		"fallback": "kubai-duotone:pyramid",
	});
}

export default Component;
