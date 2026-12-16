import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/c/cyg0ynm7k.css';
import '../../css/d/d2vvpo4uw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="cyg0ynm7k"/><path class="d2vvpo4uw wm-a"/></g>`,
		"fallback": "withicons:cake-slice-solid",
	});
}

export default Component;
