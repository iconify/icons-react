import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/u/u40er6bba.css';
import '../../css/d/d23lk_dly.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="u40er6bba"/><path class="d23lk_dly"/></g>`,
		"fallback": "fmicon:location-tick",
	});
}

export default Component;
