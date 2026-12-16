import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/irx1zob2f.css';
import '../../css/y/yx521xjxm.css';
import '../../css/n/nrn65051i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="irx1zob2f wm-shadow"/><path class="wm-shadow yx521xjxm"/><path class="nrn65051i"/></g>`,
		"fallback": "withicons-brutal:list-start",
	});
}

export default Component;
