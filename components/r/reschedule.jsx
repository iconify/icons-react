import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p58ek1bhv.css';
import '../../css/l/lp6omrciw.css';
import '../../css/e/eqnrld-vk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p58ek1bhv"/><line x1="3" x2="21" y1="10" y2="10"/><line x1="8" x2="8" y1="3" y2="7"/><line x1="16" x2="16" y1="3" y2="7"/><path class="lp6omrciw"/><path class="eqnrld-vk"/></g>`,
		"fallback": "nodo:reschedule",
	});
}

export default Component;
