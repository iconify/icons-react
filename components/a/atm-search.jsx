import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qvza_90wq.css';
import '../../css/u/u8ftc3bzh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qvza_90wq"/><line x1="5.5" x2="18.5" y1="9" y2="9"/><path class="u8ftc3bzh"/></g>`,
		"fallback": "nodo:atm-search",
	});
}

export default Component;
