import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w3gjicb3g.css';
import '../../css/d/dj80f9bjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w3gjicb3g"/><path class="dj80f9bjq"/></g>`,
		"fallback": "nodo:inbox",
	});
}

export default Component;
