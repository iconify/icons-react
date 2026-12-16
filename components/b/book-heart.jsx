import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/f/f_fz8wbma.css';
import '../../css/s/sz0wabcsi.css';
import '../../css/u/unmkc5b6m.css';
import '../../css/d/do64zjnjv.css';
import '../../css/f/f981o6bvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="f_fz8wbma wm-shadow"/><path class="sz0wabcsi wm-shadow"/><path class="unmkc5b6m"/><path class="do64zjnjv"/><path class="f981o6bvd"/></g>`,
		"fallback": "withicons-brutal:book-heart",
	});
}

export default Component;
