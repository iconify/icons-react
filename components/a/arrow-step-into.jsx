import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t4ldq6w4m.css';
import '../../css/x/xkmn83glh.css';
import '../../css/x/xhckvp48j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t4ldq6w4m"/><path class="xkmn83glh"/><circle class="xhckvp48j"/></g>`,
		"fallback": "nodo:arrow-step-into",
	});
}

export default Component;
