import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xkjf12b3v.css';
import '../../css/d/dyonn-b0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xkjf12b3v"/><rect class="dyonn-b0y"/><line x1="5.5" x2="5.5" y1="12" y2="15.75"/></g>`,
		"fallback": "nodo:stapler",
	});
}

export default Component;
