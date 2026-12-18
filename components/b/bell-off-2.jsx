import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/v/vh32xdbhp.css';
import '../../css/f/fy6gk2btu.css';
import '../../css/j/jiv82h8sg.css';
import '../../css/w/wx4ez4j3t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="vh32xdbhp"/><path class="fy6gk2btu"/><path class="jiv82h8sg"/><path class="wx4ez4j3t"/></g>`,
		"fallback": "biskit:bell-off-2",
	});
}

export default Component;
