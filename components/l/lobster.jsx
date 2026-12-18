import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hxzmdsjkx.css';
import '../../css/p/pejol3bry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hxzmdsjkx"/><path class="pejol3bry"/></g>`,
		"fallback": "nodo:lobster",
	});
}

export default Component;
