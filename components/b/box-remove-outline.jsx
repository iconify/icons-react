import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x3d8p9fpz.css';
import '../../css/g/gq3-2nb4o.css';
import '../../css/s/sytrf0p5b.css';
import '../../css/v/vm8iiv7nu.css';
import '../../css/a/ag0mocbjc.css';
import '../../css/w/wtfebhbwd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x3d8p9fpz"/><path class="gq3-2nb4o"/><path class="sytrf0p5b"/><path class="vm8iiv7nu"/><path class="ag0mocbjc"/><path class="wtfebhbwd"/></g>`,
		"fallback": "fmicon:box-remove-outline",
	});
}

export default Component;
