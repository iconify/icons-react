import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u0pc7-euq.css';
import '../../css/x/xnn39zvld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u0pc7-euq"/><path class="xnn39zvld"/></g>`,
		"fallback": "nodo:copy-plus",
	});
}

export default Component;
