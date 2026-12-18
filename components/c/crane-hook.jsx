import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gg5nygb4b.css';
import '../../css/h/hhfxs4bgk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gg5nygb4b"/><circle class="hhfxs4bgk"/></g>`,
		"fallback": "nodo:crane-hook",
	});
}

export default Component;
