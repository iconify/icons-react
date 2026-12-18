import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="10" y2="10"/><line x1="4" x2="20" y1="14" y2="14"/><line x1="4" x2="12" y1="18" y2="18"/></g>`,
		"fallback": "nodo:align-justify",
	});
}

export default Component;
