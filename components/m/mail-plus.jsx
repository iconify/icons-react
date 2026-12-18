import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kydrvza-i.css';
import '../../css/v/vkaymib7n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kydrvza-i"/><path class="vkaymib7n"/></g>`,
		"fallback": "nodo:mail-plus",
	});
}

export default Component;
