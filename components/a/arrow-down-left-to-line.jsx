import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ar11fz12j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="17.5" x2="7" y1="4.5" y2="15"/><path class="ar11fz12j"/><line x1="4" x2="20" y1="19.5" y2="19.5"/></g>`,
		"fallback": "nodo:arrow-down-left-to-line",
	});
}

export default Component;
