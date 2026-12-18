import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oj1llq3vo.css';
import '../../css/i/irhdcnbyw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="2.5" x2="21.5" y1="4" y2="4"/><path class="oj1llq3vo"/><path class="irhdcnbyw"/></g>`,
		"fallback": "nodo:presentation",
	});
}

export default Component;
