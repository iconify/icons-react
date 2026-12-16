import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/q69yhcc_v.css';
import '../../css/j/j5iq41b-u.css';
import '../../css/w/wckm3a6qe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="q69yhcc_v wm-shadow"/><path class="j5iq41b-u wm-shadow"/><path class="wckm3a6qe"/></g>`,
		"fallback": "withicons-brutal:scale",
	});
}

export default Component;
