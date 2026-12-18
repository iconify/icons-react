import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oyoo2ok7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="20.5" y1="4.5" y2="4.5"/><line x1="3.5" x2="14" y1="9" y2="9"/><path class="oyoo2ok7c"/></g>`,
		"fallback": "nodo:word-count",
	});
}

export default Component;
