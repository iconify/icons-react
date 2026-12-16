import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/j/jarq459le.css';
import '../../css/w/wwmi49bbc.css';
import '../../css/n/nyughr31e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="jarq459le"/><path class="wm-a wwmi49bbc"/><path class="nyughr31e wm-s"/></g>`,
		"fallback": "withicons:cloud-moon-rain-solid",
	});
}

export default Component;
