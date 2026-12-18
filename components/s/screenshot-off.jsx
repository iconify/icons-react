import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vi63d9bwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vi63d9bwc"/><line x1="10.5" x2="13.5" y1="3" y2="3"/><line x1="21" x2="21" y1="10.5" y2="13.5"/><line x1="10.5" x2="13.5" y1="21" y2="21"/><line x1="3" x2="3" y1="10.5" y2="13.5"/><line x1="6.25" x2="17.75" y1="6.25" y2="17.75"/></g>`,
		"fallback": "nodo:screenshot-off",
	});
}

export default Component;
