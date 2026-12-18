import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bqx_kveco.css';
import '../../css/h/hkf58vx9p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="7" x2="7" y1="4" y2="20"/><path class="bqx_kveco"/><line x1="17" x2="17" y1="4" y2="20"/><path class="hkf58vx9p"/></g>`,
		"fallback": "nodo:arrows-down",
	});
}

export default Component;
