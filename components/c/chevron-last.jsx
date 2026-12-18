import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kb5qy3j7k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="17" x2="17" y1="6" y2="18"/><path class="kb5qy3j7k"/></g>`,
		"fallback": "nodo:chevron-last",
	});
}

export default Component;
