import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/p_zhnmbtw.css';
import '../../css/l/lepej5b6x.css';
import '../../css/o/ojh2hyp8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="p_zhnmbtw wm-shadow"/><path class="lepej5b6x wm-shadow"/><path class="ojh2hyp8t"/></g>`,
		"fallback": "withicons-brutal:list-collapse",
	});
}

export default Component;
