import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tg8i7isgl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="9.5" x2="4" y1="9.5" y2="4"/><line x1="14.5" x2="20" y1="9.5" y2="4"/><line x1="14.5" x2="20" y1="14.5" y2="20"/><line x1="9.5" x2="4" y1="14.5" y2="20"/><path class="tg8i7isgl"/></g>`,
		"fallback": "nodo:arrows-maximize",
	});
}

export default Component;
