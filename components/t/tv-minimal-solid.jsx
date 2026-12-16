import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/a/aq-528rfn.css';
import '../../css/h/hdv70wryc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="aq-528rfn"/><path class="hdv70wryc wm-a"/></g>`,
		"fallback": "withicons:tv-minimal-solid",
	});
}

export default Component;
