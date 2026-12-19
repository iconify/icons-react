import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sqyq1r_ny.css';
import '../../css/i/i_slxld1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="sqyq1r_ny"/><path class="i_slxld1j"/></g>`,
		"fallback": "fmicon:volume-low-twotone",
	});
}

export default Component;
