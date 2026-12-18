import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ae9xghfqa.css';
import '../../css/i/ifo9y3bwt.css';
import '../../css/y/y39qks2dx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ae9xghfqa"/><path class="ifo9y3bwt"/><path class="y39qks2dx"/></g>`,
		"fallback": "nodo:coin-roll",
	});
}

export default Component;
