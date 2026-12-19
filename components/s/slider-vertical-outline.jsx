import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hnrkcmc5f.css';
import '../../css/s/sbc391b3t.css';
import '../../css/r/rmw7b2b5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hnrkcmc5f"/><path class="sbc391b3t"/><path class="rmw7b2b5c"/></g>`,
		"fallback": "fmicon:slider-vertical-outline",
	});
}

export default Component;
