import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kyt3uvpuz.css';
import '../../css/n/n7c5-3b6r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kyt3uvpuz"/><path class="n7c5-3b6r"/></g>`,
		"fallback": "nodo:chats",
	});
}

export default Component;
