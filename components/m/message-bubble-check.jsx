import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/itzja6k8o.css';
import '../../css/p/p4abh5vnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="itzja6k8o"/><path class="p4abh5vnr"/></g>`,
		"fallback": "biskit:message-bubble-check",
	});
}

export default Component;
