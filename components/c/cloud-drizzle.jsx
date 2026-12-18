import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_0eihbwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g_0eihbwc"/><line x1="8" x2="7.5" y1="17.25" y2="18.5"/><line x1="12.5" x2="12" y1="17.25" y2="18.5"/><line x1="17" x2="16.5" y1="17.25" y2="18.5"/><line x1="10.25" x2="9.75" y1="20" y2="21.25"/><line x1="14.75" x2="14.25" y1="20" y2="21.25"/></g>`,
		"fallback": "nodo:cloud-drizzle",
	});
}

export default Component;
