import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_ny4rb7v.css';
import '../../css/l/l3ivhzbcq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g_ny4rb7v"/><path class="l3ivhzbcq"/></g>`,
		"fallback": "nodo:hot-spring",
	});
}

export default Component;
