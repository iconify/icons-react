import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/efnfhnksr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="efnfhnksr"/><line x1="10.25" x2="13.75" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:user-dashed",
	});
}

export default Component;
