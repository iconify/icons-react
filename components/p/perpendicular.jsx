import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/umonovokx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="4.5" y2="19.5"/><line x1="4.5" x2="19.5" y1="19.5" y2="19.5"/><path class="umonovokx"/></g>`,
		"fallback": "nodo:perpendicular",
	});
}

export default Component;
