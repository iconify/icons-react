import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z0uw1p0xf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="6" x2="18" y1="6" y2="18"/><path class="z0uw1p0xf"/></g>`,
		"fallback": "nodo:arrow-down-right",
	});
}

export default Component;
