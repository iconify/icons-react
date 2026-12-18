import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yn4kkob2s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yn4kkob2s"/><line x1="12" x2="12" y1="12.14" y2="21"/></g>`,
		"fallback": "nodo:level-crossing",
	});
}

export default Component;
