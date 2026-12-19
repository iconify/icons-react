import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/j52nrfsvx.css';
import '../../css/u/u40er6bba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="j52nrfsvx"/><path class="u40er6bba"/></g>`,
		"fallback": "fmicon:location-minus-twotone",
	});
}

export default Component;
