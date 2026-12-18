import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/ric3srb3n.css';
import '../../css/b/b80ay_t1x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ric3srb3n"/><path class="b80ay_t1x"/></g>`,
		"fallback": "nodo:corner-left-turn-up",
	});
}

export default Component;
