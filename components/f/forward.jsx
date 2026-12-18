import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pheov4-ca.css';
import '../../css/p/p-lc6zbjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pheov4-ca"/><path class="p-lc6zbjl"/></g>`,
		"fallback": "nodo:forward",
	});
}

export default Component;
