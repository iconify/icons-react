import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/c9xfrbtwe.css';
import '../../css/j/j5tq_lb4h.css';
import '../../css/r/r3bkbziap.css';
import '../../css/o/om_jcnwrd.css';
import '../../css/i/ilnmd7bpr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="c9xfrbtwe wm-shadow"/><path class="j5tq_lb4h wm-shadow"/><path class="r3bkbziap"/><path class="om_jcnwrd"/><path class="ilnmd7bpr wm-s"/></g>`,
		"fallback": "withicons-brutal:ticket-check",
	});
}

export default Component;
