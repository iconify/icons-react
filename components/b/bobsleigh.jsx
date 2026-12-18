import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wte_7obdz.css';
import '../../css/t/t8bljsbwx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wte_7obdz"/><line x1="4" x2="19" y1="18.5" y2="18.5"/><path class="t8bljsbwx"/></g>`,
		"fallback": "nodo:bobsleigh",
	});
}

export default Component;
