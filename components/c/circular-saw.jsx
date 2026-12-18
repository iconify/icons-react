import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ed5x8hb_n.css';
import '../../css/r/rzyzgqcqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ed5x8hb_n"/><circle class="rzyzgqcqn"/></g>`,
		"fallback": "nodo:circular-saw",
	});
}

export default Component;
