import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/doz4-mp1s.css';
import '../../css/r/r0kng74iq.css';
import '../../css/l/lyvy091mr.css';
import '../../css/p/pmx-z4zmm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="doz4-mp1s"/><path class="r0kng74iq"/><path class="lyvy091mr"/><path class="pmx-z4zmm"/></g>`,
		"fallback": "fmicon:hierarchy-3-outline",
	});
}

export default Component;
