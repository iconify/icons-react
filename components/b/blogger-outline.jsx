import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x5jbzx16s.css';
import '../../css/f/fhskpkbdc.css';
import '../../css/n/nejy2dbuv.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x5jbzx16s"/><path class="fhskpkbdc"/><path class="nejy2dbuv"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:blogger-outline",
	});
}

export default Component;
