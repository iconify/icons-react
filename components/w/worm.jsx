import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rl-zcdb1d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rl-zcdb1d"/><line x1="3" x2="21" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:worm",
	});
}

export default Component;
