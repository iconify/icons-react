import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sw4bqzbll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="3.5" y2="15.5"/><path class="sw4bqzbll"/><line x1="5" x2="19" y1="20" y2="20"/></g>`,
		"fallback": "nodo:arrow-down-to-line",
	});
}

export default Component;
