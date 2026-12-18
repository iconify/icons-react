import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/m/mlmsq3h_g.css';
import '../../css/f/f8o7d1vhr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-rt0smax"/><path class="mlmsq3h_g"/><path class="f8o7d1vhr"/></g>`,
		"fallback": "nodo:file-rotate",
	});
}

export default Component;
