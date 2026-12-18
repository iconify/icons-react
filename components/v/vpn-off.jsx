import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fu6ed_sun.css';
import '../../css/v/v7zl46bjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fu6ed_sun"/><path class="v7zl46bjw"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:vpn-off",
	});
}

export default Component;
