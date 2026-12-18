import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c5nbcj1pr.css';
import '../../css/h/h9ujqzbzs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c5nbcj1pr"/><path class="h9ujqzbzs"/></g>`,
		"fallback": "nodo:pear",
	});
}

export default Component;
