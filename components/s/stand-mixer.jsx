import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rtqrd0bik.css';
import '../../css/l/lp7h_jbar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rtqrd0bik"/><path class="lp7h_jbar"/><line x1="3" x2="21" y1="21" y2="21"/><line x1="8.5" x2="8.5" y1="8.5" y2="13"/></g>`,
		"fallback": "nodo:stand-mixer",
	});
}

export default Component;
