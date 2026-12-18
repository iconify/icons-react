import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v270wt7oe.css';
import '../../css/h/ho5lcqbyp.css';
import '../../css/r/rkz2frb4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v270wt7oe"/><circle class="ho5lcqbyp"/><path class="rkz2frb4x"/></g>`,
		"fallback": "nodo:egg-fried",
	});
}

export default Component;
