import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qze2roiss.css';
import '../../css/q/qkjne7zyc.css';
import '../../css/l/ly741vbdn.css';
import '../../css/x/x5hrt8bzf.css';
import '../../css/f/fe_lcqosb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qze2roiss"/><rect class="qkjne7zyc"/><circle class="ly741vbdn"/><circle class="x5hrt8bzf"/><path class="fe_lcqosb"/><line x1="6" x2="6" y1="19" y2="21"/><line x1="18" x2="18" y1="19" y2="21"/></g>`,
		"fallback": "nodo:retro-tv",
	});
}

export default Component;
