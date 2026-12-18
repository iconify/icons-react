import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t3jgky6yr.css';
import '../../css/x/xxa247fyc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="t3jgky6yr"/><path class="xxa247fyc"/></g>`,
		"fallback": "nodo:toolbar",
	});
}

export default Component;
