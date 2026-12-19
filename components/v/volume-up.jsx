import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sqyq1r_ny.css';
import '../../css/y/ym_k4nb3x.css';
import '../../css/w/w8lk7wbkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="sqyq1r_ny"/><path class="ym_k4nb3x"/><path class="w8lk7wbkz"/></g>`,
		"fallback": "fmicon:volume-up",
	});
}

export default Component;
