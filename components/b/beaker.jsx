import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yclxgeble.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yclxgeble"/><line x1="14.5" x2="18" y1="7.5" y2="7.5"/><line x1="15.5" x2="18" y1="11" y2="11"/><line x1="6" x2="18" y1="14.5" y2="14.5"/></g>`,
		"fallback": "nodo:beaker",
	});
}

export default Component;
