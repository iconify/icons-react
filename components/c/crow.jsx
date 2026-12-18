import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/op93y0b-j.css';
import '../../css/j/j_62nebhz.css';
import '../../css/a/amap2bbbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="op93y0b-j"/><circle class="j_62nebhz"/><path class="amap2bbbq"/><line x1="6.5" x2="16.5" y1="20" y2="20"/></g>`,
		"fallback": "nodo:crow",
	});
}

export default Component;
