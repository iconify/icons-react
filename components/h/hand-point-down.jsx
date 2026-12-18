import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/icn7_s-dp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="icn7_s-dp"/><line x1="11" x2="11" y1="13.25" y2="10.5"/></g>`,
		"fallback": "nodo:hand-point-down",
	});
}

export default Component;
