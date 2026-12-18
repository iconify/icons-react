import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bljted3fm.css';
import '../../css/o/otisg1b2p.css';
import '../../css/x/xn706lbij.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bljted3fm"/><path class="otisg1b2p"/><path class="xn706lbij"/></g>`,
		"fallback": "nodo:swan",
	});
}

export default Component;
