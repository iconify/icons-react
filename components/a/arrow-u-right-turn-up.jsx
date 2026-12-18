import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lddz_3dvl.css';
import '../../css/k/k3ixukbeq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lddz_3dvl"/><path class="k3ixukbeq"/></g>`,
		"fallback": "nodo:arrow-u-right-turn-up",
	});
}

export default Component;
