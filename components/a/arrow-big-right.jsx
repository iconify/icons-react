import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qvfzlj5vu.css';
import '../../css/p/ptn3e_bei.css';
import '../../css/i/ijm-vsb7y.css';
import '../../css/h/h29jg0b8b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="qvfzlj5vu wm-shadow"/><path class="ptn3e_bei wm-shadow"/><path class="ijm-vsb7y"/><path class="h29jg0b8b"/></g>`,
		"fallback": "withicons-brutal:arrow-big-right",
	});
}

export default Component;
