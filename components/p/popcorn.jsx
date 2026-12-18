import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bg9ydindv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bg9ydindv"/><line x1="9.5" x2="9.9" y1="12.25" y2="18.25"/><line x1="14.5" x2="14.1" y1="12.25" y2="18.25"/></g>`,
		"fallback": "nodo:popcorn",
	});
}

export default Component;
