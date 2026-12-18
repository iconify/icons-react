import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d834ud7jv.css';
import '../../css/w/w_jznn4wg.css';
import '../../css/l/lee10kbzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="d834ud7jv"/><path class="w_jznn4wg"/><path class="lee10kbzc"/></g>`,
		"fallback": "biskit:tv",
	});
}

export default Component;
