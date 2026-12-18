import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x8d2h1bpl.css';
import '../../css/t/teouxhbvr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x8d2h1bpl"/><path class="teouxhbvr"/></g>`,
		"fallback": "nodo:save-all",
	});
}

export default Component;
