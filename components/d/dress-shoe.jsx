import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oih0tt62s.css';
import '../../css/x/x09v6acwi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="oih0tt62s"/><path class="x09v6acwi"/></g>`,
		"fallback": "nodo:dress-shoe",
	});
}

export default Component;
