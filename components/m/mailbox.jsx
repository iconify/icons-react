import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h4yaf1j1q.css';
import '../../css/c/cgqc7dbpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h4yaf1j1q"/><path class="cgqc7dbpe"/></g>`,
		"fallback": "nodo:mailbox",
	});
}

export default Component;
