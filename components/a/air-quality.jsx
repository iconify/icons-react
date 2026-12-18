import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/juvgoabmr.css';
import '../../css/g/g1ax1jp1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="juvgoabmr"/><line x1="10.75" x2="15.5" y1="11" y2="7.4"/><path class="g1ax1jp1q"/><line x1="3" x2="8" y1="18.5" y2="18.5"/></g>`,
		"fallback": "nodo:air-quality",
	});
}

export default Component;
