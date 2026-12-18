import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x4m8k-b5e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x4m8k-b5e"/><line x1="17.5" x2="17.5" y1="7.75" y2="11"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:hand-off",
	});
}

export default Component;
