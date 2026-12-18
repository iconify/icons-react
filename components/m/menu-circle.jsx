import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><line x1="8" x2="16" y1="8.5" y2="8.5"/><line x1="8" x2="16" y1="12" y2="12"/><line x1="8" x2="16" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:menu-circle",
	});
}

export default Component;
