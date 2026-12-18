import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fiu7s345d.css';
import '../../css/j/joolbfbwn.css';
import '../../css/u/unr273byx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fiu7s345d"/><line x1="4.5" x2="4.5" y1="7.75" y2="21"/><line x1="19.5" x2="19.5" y1="7.75" y2="21"/><rect class="joolbfbwn"/><line x1="8" x2="16" y1="14" y2="14"/><path class="unr273byx"/></g>`,
		"fallback": "nodo:train-station",
	});
}

export default Component;
