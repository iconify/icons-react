import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gmbze3rcp.css';
import '../../css/m/mhv-0b0sx.css';
import '../../css/f/f-5slrbky.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="gmbze3rcp wm-shadow"/><path class="mhv-0b0sx wm-shadow"/><path class="f-5slrbky"/></g>`,
		"fallback": "withicons-brutal:abacus",
	});
}

export default Component;
