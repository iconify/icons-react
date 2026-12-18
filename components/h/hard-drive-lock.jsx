import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c9up3lbct.css';
import '../../css/o/orz7wpxlh.css';
import '../../css/i/iq7c02bsp.css';
import '../../css/y/yd5prybti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c9up3lbct"/><path class="orz7wpxlh"/><circle class="iq7c02bsp"/><path class="yd5prybti"/></g>`,
		"fallback": "nodo:hard-drive-lock",
	});
}

export default Component;
