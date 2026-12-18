import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pplk_2bzn.css';
import '../../css/x/xzkp5oi-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pplk_2bzn"/><path class="xzkp5oi-l"/><line x1="8" x2="11" y1="18.75" y2="18.75"/></g>`,
		"fallback": "nodo:oil-spill",
	});
}

export default Component;
