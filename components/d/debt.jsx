import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mhxc6vx-k.css';
import '../../css/o/obw8pnbtr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mhxc6vx-k"/><path class="obw8pnbtr"/></g>`,
		"fallback": "nodo:debt",
	});
}

export default Component;
