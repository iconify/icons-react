import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/asfe465qx.css';
import '../../css/n/n5t2ydmbp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="asfe465qx"/><rect class="n5t2ydmbp"/></g>`,
		"fallback": "nodo:monument",
	});
}

export default Component;
