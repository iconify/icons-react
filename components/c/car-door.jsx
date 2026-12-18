import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h8qumfbyo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h8qumfbyo"/><line x1="4" x2="19.75" y1="11" y2="11"/><line x1="14" x2="16.5" y1="14.5" y2="14.5"/></g>`,
		"fallback": "nodo:car-door",
	});
}

export default Component;
