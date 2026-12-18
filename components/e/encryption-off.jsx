import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dc8br5b5a.css';
import '../../css/w/w6u73t6wl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dc8br5b5a"/><path class="w6u73t6wl"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:encryption-off",
	});
}

export default Component;
