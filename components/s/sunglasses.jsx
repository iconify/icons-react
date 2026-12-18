import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yjh9cnbaf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yjh9cnbaf"/><line x1="5.5" x2="7" y1="12" y2="10.5"/><line x1="16.5" x2="18" y1="12" y2="10.5"/></g>`,
		"fallback": "nodo:sunglasses",
	});
}

export default Component;
