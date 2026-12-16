import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/ty--f3bfb.css';
import '../../css/i/igfr5rbcs.css';
import '../../css/f/f0jmpkb4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="ty--f3bfb wm-shadow"/><path class="igfr5rbcs wm-shadow"/><path class="f0jmpkb4z"/></g>`,
		"fallback": "withicons-brutal:webhook",
	});
}

export default Component;
