import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xt6u20bgj.css';
import '../../css/j/jahwjeewi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xt6u20bgj"/><path class="jahwjeewi"/></g>`,
		"fallback": "nodo:potato",
	});
}

export default Component;
