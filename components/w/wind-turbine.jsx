import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cavjo7bxv.css';
import '../../css/e/e46vlkavz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="cavjo7bxv"/><path class="e46vlkavz"/><line x1="7.5" x2="16.5" y1="21" y2="21"/></g>`,
		"fallback": "nodo:wind-turbine",
	});
}

export default Component;
