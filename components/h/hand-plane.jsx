import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mml63ab2b.css';
import '../../css/r/rd42m5b0a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="mml63ab2b"/><path class="rd42m5b0a"/></g>`,
		"fallback": "nodo:hand-plane",
	});
}

export default Component;
