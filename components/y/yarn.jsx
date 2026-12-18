import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eec3agkoh.css';
import '../../css/m/mqp-uuf0x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="eec3agkoh"/><path class="mqp-uuf0x"/></g>`,
		"fallback": "nodo:yarn",
	});
}

export default Component;
