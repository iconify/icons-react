import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/y/yfcqskbre.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="7.5" x2="7.5" y1="3" y2="21"/><line x1="16.5" x2="16.5" y1="3" y2="21"/><path class="yfcqskbre"/></g>`,
		"fallback": "nodo:film",
	});
}

export default Component;
