import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxd3vdb1b.css';
import '../../css/k/klrxg98xv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pxd3vdb1b"/><path class="klrxg98xv"/></g>`,
		"fallback": "nodo:chisel",
	});
}

export default Component;
