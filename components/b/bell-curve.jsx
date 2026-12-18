import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tsmxw4b0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tsmxw4b0i"/><line x1="3" x2="21" y1="19" y2="19"/><line x1="12" x2="12" y1="5" y2="19"/></g>`,
		"fallback": "nodo:bell-curve",
	});
}

export default Component;
